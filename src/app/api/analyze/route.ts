import { NextRequest } from "next/server";
import { runResearchAgent } from "@/lib/agents/researchAgent";
import { runFinancialAgent } from "@/lib/agents/financialAgent";
import { runNewsAgent } from "@/lib/agents/newsAgent";
import { runSentimentAgent } from "@/lib/agents/sentimentAgent";
import { runCompetitiveAgent } from "@/lib/agents/competitiveAgent";
import { runRiskAgent } from "@/lib/agents/riskAgent";
import { runDecisionAgent } from "@/lib/agents/decisionAgent";
import type {
  ResearchData,
  FinancialData,
  NewsData,
  SentimentData,
  CompetitiveData,
  RiskData,
} from "@/types";

export const runtime = "nodejs";
export const maxDuration = 120;

function encode(obj: unknown) {
  return `data: ${JSON.stringify(obj)}\n\n`;
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function POST(req: NextRequest) {
  const { companyName } = await req.json();
  if (!companyName?.trim()) {
    return new Response("Company name required", { status: 400 });
  }

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (obj: unknown) =>
        controller.enqueue(encoder.encode(encode(obj)));

      try {
        let research: ResearchData | undefined;
        let financial: FinancialData | undefined;
        let news: NewsData | undefined;
        let sentiment: SentimentData | undefined;
        let competitive: CompetitiveData | undefined;
        let riskData: RiskData | undefined;

        console.log(`[API] Starting analysis for company: "${companyName}"`);

        // Step 1: Research
        console.log(`[API] Step 1: Running Research Agent...`);
        send({ type: "step_start", stepId: "research" });
        research = await runResearchAgent(companyName);
        send({ type: "step_done", stepId: "research", data: research });
        console.log(`[API] Research Agent completed.`);

        await sleep(800); // Throttling delay

        // Step 2: Financial
        console.log(`[API] Step 2: Running Financial Agent...`);
        send({ type: "step_start", stepId: "financial" });
        financial = await runFinancialAgent(companyName);
        send({ type: "step_done", stepId: "financial", data: financial });
        console.log(`[API] Financial Agent completed.`);

        await sleep(800); // Throttling delay

        // Step 3: News
        console.log(`[API] Step 3: Running News Agent...`);
        send({ type: "step_start", stepId: "news" });
        news = await runNewsAgent(companyName);
        send({ type: "step_done", stepId: "news", data: news });
        console.log(`[API] News Agent completed.`);

        await sleep(800); // Throttling delay

        // Step 4: Sentiment
        console.log(`[API] Step 4: Running Sentiment Agent...`);
        send({ type: "step_start", stepId: "sentiment" });
        sentiment = await runSentimentAgent(companyName);
        send({ type: "step_done", stepId: "sentiment", data: sentiment });
        console.log(`[API] Sentiment Agent completed.`);

        await sleep(800); // Throttling delay

        // Step 5: Competitive
        console.log(`[API] Step 5: Running Competitive Agent...`);
        send({ type: "step_start", stepId: "competitive" });
        competitive = await runCompetitiveAgent(companyName);
        send({ type: "step_done", stepId: "competitive", data: competitive });
        console.log(`[API] Competitive Agent completed.`);

        await sleep(800); // Throttling delay

        // Step 6: Risk
        console.log(`[API] Step 6: Running Risk Agent...`);
        send({ type: "step_start", stepId: "riskData" });
        riskData = await runRiskAgent(companyName);
        send({ type: "step_done", stepId: "riskData", data: riskData });
        console.log(`[API] Risk Agent completed.`);

        await sleep(800); // Throttling delay

        // Step 7: Decision
        console.log(`[API] Step 7: Running Decision Agent...`);
        send({ type: "step_start", stepId: "decision" });
        const decision = await runDecisionAgent({
          companyName,
          research: research!,
          financial: financial!,
          news: news!,
          sentiment: sentiment!,
          competitive: competitive!,
          riskData: riskData!,
        });
        send({ type: "step_done", stepId: "decision", data: decision });
        console.log(`[API] Decision Agent completed.`);

        // Complete
        console.log(`[API] Analysis complete! Sending results.`);
        send({
          type: "complete",
          result: {
            companyName,
            analyzedAt: new Date().toISOString(),
            steps: [],
            research,
            financial,
            news,
            sentiment,
            competitive,
            riskData,
            decision,
          },
        });
      } catch (err) {
        console.error("[API] Error during analysis:", err);
        send({ type: "error", message: (err as Error).message });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
      "X-Accel-Buffering": "no",
    },
  });
}
