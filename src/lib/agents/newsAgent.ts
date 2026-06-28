import { callLLM, parseJSON } from "../utils/llm";
import type { NewsData } from "@/types";

const SYSTEM = `You are a news analyst for investment research. Given a company name, return a JSON object (no markdown):
{
  "items": [
    {
      "title": string,
      "summary": string (1-2 sentences),
      "sentiment": "positive" | "negative" | "neutral",
      "source": string,
      "date": string (approximate, e.g. "June 2025")
    }
  ] (6-8 items covering recent notable news),
  "overallSentiment": "positive" | "negative" | "mixed",
  "keyRisks": string[] (3-5 risk highlights from news),
  "summary": string (2-3 sentence news landscape summary)
}`;

export async function runNewsAgent(companyName: string): Promise<NewsData> {
  const raw = await callLLM(SYSTEM, `Find recent news for: ${companyName}`, 1000);
  return parseJSON<NewsData>(raw);
}
