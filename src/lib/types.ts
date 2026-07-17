export interface ProjectInput {
  projectName: string;
  description: string;
  teamSize: "solo" | "2-5" | "5-10" | "10+";
  timeline: "1-week" | "1-month" | "3-months" | "6-months" | "1-year";
  budget: "zero" | "under-50k" | "under-5L" | "above-5L";
  techStack?: string;
  dependencies: string;
  successCriteria: string;
  assumptions: string;
}

export type BoardRole =
  | "Investor"
  | "CTO"
  | "Product Manager"
  | "Growth Expert"
  | "UX Designer"
  | "Risk Analyst";

export type VoteDecision = "build" | "needs-changes" | "dont-build";

export interface BoardMember {
  role: BoardRole;
  verdict: string;
  confidence: number;
  concerns: string[];
  reasoning: string;
}

export interface DebateMessage {
  role: BoardRole;
  message: string;
  respondsTo?: BoardRole;
}

export interface BoardVote {
  role: BoardRole;
  decision: VoteDecision;
}

export interface KillShot {
  risk: string;
  why: string;
  impact: string;
  confidence: number;
}

export interface RecoveryItem {
  problem: string;
  reason: string;
  improvedStrategy: string;
  expectedImprovement: string;
}

export interface BeforeAfterMetrics {
  successProbability: { before: number; after: number };
  businessViability: { before: number; after: number };
  technicalFeasibility: { before: number; after: number };
  marketFit: { before: number; after: number };
  executionConfidence: { before: number; after: number };
  riskLevel: { before: number; after: number };
}

export interface PreMortemAnalysis {
  boardMembers: BoardMember[];
  debate: DebateMessage[];
  votes: BoardVote[];
  overallRecommendation: {
    decision: VoteDecision;
    confidence: number;
    summary: string;
  };
  killShot: KillShot;
  recovery: RecoveryItem[];
  beforeAfter: BeforeAfterMetrics;
  transformationSummary: string;
}
