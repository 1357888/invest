"use client";
import type { ScoreCard as ScoreCardType } from "@/types";

const DIMENSIONS = [
  { key: "financialHealth", label: "Financial Health" },
  { key: "growth", label: "Growth" },
  { key: "profitability", label: "Profitability" },
  { key: "leadership", label: "Leadership" },
  { key: "innovation", label: "Innovation" },
  { key: "marketPosition", label: "Market Position" },
  { key: "risk", label: "Risk Score" },
  { key: "valuation", label: "Valuation" },
] as const;

function scoreColor(score: number) {
  if (score >= 75) return "from-green-500 to-emerald-400";
  if (score >= 50) return "from-yellow-500 to-amber-400";
  return "from-red-500 to-rose-400";
}

interface Props { scoreCard: ScoreCardType; }

export default function ScoreCard({ scoreCard }: Props) {
  return (
    <div className="glass-card p-5 border-white/10 bg-white/[0.015]">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-extrabold text-white tracking-tight">Investment Scorecard</h3>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-white/40 uppercase tracking-widest font-semibold">Overall Rating</span>
          <span className="text-2xl font-black gradient-text">{scoreCard.total}</span>
          <span className="text-[10px] text-white/30">/100</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
        {DIMENSIONS.map(({ key, label }) => {
          const score = scoreCard[key] ?? 0;
          return (
            <div key={key} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-white/60 font-medium">{label}</span>
                <span className="font-bold text-white/80">{score}</span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${scoreColor(score)} score-bar-fill`}
                  style={{ width: `${score}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
