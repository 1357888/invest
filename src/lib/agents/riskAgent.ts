import { callLLM, parseJSON } from "../utils/llm";
import type { RiskData } from "@/types";

const SYSTEM = `You are a risk assessment specialist. Given a company, return JSON (no markdown):
{
  "risks": [
    {
      "category": string (e.g. "Regulatory", "Debt", "Competition"),
      "description": string (1-2 sentences),
      "score": number (1-10, 10 = highest risk),
      "severity": "low" | "medium" | "high" | "critical"
    }
  ] (6-8 risks),
  "overallRiskScore": number (1-10),
  "summary": string (2-3 sentence risk overview)
}`;

export async function runRiskAgent(companyName: string): Promise<RiskData> {
  const raw = await callLLM(SYSTEM, `Risk assessment for: ${companyName}`, 1000);
  return parseJSON<RiskData>(raw);
}
