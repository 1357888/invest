"use client";
import { CheckCircle2, Circle, Loader2, XCircle, Brain, DollarSign, Newspaper, TrendingUp, Swords, Shield, Lightbulb } from "lucide-react";
import type { AgentStep } from "@/types";

const ICONS: Record<string, React.ReactNode> = {
  research: <Brain className="w-4 h-4" />,
  financial: <DollarSign className="w-4 h-4" />,
  news: <Newspaper className="w-4 h-4" />,
  sentiment: <TrendingUp className="w-4 h-4" />,
  competitive: <Swords className="w-4 h-4" />,
  riskData: <Shield className="w-4 h-4" />,
  decision: <Lightbulb className="w-4 h-4" />,
};

interface Props {
  steps: AgentStep[];
}

export default function AgentTimeline({ steps }: Props) {
  return (
    <div className="glass-card p-6 space-y-4 border-white/10 bg-white/[0.015] shadow-2xl">
      <div className="flex items-center justify-between border-b border-white/5 pb-3">
        <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest">
          Agent Execution Pipeline
        </h3>
        <span className="text-[10px] bg-brand-500/10 text-brand-400 border border-brand-500/20 px-2 py-0.5 rounded-md font-mono">
          7-Step Verification
        </span>
      </div>

      <div className="space-y-1">
        {steps.map((step, i) => {
          const isLast = i === steps.length - 1;
          const isRunning = step.status === "running";
          const isDone = step.status === "done";
          const isError = step.status === "error";

          return (
            <div key={step.id} className="flex gap-4 group">
              {/* Connector */}
              <div className="flex flex-col items-center">
                <StatusIcon status={step.status} />
                {!isLast && (
                  <div
                    className={`w-px flex-1 mt-1.5 min-h-[30px] transition-colors duration-500 ${
                      isDone ? "bg-gradient-to-b from-green-500/50 to-green-500/20" : "bg-white/10"
                    }`}
                  />
                )}
              </div>

              {/* Content */}
              <div className={`pb-5 flex-1 ${isLast ? "pb-0" : ""}`}>
                <div className="flex items-center gap-2">
                  <span className={`text-sm ${ICONS[step.id] ? "flex items-center gap-2" : ""} ${
                    isDone ? "text-white font-semibold" :
                    isRunning ? "text-brand-400 font-semibold" :
                    isError ? "text-red-400 font-semibold" :
                    "text-white/30"
                  } font-medium transition-colors duration-300`}>
                    {ICONS[step.id] && (
                      <span className={`p-1 rounded-lg border transition-colors ${
                        isRunning ? "bg-brand-500/10 border-brand-500/30 text-brand-400" : 
                        isDone ? "bg-green-500/10 border-green-500/25 text-green-400" : 
                        "bg-white/[0.02] border-white/5 text-white/30"
                      }`}>
                        {ICONS[step.id]}
                      </span>
                    )}
                    {step.name}
                  </span>
                  
                  {isRunning && (
                    <span className="flex items-center gap-1.5 text-[10px] px-2 py-0.5 rounded-full bg-brand-500/10 text-brand-400 border border-brand-500/20 font-bold uppercase tracking-wider animate-pulse">
                      <span className="w-1 h-1 rounded-full bg-brand-400 ping-slow" />
                      Active
                    </span>
                  )}
                  
                  {isDone && step.startedAt && step.completedAt && (
                    <span className="text-[10px] font-mono text-white/20">
                      {((step.completedAt - step.startedAt) / 1000).toFixed(1)}s
                    </span>
                  )}
                </div>
                {step.status !== "pending" && (
                  <p className="text-xs text-white/40 mt-1 ml-7 pl-0.5 leading-relaxed">{step.description}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatusIcon({ status }: { status: AgentStep["status"] }) {
  if (status === "done")
    return <CheckCircle2 className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />;
  if (status === "running")
    return <Loader2 className="w-5 h-5 text-brand-400 shrink-0 mt-0.5 animate-spin" />;
  if (status === "error")
    return <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />;
  return <Circle className="w-5 h-5 text-white/20 shrink-0 mt-0.5" />;
}
