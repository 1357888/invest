"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowUpRight,
  Bell,
  Building2,
  Check,
  ChevronUp,
  CircleDollarSign,
  Command,
  Download,
  FileText,
  Info,
  LayoutDashboard,
  LineChart as LineChartIcon,
  Newspaper,
  Orbit,
  Search,
  Settings,
  ShieldAlert,
  Sparkles,
  SunMoon,
  Target,
  TrendingUp,
  TriangleAlert,
  Users,
  Zap,
} from "lucide-react";
import { useAnalysis } from "@/hooks/useAnalysis";
import type { AnalysisResult } from "@/types";

const navigation = [
  ["Overview", LayoutDashboard],
  ["Financials", LineChartIcon],
  ["News & Sentiment", Newspaper],
  ["Competitors", Users],
  ["Risks", ShieldAlert],
  ["Investment Thesis", Target],
  ["Reports", FileText],
] as const;

const savedCompanies = ["Apple", "NVIDIA", "Tesla", "Microsoft", "Reliance"];
const phases = [
  "Gathering Financial Data",
  "Reviewing Market Sentiment",
  "Comparing Competitors",
  "Assessing Risk",
  "Building Investment Thesis",
  "Preparing Recommendation",
];

const fallback: AnalysisResult = {
  companyName: "Apple Inc.",
  analyzedAt: new Date().toISOString(),
  steps: [],
  research: {
    companyName: "Apple Inc.",
    ticker: "AAPL",
    industry: "Consumer Electronics",
    description:
      "Apple continues to compound brand strength, services revenue, and ecosystem retention while maintaining category leadership across premium consumer hardware and software.",
    marketCap: "$3.2T",
    revenue: "$391B",
    headquarters: "Cupertino, California",
  },
  financial: {
    revenueGrowth: "7.8%",
    grossMargin: "45.9%",
    operatingMargin: "31.5%",
    netMargin: "26.4%",
    peRatio: "31.2x",
    revenueHistory: [
      { year: "2020", value: 274 },
      { year: "2021", value: 366 },
      { year: "2022", value: 394 },
      { year: "2023", value: 383 },
      { year: "2024", value: 391 },
      { year: "2025", value: 418 },
    ],
    profitHistory: [
      { year: "2020", value: 57 },
      { year: "2021", value: 95 },
      { year: "2022", value: 99 },
      { year: "2023", value: 97 },
      { year: "2024", value: 104 },
      { year: "2025", value: 116 },
    ],
  },
  sentiment: {
    publicMood: "bullish",
    sentimentScore: 72,
    analystConsensus: "Buy",
    targetPrice: "$245",
  },
  competitive: {
    competitors: [
      { name: "Samsung", strength: "Scale", weakness: "Ecosystem depth" },
      { name: "Microsoft", strength: "Enterprise AI", weakness: "Consumer hardware" },
      { name: "Alphabet", strength: "AI research", weakness: "Hardware monetization" },
    ],
    marketPosition: "Market leader",
    moat: "Premium ecosystem, services attachment, brand loyalty, silicon integration",
    competitiveAdvantages: ["High switching costs", "Services mix", "Supply chain leverage"],
    threats: ["AI platform displacement", "Regulatory pressure", "China demand softness"],
  },
  riskData: {
    overallRiskScore: 34,
    risks: [
      { category: "Competition", description: "Premium handset and AI platform pressure.", score: 4, severity: "medium" },
      { category: "Valuation", description: "Multiple leaves less room for execution misses.", score: 6, severity: "medium" },
      { category: "Execution", description: "Product cycle timing remains important.", score: 3, severity: "low" },
      { category: "Regulatory", description: "App store and services rules face scrutiny.", score: 7, severity: "high" },
      { category: "Market", description: "Consumer demand can soften with macro pressure.", score: 5, severity: "medium" },
    ],
  },
  decision: {
    recommendation: "INVEST",
    confidence: 86,
    reasoning:
      "Apple screens as a high-quality compounder with exceptional profitability, durable ecosystem economics, and a credible path for services-led margin expansion. Valuation is not cheap, but cash generation and brand resilience support a premium multiple.",
    strengths: ["Strong Growth", "High Moat", "Profitable", "Market Leader"],
    weaknesses: ["Premium valuation", "Regulatory overhang"],
    keyRisks: ["Antitrust pressure", "Hardware cycle dependence"],
    longTermOutlook: "Positive, with services and installed-base monetization supporting attractive cash flow durability.",
    investmentThesis: {
      whyInvest: "Exceptional profitability, loyalty, and ecosystem lock-in create durable long-term economics.",
      whyNot: "The current valuation requires consistent execution and sustained demand.",
      whatCouldChange: "A major AI product cycle or faster services growth could re-rate expectations.",
    },
    scoreCard: {
      financialHealth: 91,
      growth: 82,
      profitability: 94,
      leadership: 88,
      innovation: 78,
      marketPosition: 92,
      risk: 68,
      valuation: 71,
      total: 86,
    },
    bullBearDebate: {
      bullArguments: [
        "Services growth increases recurring, high-margin revenue.",
        "Installed base remains one of the strongest consumer ecosystems globally.",
        "Balance sheet strength supports buybacks and product investment.",
      ],
      bearArguments: [
        "Valuation assumes high-quality execution with limited margin for error.",
        "Regulatory changes could pressure services economics.",
        "Hardware replacement cycles may stretch in weaker consumer markets.",
      ],
      winner: "bull",
      winnerReason: "Quality and cash generation outweigh valuation concerns.",
    },
  },
};

