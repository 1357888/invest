import { Annotation, StateGraph, END, START } from "@langchain/langgraph";
import { runResearchAgent } from "../agents/researchAgent";
import { runFinancialAgent } from "../agents/financialAgent";
import { runNewsAgent } from "../agents/newsAgent";
import { runSentimentAgent } from "../agents/sentimentAgent";
import { runCompetitiveAgent } from "../agents/competitiveAgent";
import { runRiskAgent } from "../agents/riskAgent";
import { runDecisionAgent } from "../agents/decisionAgent";
import type {
  ResearchData,
  FinancialData,
  NewsData,
  SentimentData,
  CompetitiveData,
  RiskData,
  DecisionData,
} from "@/types";

// --- Graph State via Annotation ---
const GraphAnnotation = Annotation.Root({
  companyName: Annotation<string>({ reducer: (_a, b) => b, default: () => "" }),
  research: Annotation<ResearchData | undefined>({ reducer: (_a, b) => b ?? _a, default: () => undefined }),
  financial: Annotation<FinancialData | undefined>({ reducer: (_a, b) => b ?? _a, default: () => undefined }),
  news: Annotation<NewsData | undefined>({ reducer: (_a, b) => b ?? _a, default: () => undefined }),
  sentiment: Annotation<SentimentData | undefined>({ reducer: (_a, b) => b ?? _a, default: () => undefined }),
  competitive: Annotation<CompetitiveData | undefined>({ reducer: (_a, b) => b ?? _a, default: () => undefined }),
  riskData: Annotation<RiskData | undefined>({ reducer: (_a, b) => b ?? _a, default: () => undefined }),
  decision: Annotation<DecisionData | undefined>({ reducer: (_a, b) => b ?? _a, default: () => undefined }),
  error: Annotation<string | undefined>({ reducer: (_a, b) => b ?? _a, default: () => undefined }),
});

type GraphState = typeof GraphAnnotation.State;

// --- Node Builders ---
function makeNode<K extends keyof Omit<GraphState, "companyName" | "error">>(
  key: K,
  fn: (name: string) => Promise<GraphState[K]>
) {
  return async (state: GraphState): Promise<Partial<GraphState>> => {
    try {
      const result = await fn(state.companyName);
      return { [key]: result };
    } catch (e) {
      return { error: `${key} failed: ${(e as Error).message}` };
    }
  };
}

// --- Build the Graph ---
export function buildInvestmentGraph() {
  const graph = new StateGraph(GraphAnnotation)
    .addNode("research", makeNode("research", runResearchAgent))
    .addNode("financial", makeNode("financial", runFinancialAgent))
    .addNode("news", makeNode("news", runNewsAgent))
    .addNode("sentiment", makeNode("sentiment", runSentimentAgent))
    .addNode("competitive", makeNode("competitive", runCompetitiveAgent))
    .addNode("riskData", makeNode("riskData", runRiskAgent))
    .addNode("decision", async (state: GraphState): Promise<Partial<GraphState>> => {
      try {
        const decision = await runDecisionAgent({
          companyName: state.companyName,
          research: state.research!,
          financial: state.financial!,
          news: state.news!,
          sentiment: state.sentiment!,
          competitive: state.competitive!,
          riskData: state.riskData!,
        });
        return { decision };
      } catch (e) {
        return { error: `decision failed: ${(e as Error).message}` };
      }
    });

  graph.addEdge(START, "research");
  graph.addEdge("research", "financial");
  graph.addEdge("financial", "news");
  graph.addEdge("news", "sentiment");
  graph.addEdge("sentiment", "competitive");
  graph.addEdge("competitive", "riskData");
  graph.addEdge("riskData", "decision");
  graph.addEdge("decision", END);

  return graph.compile();
}

// --- Stream-friendly runner ---
export async function* runGraphStreaming(
  companyName: string
): AsyncGenerator<{ node: string; state: Partial<GraphState> }> {
  const app = buildInvestmentGraph();
  const stream = await app.stream({ companyName });
  for await (const chunk of stream) {
    for (const [node, state] of Object.entries(chunk)) {
      yield { node, state: state as Partial<GraphState> };
    }
  }
}

export type { GraphState };
