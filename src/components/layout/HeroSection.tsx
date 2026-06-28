import { FileText, Building2, TrendingUp, ShieldAlert } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="text-center space-y-6 max-w-3xl mx-auto pt-8 md:pt-14">
      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/[0.02] text-white/50 text-[10px] font-bold tracking-wider uppercase">
        <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
        <span>Enterprise Investment Research & Market Analytics Platform</span>
      </div>

      {/* Title */}
      <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.05] text-white">
        Automated Due Diligence. <br />
        <span className="text-white/60">Institutional Grade.</span>
      </h1>

      <p className="text-sm sm:text-base text-white/40 max-w-lg mx-auto leading-relaxed">
        InvestIQ runs deep quantitative modeling, sentiment tracking, competitor analysis, 
        and risk mapping to compile institutional equity memos in seconds.
      </p>

      {/* Feature pills */}
      <div className="flex flex-wrap gap-2.5 justify-center pt-2">
        {[
          { icon: Building2, label: "Fundamental Ratios" },
          { icon: TrendingUp, label: "Bull vs Bear Case" },
          { icon: ShieldAlert, label: "Risk Assessment" },
          { icon: FileText, label: "PDF Report Export" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/[0.01] border border-white/5 text-xs text-white/50 font-medium hover:border-white/10 transition-colors">
            <Icon className="w-3.5 h-3.5 text-white/40" />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
