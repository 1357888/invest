"use client";
import { TrendingUp, TrendingDown, Trophy } from "lucide-react";
import type { BullBearDebate as BullBearType } from "@/types";

export default function BullBearDebate({ debate }: { debate: BullBearType }) {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-lg font-semibold text-white">Bull vs Bear Debate</span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400 border border-purple-500/30">
          AI-Generated Analysis
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Bull case */}
        <div className="rounded-xl border border-green-500/20 bg-green-500/5 p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <span className="font-semibold text-green-400">Bull Case</span>
          </div>
          <ul className="space-y-2">
            {debate.bullArguments.map((arg, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                <span className="text-green-400 mt-0.5 shrink-0">+</span>
                {arg}
              </li>
            ))}
          </ul>
        </div>

        {/* Bear case */}
        <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
          <div className="flex items-center gap-2 mb-3">
            <TrendingDown className="w-5 h-5 text-red-400" />
            <span className="font-semibold text-red-400">Bear Case</span>
          </div>
          <ul className="space-y-2">
            {debate.bearArguments.map((arg, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                <span className="text-red-400 mt-0.5 shrink-0">−</span>
                {arg}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Winner */}
      <div className={`rounded-xl p-4 flex items-start gap-3 ${
        debate.winner === "bull" ? "bg-green-500/10 border border-green-500/20" :
        debate.winner === "bear" ? "bg-red-500/10 border border-red-500/20" :
        "bg-yellow-500/10 border border-yellow-500/20"
      }`}>
        <Trophy className={`w-5 h-5 shrink-0 mt-0.5 ${
          debate.winner === "bull" ? "text-green-400" :
          debate.winner === "bear" ? "text-red-400" : "text-yellow-400"
        }`} />
        <div>
          <div className="font-semibold text-white text-sm capitalize">
            {debate.winner === "neutral" ? "Draw" : `${debate.winner} wins`}
          </div>
          <p className="text-sm text-white/60 mt-1">{debate.winnerReason}</p>
        </div>
      </div>
    </div>
  );
}
