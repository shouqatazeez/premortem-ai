import { z } from "zod";

export const projectInputSchema = z.object({
  projectName: z.string().min(1, "Project name is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  teamSize: z.enum(["solo", "2-5", "5-10", "10+"]),
  timeline: z.enum(["1-week", "1-month", "3-months", "6-months", "1-year"]),
  budget: z.enum(["zero", "under-50k", "under-5L", "above-5L"]),
  techStack: z.string().optional(),
  dependencies: z.string().min(1, "Dependencies are required"),
  successCriteria: z.string().min(1, "Success criteria is required"),
  assumptions: z.string().min(1, "Assumptions are required"),
});

const personaAttackSchema = z.object({
  persona: z.enum(["CTO", "Investor", "Customer"]),
  verdict: z.string(),
  concerns: z.array(z.string()),
  question: z.string(),
  severity: z.enum(["low", "medium", "high", "critical"]),
});

const failureNodeSchema = z.object({
  step: z.number(),
  event: z.string(),
  cause: z.string(),
  probability: z.number().min(0).max(100),
  leadsTo: z.string(),
});

const projectDNASchema = z.object({
  innovation: z.number().min(0).max(100),
  executionRisk: z.number().min(0).max(100),
  complexity: z.number().min(0).max(100),
  marketReadiness: z.number().min(0).max(100),
  technicalRisk: z.number().min(0).max(100),
  deliveryConfidence: z.number().min(0).max(100),
});

const assumptionCheckSchema = z.object({
  assumption: z.string(),
  status: z.enum(["supported", "unsupported", "dangerous"]),
  explanation: z.string(),
  evidenceNeeded: z.string().optional(),
});

const timelineMilestoneSchema = z.object({
  week: z.string(),
  milestone: z.string(),
  focus: z.string(),
});

const beforeAfterItemSchema = z.object({
  before: z.string(),
  after: z.string(),
  reason: z.string(),
});

export const preMortemAnalysisSchema = z.object({
  riskScore: z.number().min(0).max(100),
  riskLevel: z.enum(["low", "moderate", "high", "critical"]),
  successProbability: z.number().min(0).max(100),
  redTeam: z.object({
    cto: personaAttackSchema,
    investor: personaAttackSchema,
    customer: personaAttackSchema,
    debate: z.string(),
  }),
  failureChain: z.array(failureNodeSchema),
  projectDNA: projectDNASchema,
  killShot: z.object({
    risk: z.string(),
    action: z.string(),
    impact: z.string(),
  }),
  assumptions: z.array(assumptionCheckSchema),
  recovery: z.object({
    cutFeatures: z.array(z.string()),
    keepFeatures: z.array(z.string()),
    reorderPriority: z.array(z.string()),
    revisedTimeline: z.array(timelineMilestoneSchema),
    riskMitigations: z.array(z.string()),
    newStrategy: z.string(),
  }),
  improvedRiskScore: z.number().min(0).max(100),
  improvedSuccessProbability: z.number().min(0).max(100),
  improvedProjectDNA: projectDNASchema,
  transformationSummary: z.string(),
  keyChanges: z.array(beforeAfterItemSchema),
});