function CountUp({ value }: { value: number }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 42;
    const tick = () => {
      frame += 1;
      const eased = 1 - Math.pow(1 - frame / totalFrames, 3);
      setDisplay(Math.round(value * Math.min(eased, 1)));
      if (frame < totalFrames) requestAnimationFrame(tick);
    };
    tick();
  }, [value]);

  return <>{display}</>;
}

function Card({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`premium-card ${className}`}
    >
      {children}
    </motion.section>
  );
}

function MiniSparkline({ data }: { data: number[] }) {
  return (
    <ResponsiveContainer width="100%" height={42}>
      <AreaChart data={data.map((value, index) => ({ index, value }))} margin={{ top: 8, right: 0, bottom: 0, left: 0 }}>
        <Area type="monotone" dataKey="value" stroke="#22C55E" fill="#22C55E" fillOpacity={0.12} strokeWidth={2} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

function LoadingState({ phaseIndex }: { phaseIndex: number }) {
  return (
    <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
      <div className="premium-card h-64 xl:col-span-7">
        <div className="h-4 w-40 rounded-full shimmer" />
        <div className="mt-8 h-10 w-72 max-w-full rounded-full shimmer" />
        <div className="mt-6 grid grid-cols-2 gap-3">
          <div className="h-24 rounded-[16px] shimmer" />
          <div className="h-24 rounded-[16px] shimmer" />
        </div>
      </div>
      <div className="premium-card h-64 xl:col-span-5">
        <p className="text-sm font-medium text-slate-300">{phases[phaseIndex]}</p>
        <div className="mt-8 space-y-4">
          {phases.slice(0, 5).map((phase, index) => (
            <div key={phase} className="flex items-center gap-3">
              <span className={`h-8 w-8 rounded-full ${index <= phaseIndex ? "bg-emerald-400/20" : "shimmer"}`} />
              <span className={`h-3 flex-1 rounded-full ${index <= phaseIndex ? "bg-white/10" : "shimmer"}`} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  const { steps, result, isLoading, error, analyze, cancel } = useAnalysis();
  const [query, setQuery] = useState("");
  const data = result ?? fallback;
  const score = data.decision?.scoreCard;
  const company = data.research?.companyName ?? data.companyName;
  const ticker = data.research?.ticker ?? "AAPL";
  const confidence = data.decision?.confidence ?? 86;
  const recommendation = data.decision?.recommendation ?? "INVEST";
  const doneSteps = steps.filter((step) => step.status === "done").length;
  const phaseIndex = Math.min(Math.max(doneSteps, 0), phases.length - 1);

  const revenueData = useMemo(() => {
    const revenue = data.financial?.revenueHistory ?? fallback.financial!.revenueHistory!;
    const profit = data.financial?.profitHistory ?? fallback.financial!.profitHistory!;
    return revenue.map((item, index) => ({
      year: item.year,
      revenue: item.value,
      profit: profit[index]?.value ?? Math.round(item.value * 0.25),
    }));
  }, [data]);

  const radarData = [
    { metric: "Financial Health", value: score?.financialHealth ?? 91 },
    { metric: "Growth", value: score?.growth ?? 82 },
    { metric: "Innovation", value: score?.innovation ?? 78 },
    { metric: "Management", value: score?.leadership ?? 88 },
    { metric: "Valuation", value: score?.valuation ?? 71 },
    { metric: "Risk", value: score?.risk ?? 68 },
  ];

  const kpis = [
    { label: "Investment Score", value: score?.total ?? 86, status: "Institutional quality", series: [38, 44, 49, 58, 65, 72, 86] },
    { label: "Financial Health", value: score?.financialHealth ?? 91, status: "Excellent cash profile", series: [52, 60, 62, 71, 76, 84, 91] },
    { label: "Growth Score", value: score?.growth ?? 82, status: "Durable expansion", series: [45, 47, 53, 61, 68, 75, 82] },
    { label: "Risk Level", value: Math.max(0, 100 - (data.riskData?.overallRiskScore ?? 34)), status: "Managed exposure", series: [42, 46, 51, 55, 60, 63, 66] },
  ];

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (query.trim()) analyze(query.trim());
  };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#060B18] text-slate-100">
      <AnimatedBackground />

      <div className="relative z-10 flex min-h-screen">
        <aside className="hidden w-[280px] shrink-0 border-r border-white/[0.08] bg-white/[0.055] px-5 py-5 backdrop-blur-2xl lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-[16px] border border-white/10 bg-white/[0.07]">
              <TrendingUp className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-[15px] font-semibold tracking-tight text-white">InvestIQ</p>
              <p className="text-[11px] uppercase tracking-[0.24em] text-slate-500">Research OS</p>
            </div>
          </div>

          <nav className="space-y-1">
            {navigation.map(([label, Icon], index) => (
              <motion.button
                key={label}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * index }}
                className={`flex h-11 w-full items-center gap-3 rounded-[14px] px-3 text-sm transition ${
                  index === 0 ? "bg-white/[0.08] text-white" : "text-slate-400 hover:bg-white/[0.055] hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </motion.button>
            ))}
          </nav>

          <div className="mt-8">
            <p className="mb-3 px-3 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">Saved companies</p>
            <div className="space-y-1">
              {savedCompanies.map((item) => (
                <button key={item} className="flex h-9 w-full items-center justify-between rounded-[12px] px-3 text-sm text-slate-400 transition hover:bg-white/[0.045] hover:text-white">
                  <span>{item}</span>
                  <Building2 className="h-3.5 w-3.5 opacity-45" />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-auto space-y-3">
            <div className="rounded-[18px] border border-emerald-400/15 bg-emerald-400/[0.07] p-4">
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-[12px] bg-emerald-400/15">
                <Sparkles className="h-4 w-4 text-emerald-300" />
              </div>
              <p className="text-sm font-semibold text-white">Upgrade Research</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">Unlock deeper models, portfolio views, and export packs.</p>
            </div>
            <button className="flex h-10 w-full items-center gap-3 rounded-[14px] px-3 text-sm text-slate-400 hover:bg-white/[0.055] hover:text-white">
              <SunMoon className="h-4 w-4" />
              Theme switcher
            </button>
            <button className="flex h-10 w-full items-center gap-3 rounded-[14px] px-3 text-sm text-slate-400 hover:bg-white/[0.055] hover:text-white">
              <Settings className="h-4 w-4" />
              Settings
            </button>
          </div>
        </aside>

        <section className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b border-white/[0.07] bg-[#060B18]/70 px-4 py-4 backdrop-blur-2xl md:px-7">
            <div className="mx-auto flex max-w-[1480px] items-center gap-4">
              <form onSubmit={onSubmit} className="mx-auto flex h-12 w-full max-w-2xl items-center gap-3 rounded-[18px] border border-white/[0.09] bg-white/[0.065] px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                <Search className="h-4 w-4 text-slate-500" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search company, ticker, sector, or thesis"
                  className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                />
                <div className="hidden items-center gap-1 rounded-[10px] border border-white/[0.08] bg-white/[0.05] px-2 py-1 text-[11px] text-slate-400 sm:flex">
                  <Command className="h-3 w-3" />K
                </div>
              </form>

              <button className="hidden h-11 w-11 items-center justify-center rounded-[15px] border border-white/[0.08] bg-white/[0.055] text-slate-400 transition hover:text-white md:flex">
                <Bell className="h-4 w-4" />
              </button>
              <button className="hidden h-11 w-11 items-center justify-center rounded-[15px] border border-white/[0.08] bg-white/[0.055] text-slate-400 transition hover:text-white md:flex">
                <SunMoon className="h-4 w-4" />
              </button>
              <div className="flex h-11 w-11 items-center justify-center rounded-[15px] border border-white/[0.08] bg-gradient-to-br from-slate-200 to-slate-500 text-sm font-semibold text-[#060B18]">
                SI
              </div>
            </div>
          </header>

          <div className="mx-auto w-full max-w-[1480px] px-4 py-6 md:px-7">
            {error && (
              <div className="mb-5 rounded-[16px] border border-red-400/20 bg-red-400/[0.08] px-4 py-3 text-sm text-red-200">
                {error}
              </div>
            )}

            {isLoading && (
              <div className="mb-5 flex items-center justify-between rounded-[18px] border border-white/[0.08] bg-white/[0.055] px-4 py-3 backdrop-blur-xl">
                <div className="flex items-center gap-3 text-sm text-slate-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(34,197,94,0.55)]" />
                  {phases[phaseIndex]}
                </div>
                <button onClick={cancel} className="rounded-[12px] border border-white/[0.08] px-3 py-1.5 text-xs text-slate-400 hover:text-white">
                  Cancel
                </button>
              </div>
            )}

            {isLoading ? (
              <LoadingState phaseIndex={phaseIndex} />
            ) : (
              <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
                <Card delay={0.02} className="xl:col-span-8">
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div>
                      <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.09] px-3 py-1 text-xs font-medium text-emerald-300">
                        <Check className="h-3.5 w-3.5" />
                        Analysis Complete
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-[18px] border border-white/10 bg-white/[0.08] text-xl font-semibold text-white">
                          {ticker.slice(0, 2)}
                        </div>
                        <div>
                          <h1 className="text-4xl font-semibold tracking-tight text-white md:text-5xl">{company}</h1>
                          <div className="mt-2 flex flex-wrap items-center gap-2 text-sm text-slate-400">
                            <span>{ticker}</span>
                            <span className="h-1 w-1 rounded-full bg-slate-600" />
                            <span>NASDAQ</span>
                            <span className="h-1 w-1 rounded-full bg-slate-600" />
                            <span>{data.research?.industry ?? "Technology"}</span>
                          </div>
                        </div>
                      </div>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {["Large Cap", "Quality", "Compounder", "AI Exposure"].map((badge) => (
                          <span key={badge} className="rounded-full border border-white/[0.08] bg-white/[0.055] px-3 py-1 text-xs text-slate-300">
                            {badge}
                          </span>
                        ))}
                      </div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.25, duration: 0.55 }}
                      className="min-w-[260px] rounded-[18px] border border-emerald-400/20 bg-emerald-400/[0.075] p-5"
                    >
                      <div className="flex items-center justify-between text-sm text-emerald-200">
                        <span>Recommendation</span>
                        <ChevronUp className="h-5 w-5 animate-float" />
                      </div>
                      <div className="mt-4 flex items-end justify-between">
                        <p className="text-4xl font-semibold tracking-tight text-white">{recommendation}</p>
                        <ArrowUpRight className="h-8 w-8 text-emerald-300" />
                      </div>
                      <div className="mt-5 text-xs leading-5 text-slate-400">
                        Last updated today at 09:41 AM<br />
                        Analysis date {new Date(data.analyzedAt).toLocaleDateString()}
                      </div>
                    </motion.div>
                  </div>
                </Card>

                <Card delay={0.05} className="xl:col-span-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-slate-400">Final Conviction</p>
                      <p className="mt-2 text-5xl font-semibold tracking-tight text-white"><CountUp value={confidence} />%</p>
                    </div>
                    <div className="rounded-[14px] border border-emerald-400/20 bg-emerald-400/[0.08] p-3">
                      <Target className="h-5 w-5 text-emerald-300" />
                    </div>
                  </div>
                  <div className="mt-8 h-2 overflow-hidden rounded-full bg-white/[0.07]">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${confidence}%` }} transition={{ duration: 1.2, delay: 0.25 }} className="h-full rounded-full bg-emerald-400" />
                  </div>
                  <p className="mt-4 text-sm leading-6 text-slate-400">{data.decision?.longTermOutlook}</p>
                </Card>

                {kpis.map((kpi, index) => (
                  <Card key={kpi.label} delay={0.08 + index * 0.04} className="group xl:col-span-3">
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-slate-400">{kpi.label}</p>
                      <Info className="h-4 w-4 text-slate-600 transition group-hover:text-slate-300" />
                    </div>
                    <div className="mt-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-4xl font-semibold tracking-tight text-white"><CountUp value={kpi.value} /></p>
                        <p className="mt-2 text-sm text-slate-400">{kpi.status}</p>
                      </div>
                      <div className="w-28">
                        <MiniSparkline data={kpi.series} />
                      </div>
                    </div>
                  </Card>
                ))}

                <Card delay={0.18} className="relative overflow-hidden xl:col-span-7">
                  <div className="watermark-orbit" />
                  <p className="text-sm font-medium text-slate-400">Executive Summary</p>
                  <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-200">
                    {data.decision?.reasoning ?? data.research?.description}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {(data.decision?.strengths ?? fallback.decision!.strengths).slice(0, 4).map((item) => (
                      <span key={item} className="rounded-full border border-emerald-400/15 bg-emerald-400/[0.07] px-3 py-1 text-xs text-emerald-200">
                        {item}
                      </span>
                    ))}
                  </div>
                </Card>

                <Card delay={0.2} className="xl:col-span-5">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-400">Investment Breakdown</p>
                      <p className="mt-1 text-xs text-slate-500">Weighted factor scoring</p>
                    </div>
                    <Orbit className="h-5 w-5 text-violet-300" />
                  </div>
                  <ResponsiveContainer width="100%" height={280}>
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.08)" />
                      <PolarAngleAxis dataKey="metric" tick={{ fill: "#94A3B8", fontSize: 11 }} />
                      <Radar dataKey="value" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.18} strokeWidth={2} />
                      <Tooltip contentStyle={{ background: "#0B1020", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14 }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </Card>

                <Card delay={0.22} className="xl:col-span-8">
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-slate-400">Revenue Analytics</p>
                      <p className="mt-1 text-xs text-slate-500">Revenue bars with profit trend, USD billions</p>
                    </div>
                    <CircleDollarSign className="h-5 w-5 text-blue-300" />
                  </div>
                  <ResponsiveContainer width="100%" height={310}>
                    <BarChart data={revenueData}>
                      <CartesianGrid vertical={false} stroke="rgba(255,255,255,0.055)" />
                      <XAxis dataKey="year" tick={{ fill: "#64748B", fontSize: 12 }} axisLine={false} tickLine={false} />
                      <YAxis tick={{ fill: "#64748B", fontSize: 12 }} axisLine={false} tickLine={false} />
                      <Tooltip contentStyle={{ background: "#0B1020", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14 }} cursor={{ fill: "rgba(255,255,255,0.035)" }} />
                      <Bar dataKey="revenue" radius={[8, 8, 0, 0]} fill="#3B82F6" fillOpacity={0.38} />
                      <Line type="monotone" dataKey="profit" stroke="#22C55E" strokeWidth={3} dot={{ r: 3, fill: "#22C55E" }} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>

                <Card delay={0.24} className="xl:col-span-4">
                  <p className="text-sm font-medium text-slate-400">Market Sentiment</p>
                  <div className="mt-5 flex items-center gap-5">
                    <div className="h-32 w-32">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadialBarChart innerRadius="72%" outerRadius="100%" data={[{ value: Math.max(0, data.sentiment?.sentimentScore ?? 72), fill: "#22C55E" }]} startAngle={90} endAngle={-270}>
                          <RadialBar dataKey="value" cornerRadius={12} background={{ fill: "rgba(255,255,255,0.06)" }} />
                        </RadialBarChart>
                      </ResponsiveContainer>
                    </div>
                    <div>
                      <p className="text-4xl font-semibold text-white"><CountUp value={Math.max(0, data.sentiment?.sentimentScore ?? 72)} /></p>
                      <p className="mt-1 text-sm capitalize text-emerald-300">{data.sentiment?.publicMood ?? "bullish"}</p>
                    </div>
                  </div>
                  <div className="mt-6 space-y-3">
                    {[
                      ["Positive", 72, "#22C55E"],
                      ["Neutral", 19, "#3B82F6"],
                      ["Negative", 9, "#EF4444"],
                    ].map(([label, value, color]) => (
                      <div key={label as string}>
                        <div className="mb-1 flex justify-between text-xs text-slate-400"><span>{label}</span><span>{value}%</span></div>
                        <div className="h-1.5 rounded-full bg-white/[0.06]"><div className="h-full rounded-full" style={{ width: `${value}%`, background: color as string }} /></div>
                      </div>
                    ))}
                  </div>
                </Card>

                <CaseCard title="Bull Case" tone="bull" points={data.decision?.bullBearDebate.bullArguments ?? fallback.decision!.bullBearDebate.bullArguments} delay={0.26} />
                <CaseCard title="Bear Case" tone="bear" points={data.decision?.bullBearDebate.bearArguments ?? fallback.decision!.bullBearDebate.bearArguments} delay={0.28} />

                <Card delay={0.3} className="xl:col-span-7">
                  <p className="mb-5 text-sm font-medium text-slate-400">Risk Assessment</p>
                  <div className="overflow-hidden rounded-[16px] border border-white/[0.07]">
                    {(data.riskData?.risks ?? fallback.riskData!.risks).map((risk, index) => {
                      const color = risk.severity === "high" || risk.severity === "critical" ? "red" : risk.severity === "medium" ? "amber" : "green";
                      return (
                        <div key={risk.category} className={`grid grid-cols-1 gap-3 px-4 py-4 text-sm md:grid-cols-[120px_1fr_88px] md:gap-4 ${index > 0 ? "border-t border-white/[0.06]" : ""}`}>
                          <p className="font-medium text-white">{risk.category}</p>
                          <p className="text-slate-400">{risk.description}</p>
                          <span className={`risk-badge ${color}`}>{risk.severity}</span>
                        </div>
                      );
                    })}
                  </div>
                </Card>

                <Card delay={0.32} className="xl:col-span-5">
                  <p className="text-sm font-medium text-slate-400">Final Recommendation</p>
                  <div className="mt-5 flex items-end justify-between">
                    <div>
                      <p className="text-4xl font-semibold tracking-tight text-white">{recommendation}</p>
                      <p className="mt-2 text-sm text-slate-400">Confidence score {confidence}%</p>
                    </div>
                    <Zap className="h-8 w-8 text-emerald-300" />
                  </div>
                  <div className="mt-7 h-2 overflow-hidden rounded-full bg-white/[0.07]">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${confidence}%` }} transition={{ duration: 1.25, delay: 0.4 }} className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-blue-500" />
                  </div>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <button className="flex h-12 flex-1 items-center justify-center gap-2 rounded-[15px] bg-white text-sm font-semibold text-[#060B18] transition hover:-translate-y-0.5">
                      <FileText className="h-4 w-4" />
                      View Full Report
                    </button>
                    <button className="flex h-12 items-center justify-center gap-2 rounded-[15px] border border-white/[0.09] bg-white/[0.055] px-5 text-sm text-slate-200 transition hover:-translate-y-0.5 hover:bg-white/[0.08]">
                      <Download className="h-4 w-4" />
                      Download
                    </button>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

function CaseCard({ title, tone, points, delay }: { title: string; tone: "bull" | "bear"; points: string[]; delay: number }) {
  const isBull = tone === "bull";
  return (
    <Card delay={delay} className="xl:col-span-6">
      <div className="mb-5 flex items-center gap-3">
        <div className={`rounded-[13px] p-2 ${isBull ? "bg-emerald-400/[0.09] text-emerald-300" : "bg-red-400/[0.09] text-red-300"}`}>
          {isBull ? <TrendingUp className="h-4 w-4" /> : <TriangleAlert className="h-4 w-4" />}
        </div>
        <p className="font-medium text-white">{title}</p>
      </div>
      <div className="space-y-4">
        {points.map((item) => (
          <div key={item} className="flex gap-3">
            {isBull ? <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" /> : <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />}
            <p className="text-sm leading-6 text-slate-300">{item}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}

function AnimatedBackground() {
  const wave = "M0 80 C 120 20, 240 140, 360 80 S 600 20, 720 80 S 960 140, 1080 80";
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_22%_12%,rgba(59,130,246,0.075),transparent_32%),radial-gradient(circle_at_78%_18%,rgba(139,92,246,0.065),transparent_34%),linear-gradient(180deg,#060B18,#0B1020)]" />
      <div className="financial-grid" />
      <svg className="absolute inset-x-0 top-20 h-[520px] w-full opacity-[0.09]" viewBox="0 0 1080 220" preserveAspectRatio="none">
        {[0, 1, 2, 3].map((item) => (
          <motion.path
            key={item}
            d={wave}
            fill="none"
            stroke={item % 2 ? "#22C55E" : "#3B82F6"}
            strokeWidth="1.5"
            initial={{ pathLength: 0, x: -60, y: item * 34 }}
            animate={{ pathLength: 1, x: 60, y: item * 34 }}
            transition={{ duration: 18 + item * 3, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
          />
        ))}
      </svg>
      <div className="particle-field">
        {Array.from({ length: 28 }).map((_, index) => (
          <span key={index} style={{ "--i": index } as React.CSSProperties} />
        ))}
      </div>
      <div className="light-streak one" />
      <div className="light-streak two" />
    </div>
  );
}
