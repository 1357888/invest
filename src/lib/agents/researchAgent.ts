import { callLLM, parseJSON } from "../utils/llm";
import type { ResearchData } from "@/types";

const SYSTEM = `You are a company research analyst. Given a company name, output a JSON object with the following structure (no markdown, raw JSON only):
{
  "companyName": string,
  "ticker": string | null,
  "industry": string,
  "description": string (2-3 sentences),
  "marketCap": string (e.g. "$1.2T"),
  "revenue": string (e.g. "$383B TTM"),
  "employees": string,
  "founded": string,
  "headquarters": string,
  "products": string[] (top 5),
  "website": string
}
Use your training knowledge. Be accurate and concise.`;

export async function runResearchAgent(companyName: string): Promise<ResearchData> {
  const raw = await callLLM(SYSTEM, `Research this company: ${companyName}`, 1000);
  return parseJSON<ResearchData>(raw);
}
