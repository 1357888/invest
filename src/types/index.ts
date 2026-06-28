export type AgentStatus = "pending" | "running" | "done" | "error";

export interface AgentStep {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  startedAt?: number;
  completedAt?: number;
  data?: unknown;
}

export interface ResearchData {
  companyName: string;
  ticker?: string;
  industry?: string;
  description?: string;
  marketCap?: string;
  revenue?: string;
  employees?: string;
  founded?: string;
  headquarters?: string;
  products?: string[];
  website?: string;
}

export interface FinancialData {
  revenueGrowth?: string;
  grossMargin?: string;
  operatingMargin?: string;
  netMargin?: string;
  debtToEquity?: string;
  currentRatio?: string;
  roe?: string;
  eps?: string;
  peRatio?: string;
  pbRatio?: string;
  cashFlow?: string;
  revenueHistory?: { year: string; value: number }[];
  profitHistory?: { year: string; value: number }[];
  summary?: string;
}

export interface NewsItem {
  title: string;
  summary: string;
  sentiment: "positive" | "negative" | "neutral";
  source?: string;
  date?: string;
  url?: string;
}

export interface NewsData {
  items: NewsItem[];
  overallSentiment: "positive" | "negative" | "mixed";
  keyRisks: string[];
  summary?: string;
}

export interface SentimentData {
  reddit?: string;
  twitter?: string;
  analystRating?: string;
  publicMood: "bullish" | "bearish" | "neutral" | "mixed";
  sentimentScore: number; // -100 to 100
  summary?: string;
  analystConsensus?: string;
  targetPrice?: string;
}

export interface Competitor {
  name: string;
  strength: string;
  weakness?: string;
}

export interface CompetitiveData {
  competitors: Competitor[];
  marketPosition: string;
  moat: string;
  competitiveAdvantages: string[];
  threats: string[];
  summary?: string;
}

export interface Risk {
  category: string;
  description: string;
  score: number; // 1-10
  severity: "low" | "medium" | "high" | "critical";
}

export interface RiskData {
  risks: Risk[];
  overallRiskScore: number;
  summary?: string;
}

export interface ScoreCard {
  financialHealth: number;
  growth: number;
  profitability: number;
  leadership: number;
  innovation: number;
  marketPosition: number;
  risk: number;
  valuation: number;
  total: number;
}

export interface BullBearDebate {
  bullArguments: string[];
  bearArguments: string[];
  winner: "bull" | "bear" | "neutral";
  winnerReason: string;
}

export interface DecisionData {
  recommendation: "INVEST" | "WATCHLIST" | "PASS";
  confidence: number;
  reasoning: string;
  strengths: string[];
  weaknesses: string[];
  keyRisks: string[];
  longTermOutlook: string;
  investmentThesis: {
    whyInvest: string;
    whyNot: string;
    whatCouldChange: string;
  };
  scoreCard: ScoreCard;
  bullBearDebate: BullBearDebate;
  eli5?: string;
  followUpQA?: { question: string; answer: string }[];
}

export interface AnalysisResult {
  companyName: string;
  analyzedAt: string;
  steps: AgentStep[];
  research?: ResearchData;
  financial?: FinancialData;
  news?: NewsData;
  sentiment?: SentimentData;
  competitive?: CompetitiveData;
  riskData?: RiskData;
  decision?: DecisionData;
  error?: string;
}

export type StreamEvent =
  | { type: "step_start"; stepId: string }
  | { type: "step_done"; stepId: string; data: unknown }
  | { type: "step_error"; stepId: string; error: string }
  | { type: "complete"; result: AnalysisResult }
  | { type: "error"; message: string };
