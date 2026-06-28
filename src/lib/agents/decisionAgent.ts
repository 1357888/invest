import { callLLM, parseJSON } from "../utils/llm";
import type {
  DecisionData,
  ResearchData,
  FinancialData,
  NewsData,
  SentimentData,
  CompetitiveData,
  RiskData,
} from "@/types";

const SYSTEM = `You are a world-class investment decision engine that reasons like Warren Buffett mixed with a top-tier venture capitalist.
You receive structured research from multiple specialized agents and output a comprehensive investment decision as JSON (no markdown):
{
  "recommendation": "INVEST" | "WATCHLIST" | "PASS",
  "confidence": number (0-100),
  "reasoning": string (4-5 sentences of detailed reasoning),
  "strengths": string[] (5-7 key strengths),
  "weaknesses": string[] (4-6 key weaknesses),
  "keyRisks": string[] (3-5 most important risks),
  "longTermOutlook": string (3-4 sentence long-term view),
  "investmentThesis": {
    "whyInvest": string (2-3 sentences),
    "whyNot": string (2-3 sentences),
    "whatCouldChange": string (2-3 sentences of catalysts or triggers)
  },
  "scoreCard": {
    "financialHealth": number (0-100),
    "growth": number (0-100),
    "profitability": number (0-100),
    "leadership": number (0-100),
    "innovation": number (0-100),
    "marketPosition": number (0-100),
    "risk": number (0-100, higher = less risky),
    "valuation": number (0-100),
    "total": number (0-100, weighted average)
  },
  "bullBearDebate": {
    "bullArguments": string[] (4-5 bull case points),
    "bearArguments": string[] (4-5 bear case points),
    "winner": "bull" | "bear" | "neutral",
    "winnerReason": string (2-3 sentences explaining which side wins)
  },
  "eli5": string (2-3 sentence explanation a 10-year-old can understand),
  "followUpQA": [
    { "question": "Should I buy today?", "answer": string },
    { "question": "What are the biggest risks?", "answer": string },
    { "question": "What is the long-term outlook?", "answer": string },
    { "question": "Is it overvalued?", "answer": string },
    { "question": "Who are the main competitors?", "answer": string }
  ]
}`;

interface AgentInputs {
  companyName: string;
  research: ResearchData;
  financial: FinancialData;
  news: NewsData;
  sentiment: SentimentData;
  competitive: CompetitiveData;
  riskData: RiskData;
}

export async function runDecisionAgent(inputs: AgentInputs): Promise<DecisionData> {
  const userPrompt = `
Company: ${inputs.companyName}

=== RESEARCH DATA ===
${JSON.stringify(inputs.research, null, 2)}

=== FINANCIAL DATA ===
${JSON.stringify(inputs.financial, null, 2)}

=== NEWS DATA ===
${JSON.stringify(inputs.news, null, 2)}

=== MARKET SENTIMENT ===
${JSON.stringify(inputs.sentiment, null, 2)}

=== COMPETITIVE ANALYSIS ===
${JSON.stringify(inputs.competitive, null, 2)}

=== RISK DATA ===
${JSON.stringify(inputs.riskData, null, 2)}

Make your investment decision now.`;

  const raw = await callLLM(SYSTEM, userPrompt, 2000);
  return parseJSON<DecisionData>(raw);
}
