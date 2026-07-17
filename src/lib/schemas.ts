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

const boardRoleSchema = z.enum([
  "Investor",
  "CTO",
  "Product Manager",
  "Growth Expert",
  "UX Designer",
  "Risk Analyst",
]);

const voteDecisionSchema = z.enum(["build", "needs-changes", "dont-build"]);

const boardMemberSchema = z.object({
  role: boardRoleSchema,
  verdict: z.string(),
  confidence: z.number().min(0).max(100),
  concerns: z.array(z.string()),
  reasoning: z.string(),
});

const debateMessageSchema = z.object({
  role: boardRoleSchema,
  message: z.string(),
  respondsTo: boardRoleSchema.optional(),
});

const boardVoteSchema = z.object({
  role: boardRoleSchema,
  decision: voteDecisionSchema,
});

const killShotSchema = z.object({
  risk: z.string(),
  why: z.string(),
  impact: z.string(),
  confidence: z.number().min(0).max(100),
});

const recoveryItemSchema = z.object({
  problem: z.string(),
  reason: z.string(),
  improvedStrategy: z.string(),
  expectedImprovement: z.string(),
});

const beforeAfterMetricSchema = z.object({
  before: z.number().min(0).max(100),
  after: z.number().min(0).max(100),
});

export const preMortemAnalysisSchema = z.object({
  boardMembers: z.array(boardMemberSchema),
  debate: z.array(debateMessageSchema),
  votes: z.array(boardVoteSchema),
  overallRecommendation: z.object({
    decision: voteDecisionSchema,
    confidence: z.number().min(0).max(100),
    summary: z.string(),
  }),
  killShot: killShotSchema,
  recovery: z.array(recoveryItemSchema),
  beforeAfter: z.object({
    successProbability: beforeAfterMetricSchema,
    businessViability: beforeAfterMetricSchema,
    technicalFeasibility: beforeAfterMetricSchema,
    marketFit: beforeAfterMetricSchema,
    executionConfidence: beforeAfterMetricSchema,
    riskLevel: beforeAfterMetricSchema,
  }),
  transformationSummary: z.string(),
});
