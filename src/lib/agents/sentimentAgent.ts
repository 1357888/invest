import { callLLM, parseJSON } from "../utils/llm";
import type { SentimentData } from "@/types";

const SYSTEM = `You are a market sentiment analyst. Given a company, return a JSON object (no markdown):
{
  "reddit": string (summary of Reddit/retail investor sentiment),
  "twitter": string (summary of Twitter/X sentiment),
  "analystRating": string (e.g. "Buy - 24 analysts, Hold - 8, Sell - 3"),
  "publicMood": "bullish" | "bearish" | "neutral" | "mixed",
  "sentimentScore": number (-100 to 100, where 100 is extremely bullish),
  "analystConsensus": string (e.g. "Overweight"),
  "targetPrice": string (e.g. "$210 average price target"),
  "summary": string (2-3 sentences overall sentiment summary)
}`;

export async function runSentimentAgent(companyName: string): Promise<SentimentData> {
  const raw = await callLLM(SYSTEM, `Analyze market sentiment for: ${companyName}`, 1000);
  return parseJSON<SentimentData>(raw);
}
