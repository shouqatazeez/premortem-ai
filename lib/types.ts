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

export interface PreMortemAnalysis {
  riskScore: number;
  riskLevel: "low" | "moderate" | "high" | "critical";
  successProbability: number;

  redTeam: {
    cto: PersonaAttack;
    investor: PersonaAttack;
    customer: PersonaAttack;
    debate: string;
  };

  failureChain: FailureNode[];
  projectDNA: ProjectDNA;

  killShot: {
    risk: string;
    action: string;
    impact: string;
  };

  assumptions: AssumptionCheck[];

  recovery: {
    cutFeatures: string[];
    keepFeatures: string[];
    reorderPriority: string[];
    revisedTimeline: TimelineMilestone[];
    riskMitigations: string[];
    newStrategy: string;
  };

  improvedRiskScore: number;
  improvedSuccessProbability: number;
  improvedProjectDNA: ProjectDNA;
  transformationSummary: string;
  keyChanges: BeforeAfterItem[];
}

export interface PersonaAttack {
  persona: "CTO" | "Investor" | "Customer";
  verdict: string;
  concerns: string[];
  question: string;
  severity: "low" | "medium" | "high" | "critical";
}

export interface FailureNode {
  step: number;
  event: string;
  cause: string;
  probability: number;
  leadsTo: string;
}

export interface ProjectDNA {
  innovation: number;
  executionRisk: number;
  complexity: number;
  marketReadiness: number;
  technicalRisk: number;
  deliveryConfidence: number;
}

export interface AssumptionCheck {
  assumption: string;
  status: "supported" | "unsupported" | "dangerous";
  explanation: string;
  evidenceNeeded?: string;
}

export interface TimelineMilestone {
  week: string;
  milestone: string;
  focus: string;
}

export interface BeforeAfterItem {
  before: string;
  after: string;
  reason: string;
}
