"use client";
import { CheckCircle2, XCircle, Zap, Baby } from "lucide-react";
import type { DecisionData } from "@/types";

export default function InvestmentThesis({ decision }: { decision: DecisionData }) {
  const { investmentThesis, eli5, followUpQA, strengths, weaknesses, keyRisks } = decision;

  return (
    <div className="space-y-4">
      {/* Thesis cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-green-400" />
            <span className="text-sm font-semibold text-green-400">Why Invest</span>
          </div>
          <p className="text-sm text-white/70">{investmentThesis.whyInvest}</p>
        </div>
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <XCircle className="w-4 h-4 text-red-400" />
            <span className="text-sm font-semibold text-red-400">Why Not</span>
          </div>
          <p className="text-sm text-white/70">{investmentThesis.whyNot}</p>
        </div>
        <div className="glass-card p-5">
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-semibold text-yellow-400">What Could Change</span>
          </div>
          <p className="text-sm text-white/70">{investmentThesis.whatCouldChange}</p>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <h4 className="text-sm font-semibold text-white mb-3">Strengths</h4>
          <ul className="space-y-2">
            {strengths.map((s, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                <span className="text-green-400 mt-0.5 shrink-0">✓</span> {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="glass-card p-5">
          <h4 className="text-sm font-semibold text-white mb-3">Weaknesses & Risks</h4>
          <ul className="space-y-2">
            {[...weaknesses, ...keyRisks].slice(0, 7).map((w, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-white/70">
                <span className="text-red-400 mt-0.5 shrink-0">✗</span> {w}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ELI5 */}
      {eli5 && (
        <div className="glass-card p-5 border-purple-500/20 bg-purple-500/5">
          <div className="flex items-center gap-2 mb-2">
            <Baby className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-semibold text-purple-400">Explain Like I&apos;m Five</span>
          </div>
          <p className="text-sm text-white/70">{eli5}</p>
        </div>
      )}

      {/* Follow-up Q&A */}
      {followUpQA && followUpQA.length > 0 && (
        <div className="glass-card p-5">
          <h4 className="text-sm font-semibold text-white mb-4">Common Investor Questions</h4>
          <div className="space-y-4">
            {followUpQA.map((qa, i) => (
              <div key={i}>
                <p className="text-sm font-medium text-brand-400">Q: {qa.question}</p>
                <p className="text-sm text-white/60 mt-1">A: {qa.answer}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
