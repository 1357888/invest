"use client";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";
import type { RiskData } from "@/types";
import { AlertTriangle, AlertCircle, Info } from "lucide-react";

const SEVERITY_CONFIG = {
  low: { color: "text-green-400", bg: "bg-green-500/10 border-green-500/20", icon: Info },
  medium: { color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20", icon: AlertCircle },
  high: { color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20", icon: AlertTriangle },
  critical: { color: "text-red-400", bg: "bg-red-500/10 border-red-500/20", icon: AlertTriangle },
};

export default function RiskRadar({ riskData }: { riskData: RiskData }) {
  const radarData = riskData.risks.slice(0, 6).map((r) => ({
    subject: r.category,
    score: r.score * 10,
  }));

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-white">Risk Assessment</h3>
        <div className="flex items-center gap-2">
          <span className="text-xs text-white/40">Overall Risk</span>
          <span className={`text-xl font-bold ${riskData.overallRiskScore >= 7 ? "text-red-400" : riskData.overallRiskScore >= 5 ? "text-yellow-400" : "text-green-400"}`}>
            {riskData.overallRiskScore}/10
          </span>
        </div>
      </div>

      {radarData.length > 2 && (
        <div className="mb-6">
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.1)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} />
              <Radar dataKey="score" stroke="#f87171" fill="#f87171" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="space-y-3">
        {riskData.risks.map((risk, i) => {
          const cfg = SEVERITY_CONFIG[risk.severity] ?? SEVERITY_CONFIG.medium;
          const Icon = cfg.icon;
          return (
            <div key={i} className={`rounded-xl border p-3 ${cfg.bg}`}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Icon className={`w-4 h-4 ${cfg.color}`} />
                  <span className={`text-sm font-medium ${cfg.color}`}>{risk.category}</span>
                </div>
                <span className="text-xs text-white/40">Risk: {risk.score}/10</span>
              </div>
              <p className="text-xs text-white/50">{risk.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
