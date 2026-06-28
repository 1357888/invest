"use client";
import { useState, useCallback, useRef } from "react";
import type { AnalysisResult, AgentStep, StreamEvent } from "@/types";

const STEPS: AgentStep[] = [
  { id: "research", name: "Company Research", description: "Gathering company overview, products & market data", status: "pending" },
  { id: "financial", name: "Financial Analysis", description: "Analyzing revenue, margins, cash flow & valuation", status: "pending" },
  { id: "news", name: "News Intelligence", description: "Reading latest news & identifying key risks", status: "pending" },
  { id: "sentiment", name: "Market Sentiment", description: "Checking Reddit, Twitter & analyst opinions", status: "pending" },
  { id: "competitive", name: "Competitive Landscape", description: "Evaluating competitors, moat & market position", status: "pending" },
  { id: "riskData", name: "Risk Assessment", description: "Identifying and scoring investment risks", status: "pending" },
  { id: "decision", name: "Investment Decision", description: "Running investment reasoning & final recommendation", status: "pending" },
];

export function useAnalysis() {
  const [steps, setSteps] = useState<AgentStep[]>(STEPS.map((s) => ({ ...s })));
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const reset = useCallback(() => {
    setSteps(STEPS.map((s) => ({ ...s })));
    setResult(null);
    setError(null);
    setIsLoading(false);
  }, []);

  const updateStep = useCallback(
    (id: string, updates: Partial<AgentStep>) => {
      setSteps((prev) =>
        prev.map((s) => (s.id === id ? { ...s, ...updates } : s))
      );
    },
    []
  );

  const analyze = useCallback(
    async (companyName: string) => {
      abortRef.current?.abort();
      abortRef.current = new AbortController();

      reset();
      setIsLoading(true);
      setError(null);

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ companyName }),
          signal: abortRef.current.signal,
        });

        if (!res.ok) throw new Error("API request failed");
        const reader = res.body!.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });

          const lines = buffer.split("\n\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            try {
              const event: StreamEvent = JSON.parse(line.slice(6));
              console.log("[useAnalysis] Stream event received:", event.type, event);

              if (event.type === "step_start") {
                updateStep(event.stepId, { status: "running", startedAt: Date.now() });
              } else if (event.type === "step_done") {
                updateStep(event.stepId, { status: "done", completedAt: Date.now(), data: event.data });
              } else if (event.type === "step_error") {
                updateStep(event.stepId, { status: "error" });
              } else if (event.type === "complete") {
                setResult(event.result);
              } else if (event.type === "error") {
                console.error("[useAnalysis] Server sent error:", event.message);
                setError(event.message);
              }
            } catch (err) {
              console.error("[useAnalysis] Error parsing stream line:", line, err);
            }
          }
        }
      } catch (e) {
        if ((e as Error).name !== "AbortError") {
          setError((e as Error).message);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [reset, updateStep]
  );

  const cancel = useCallback(() => {
    abortRef.current?.abort();
    setIsLoading(false);
  }, []);

  return { steps, result, isLoading, error, analyze, reset, cancel };
}
