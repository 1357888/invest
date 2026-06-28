import { callLLM, parseJSON } from "../utils/llm";
import type { CompetitiveData } from "@/types";

const SYSTEM = `You are a competitive intelligence analyst. Given a company, return JSON (no markdown):
{
  "competitors": [
    { "name": string, "strength": string, "weakness": string }
  ] (top 4-5 competitors),
  "marketPosition": string (e.g. "Market leader with 32% share"),
  "moat": string (describe the economic moat),
  "competitiveAdvantages": string[] (4-6 advantages),
  "threats": string[] (3-5 competitive threats),
  "summary": string (2-3 sentences competitive landscape summary)
}`;

export async function runCompetitiveAgent(companyName: string): Promise<CompetitiveData> {
  const raw = await callLLM(SYSTEM, `Competitive analysis for: ${companyName}`, 1000);
  return parseJSON<CompetitiveData>(raw);
}
