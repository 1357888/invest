"use client";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, Legend,
} from "recharts";
import type { FinancialData } from "@/types";

interface Props { financial: FinancialData; }

function fmt(v: number) {
  if (v >= 1_000_000) return `$${(v / 1_000_000).toFixed(1)}T`;
  if (v >= 1_000) return `$${(v / 1_000).toFixed(0)}B`;
  return `$${v}M`;
}

export default function FinancialCharts({ financial }: Props) {
  const combined = financial.revenueHistory?.map((r) => {
    const prof = financial.profitHistory?.find((p) => p.year === r.year);
    return { year: r.year, Revenue: r.value, Profit: prof?.value ?? 0 };
  }) ?? [];

  if (combined.length === 0) return null;

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold text-white mb-6">Financial Trends</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Area Chart */}
        <div>
          <p className="text-xs text-white/40 uppercase tracking-widest mb-3">Revenue (USD Millions)</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={combined}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6b8cff" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6b8cff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="year" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} tickFormatter={fmt} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "rgba(15,15,40,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }}
                labelStyle={{ color: "white" }}
                formatter={(v: number) => [fmt(v), "Revenue"]}
              />
              <Area type="monotone" dataKey="Revenue" stroke="#6b8cff" fill="url(#revGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue vs Profit Bar */}
        <div>
          <p className="text-xs text-white/40 uppercase tracking-widest mb-3">Revenue vs Profit</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={combined}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="year" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }} tickFormatter={fmt} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ background: "rgba(15,15,40,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }}
                formatter={(v: number, name: string) => [fmt(v), name]}
              />
              <Legend wrapperStyle={{ color: "rgba(255,255,255,0.5)", fontSize: 11 }} />
              <Bar dataKey="Revenue" fill="#6b8cff" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Profit" fill="#4ade80" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
