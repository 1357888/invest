"use client";
import { useState } from "react";
import { Download, RotateCcw } from "lucide-react";
import type { AnalysisResult } from "@/types";
import RecommendationBadge from "../ui/RecommendationBadge";
import ScoreCard from "../ui/ScoreCard";
import BullBearDebate from "../ui/BullBearDebate";
import FinancialCharts from "../charts/FinancialCharts";
import RiskRadar from "../charts/RiskRadar";
import NewsPanel from "../ui/NewsPanel";
import InvestmentThesis from "../ui/InvestmentThesis";
import CompanyOverview from "../ui/CompanyOverview";

interface Props {
  result: AnalysisResult;
  onReset: () => void;
}

const TABS = ["Overview", "Financials", "News & Sentiment", "Risks", "Thesis"] as const;
type Tab = typeof TABS[number];

export default function ResultsDashboard({ result, onReset }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      const { exportToPDF } = await import("@/lib/utils/pdfExport");
      await exportToPDF(result);
    } finally {
      setExporting(false);
    }
  };

  const { research, financial, news, sentiment, competitive, riskData, decision } = result;

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 animate-in">
      {/* Top bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/5 pb-5">
        <div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">{result.companyName}</h2>
          <p className="text-xs text-white/40 mt-1 font-medium">Report generated · {new Date(result.analyzedAt).toLocaleString()}</p>
        </div>
        <div className="flex gap-2.5">
          <button
            onClick={handleExport}
            disabled={exporting}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/5 bg-white/[0.02] text-white/70 text-xs font-semibold hover:border-white/20 hover:text-white transition-all disabled:opacity-40"
          >
            <Download className="w-3.5 h-3.5" />
            {exporting ? "Generating PDF..." : "Export Report"}
          </button>
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/5 bg-white/[0.02] text-white/70 text-xs font-semibold hover:border-white/20 hover:text-white transition-all"
          >
            <RotateCcw className="w-3.5 h-3.5" /> New Analysis
          </button>
        </div>
      </div>

      {/* Hero: Recommendation + Scorecard */}
      {decision && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-1 flex flex-col justify-between gap-3">
            <RecommendationBadge recommendation={decision.recommendation} confidence={decision.confidence} />
            {decision.reasoning && (
              <p className="text-[11px] text-center text-white/40 leading-relaxed px-1">
                {decision.reasoning.slice(0, 125)}…
              </p>
            )}
          </div>
          <div className="md:col-span-2">
            <ScoreCard scoreCard={decision.scoreCard} />
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1.5 p-1.5 rounded-xl bg-white/[0.01] border border-white/5 w-fit">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold tracking-wide uppercase transition-all ${
              activeTab === tab
                ? "bg-brand-500/10 text-brand-400 border border-brand-500/20 shadow-sm"
                : "text-white/40 hover:text-white/70 border border-transparent"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="space-y-6">
        {activeTab === "Overview" && (
          <>
            {research && <CompanyOverview research={research} financial={financial} sentiment={sentiment} />}
            {competitive && (
              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Competitive Landscape</h3>
                <p className="text-sm text-white/60 mb-4">{competitive.marketPosition}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest mb-2">Competitive Moat</p>
                    <p className="text-sm text-white/70">{competitive.moat}</p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {competitive.competitiveAdvantages.map((a, i) => (
                        <span key={i} className="px-2 py-1 rounded-lg bg-green-500/10 border border-green-500/20 text-xs text-green-400">{a}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-widest mb-2">Main Competitors</p>
                    <div className="space-y-2">
                      {competitive.competitors.slice(0, 4).map((c, i) => (
                        <div key={i} className="text-sm">
                          <span className="text-white font-medium">{c.name}</span>
                          <span className="text-white/40"> · {c.strength}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
            {decision && <BullBearDebate debate={decision.bullBearDebate} />}
          </>
        )}

        {activeTab === "Financials" && financial && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Revenue Growth", value: financial.revenueGrowth },
                { label: "Gross Margin", value: financial.grossMargin },
                { label: "Net Margin", value: financial.netMargin },
                { label: "ROE", value: financial.roe },
                { label: "P/E Ratio", value: financial.peRatio },
                { label: "EPS", value: financial.eps },
                { label: "Debt/Equity", value: financial.debtToEquity },
                { label: "Cash Flow", value: financial.cashFlow },
              ].filter((s) => s.value).map(({ label, value }) => (
                <div key={label} className="glass-card p-4">
                  <p className="text-xs text-white/40 mb-1">{label}</p>
                  <p className="text-lg font-bold text-white">{value}</p>
                </div>
              ))}
            </div>
            <FinancialCharts financial={financial} />
            {financial.summary && (
              <div className="glass-card p-5">
                <h4 className="text-sm font-semibold text-white mb-2">Financial Summary</h4>
                <p className="text-sm text-white/60">{financial.summary}</p>
              </div>
            )}
          </>
        )}

        {activeTab === "News & Sentiment" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {news && <NewsPanel news={news} />}
            {sentiment && (
              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-white mb-4">Market Sentiment</h3>
                <div className="space-y-4">
                  {[
                    { label: "Reddit / Retail", value: sentiment.reddit },
                    { label: "Twitter / X", value: sentiment.twitter },
                    { label: "Analyst Rating", value: sentiment.analystRating },
                    { label: "Price Target", value: sentiment.targetPrice },
                  ].filter((s) => s.value).map(({ label, value }) => (
                    <div key={label} className="border-b border-white/5 pb-3 last:border-0">
                      <p className="text-xs text-white/40 mb-1">{label}</p>
                      <p className="text-sm text-white/70">{value}</p>
                    </div>
                  ))}
                  <div>
                    <p className="text-xs text-white/40 mb-1">Sentiment Score</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full score-bar-fill ${sentiment.sentimentScore > 0 ? "bg-green-400" : "bg-red-400"}`}
                          style={{ width: `${Math.abs(sentiment.sentimentScore)}%`, marginLeft: sentiment.sentimentScore < 0 ? "auto" : 0 }}
                        />
                      </div>
                      <span className={`text-sm font-bold ${sentiment.sentimentScore > 0 ? "text-green-400" : "text-red-400"}`}>
                        {sentiment.sentimentScore > 0 ? "+" : ""}{sentiment.sentimentScore}
                      </span>
                    </div>
                  </div>
                  {sentiment.summary && <p className="text-sm text-white/60">{sentiment.summary}</p>}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === "Risks" && riskData && <RiskRadar riskData={riskData} />}

        {activeTab === "Thesis" && decision && <InvestmentThesis decision={decision} />}
      </div>
    </div>
  );
}
