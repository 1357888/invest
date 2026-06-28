import { callLLM, parseJSON } from "../utils/llm";
import type { FinancialData } from "@/types";

const SYSTEM = `You are a financial analyst. Given a company name, return a JSON object (no markdown):
{
  "revenueGrowth": string (e.g. "+8% YoY"),
  "grossMargin": string (e.g. "43%"),
  "operatingMargin": string,
  "netMargin": string,
  "debtToEquity": string,
  "currentRatio": string,
  "roe": string,
  "eps": string,
  "peRatio": string,
  "pbRatio": string,
  "cashFlow": string,
  "revenueHistory": [{"year": "2020", "value": 274515}, ...] (5 years, value in millions USD),
  "profitHistory": [{"year": "2020", "value": 57411}, ...] (5 years, value in millions USD),
  "summary": string (3-4 sentence financial health summary)
}
Use best available knowledge. Approximate figures are fine, label as estimated if unsure.`;

export async function runFinancialAgent(companyName: string): Promise<FinancialData> {
  const raw = await callLLM(SYSTEM, `Analyze financials for: ${companyName}`);
  return parseJSON<FinancialData>(raw);
}
