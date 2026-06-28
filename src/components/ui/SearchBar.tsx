"use client";
import { useState, FormEvent } from "react";
import { Search, Loader2, X } from "lucide-react";

interface Props {
  onSearch: (company: string) => void;
  isLoading: boolean;
  onCancel?: () => void;
}

const EXAMPLES = ["Apple", "Tesla", "NVIDIA", "OpenAI", "Anthropic", "Microsoft"];

export default function SearchBar({ onSearch, isLoading, onCancel }: Props) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (value.trim() && !isLoading) onSearch(value.trim());
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-500/10 to-purple-500/10 blur-xl group-focus-within:blur-2xl transition-all duration-300" />
        <div className="relative flex items-center glass-card px-5 py-3.5 gap-3 border-white/10 bg-white/[0.015]">
          <Search className="w-5 h-5 text-brand-400/80 shrink-0" />
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter company name (e.g. Apple, NVIDIA, Tesla...)"
            className="flex-1 bg-transparent outline-none text-white placeholder:text-white/25 text-base sm:text-lg font-medium"
            disabled={isLoading}
            autoFocus
          />
          {isLoading ? (
            <button
              type="button"
              onClick={onCancel}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-500/10 border border-red-500/25 text-red-400 text-xs font-semibold hover:bg-red-500/20 transition-all"
            >
              <X className="w-3.5 h-3.5" /> Cancel
            </button>
          ) : (
            <button
              type="submit"
              disabled={!value.trim()}
              className="btn-glow px-5 py-2.5 rounded-xl text-white font-bold text-sm disabled:opacity-30 disabled:cursor-not-allowed disabled:transform-none"
            >
              Analyze
            </button>
          )}
        </div>
      </form>

      {/* Example chips */}
      <div className="flex flex-wrap gap-2 mt-4 justify-center items-center">
        <span className="text-white/30 text-xs font-semibold uppercase tracking-wider mr-1">Suggestions:</span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            onClick={() => { setValue(ex); onSearch(ex); }}
            disabled={isLoading}
            className="px-3 py-1.5 rounded-xl border border-white/5 bg-white/[0.01] text-white/50 text-xs font-medium hover:border-brand-500/30 hover:bg-brand-500/5 hover:text-brand-400 transition-all disabled:opacity-40"
          >
            {ex}
          </button>
        ))}
      </div>
    </div>
  );
}
