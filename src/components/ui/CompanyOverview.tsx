"use client";
import type { ResearchData, FinancialData, SentimentData } from "@/types";
import { Building2, Users, Globe, TrendingUp } from "lucide-react";

interface Props {
  research: ResearchData;
  financial?: FinancialData;
  sentiment?: SentimentData;
}

export default function CompanyOverview({ research, financial, sentiment }: Props) {
  const stats = [
    { label: "Market Cap", value: research.marketCap, icon: TrendingUp },
    { label: "Revenue", value: research.revenue, icon: Building2 },
    { label: "Employees", value: research.employees, icon: Users },
    { label: "P/E Ratio", value: financial?.peRatio, icon: Globe },
  ].filter((s) => s.value);

  const moodColor = {
    bullish: "text-green-400",
    bearish: "text-red-400",
    neutral: "text-yellow-400",
    mixed: "text-blue-400",
  }[sentiment?.publicMood ?? "neutral"];

  return (
    <div className="glass-card p-6 border-white/10 bg-white/[0.015] shadow-2xl">
      <div className="flex flex-col lg:flex-row lg:items-start gap-6">
        {/* Company info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2.5">
            <h2 className="text-3xl font-extrabold text-white tracking-tight">{research.companyName}</h2>
            {research.ticker && (
              <span className="px-2.5 py-0.5 rounded-md bg-brand-500/10 text-brand-400 text-xs font-mono border border-brand-500/20 font-bold">
                {research.ticker}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-white/40 mb-4 font-medium">
            {research.industry} · Founded {research.founded} · {research.headquarters}
          </p>
          <p className="text-sm text-white/70 leading-relaxed font-sans">{research.description}</p>

          {/* Products */}
          {research.products && research.products.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {research.products.map((p) => (
                <span key={p} className="px-2.5 py-1 rounded-lg bg-white/[0.02] border border-white/5 text-xs text-white/40 font-medium">
                  {p}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 lg:min-w-[280px]">
          {stats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-xl bg-white/[0.01] border border-white/5 p-4 hover:border-white/10 transition-colors">
              <div className="flex items-center gap-1.5 mb-1.5">
                <Icon className="w-3.5 h-3.5 text-white/30" />
                <span className="text-xs text-white/40 font-medium">{label}</span>
              </div>
              <p className="text-base font-extrabold text-white tracking-tight">{value}</p>
            </div>
          ))}
          {sentiment && (
            <div className="rounded-xl bg-white/[0.01] border border-white/5 p-4 col-span-2 hover:border-white/10 transition-colors">
              <span className="text-xs text-white/40 font-medium">Market Mood</span>
              <p className={`text-base font-extrabold capitalize mt-1.5 ${moodColor}`}>
                {sentiment.publicMood} · Score: {sentiment.sentimentScore > 0 ? "+" : ""}{sentiment.sentimentScore}
              </p>
              {sentiment.analystRating && (
                <p className="text-xs text-white/40 mt-1 font-medium">{sentiment.analystRating}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
