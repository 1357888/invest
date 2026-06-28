"use client";
import type { NewsData } from "@/types";
import { ThumbsUp, ThumbsDown, Minus } from "lucide-react";

const SENTIMENT_CONFIG = {
  positive: { icon: ThumbsUp, color: "text-green-400", bg: "bg-green-500/10 border-green-500/20" },
  negative: { icon: ThumbsDown, color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
  neutral: { icon: Minus, color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20" },
};

export default function NewsPanel({ news }: { news: NewsData }) {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-lg font-semibold text-white">Latest News</h3>
        <span className={`text-xs px-2 py-1 rounded-full border capitalize ${
          news.overallSentiment === "positive" ? "bg-green-500/10 border-green-500/30 text-green-400" :
          news.overallSentiment === "negative" ? "bg-red-500/10 border-red-500/30 text-red-400" :
          "bg-yellow-500/10 border-yellow-500/30 text-yellow-400"
        }`}>
          {news.overallSentiment} overall
        </span>
      </div>

      <div className="space-y-3 mb-5">
        {news.items.map((item, i) => {
          const cfg = SENTIMENT_CONFIG[item.sentiment] ?? SENTIMENT_CONFIG.neutral;
          const Icon = cfg.icon;
          return (
            <div key={i} className={`rounded-xl border p-3 ${cfg.bg}`}>
              <div className="flex items-start gap-2">
                <Icon className={`w-4 h-4 ${cfg.color} shrink-0 mt-0.5`} />
                <div>
                  <p className="text-sm font-medium text-white leading-snug">{item.title}</p>
                  <p className="text-xs text-white/50 mt-1">{item.summary}</p>
                  <div className="flex gap-2 mt-1.5">
                    {item.source && <span className="text-xs text-white/30">{item.source}</span>}
                    {item.date && <span className="text-xs text-white/20">· {item.date}</span>}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {news.keyRisks.length > 0 && (
        <div>
          <p className="text-xs text-white/40 uppercase tracking-widest mb-2">Key Risks Identified</p>
          <ul className="space-y-1">
            {news.keyRisks.map((r, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/60">
                <span className="text-red-400 mt-0.5">⚠</span> {r}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
