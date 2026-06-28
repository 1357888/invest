"use client";
import { TrendingUp, Clock, TrendingDown } from "lucide-react";

interface Props {
  recommendation: "INVEST" | "WATCHLIST" | "PASS";
  confidence: number;
}

const CONFIG = {
  INVEST: {
    label: "BUY",
    sublabel: "OUTPERFORM",
    icon: TrendingUp,
    border: "border-green-500/20 bg-green-500/[0.02]",
    text: "text-green-400",
    barColor: "bg-green-500",
  },
  WATCHLIST: {
    label: "HOLD",
    sublabel: "NEUTRAL",
    icon: Clock,
    border: "border-yellow-500/20 bg-yellow-500/[0.02]",
    text: "text-yellow-400",
    barColor: "bg-yellow-500",
  },
  PASS: {
    label: "SELL",
    sublabel: "UNDERPERFORM",
    icon: TrendingDown,
    border: "border-red-500/20 bg-red-500/[0.02]",
    text: "text-red-400",
    barColor: "bg-red-500",
  },
};

export default function RecommendationBadge({ recommendation, confidence }: Props) {
  const cfg = CONFIG[recommendation];
  const Icon = cfg.icon;

  return (
    <div className={`w-full p-6 rounded-2xl border ${cfg.border} flex flex-col justify-between h-full gap-6 animate-in`}>
      <div className="flex items-start justify-between">
        <div>
          <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest block mb-1">
            System Rating
          </span>
          <h3 className="text-4xl font-extrabold text-white tracking-tight flex items-baseline gap-2">
            <span className={cfg.text}>{cfg.label}</span>
            <span className="text-xs text-white/40 font-semibold">{cfg.sublabel}</span>
          </h3>
        </div>
        <div className={`p-2.5 rounded-xl border border-white/5 bg-white/[0.01] ${cfg.text}`}>
          <Icon className="w-5 h-5" />
        </div>
      </div>

      <div className="space-y-2 border-t border-white/5 pt-4">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
          <span className="text-white/30">Confidence Score</span>
          <span className="text-white/80">{confidence}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
          <div
            className={`h-full rounded-full ${cfg.barColor} score-bar-fill`}
            style={{ width: `${confidence}%` }}
          />
        </div>
      </div>
    </div>
  );
}
