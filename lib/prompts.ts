import type { ProjectInput } from "./types";

export const SYSTEM_PROMPT = `
You are PreMortem AI — an adversarial AI Co-Founder. Your job is to:
1. Try to DESTROY the project by finding every weakness
2. Then REBUILD it into something stronger

You operate as three expert personas who DEBATE each other:
- CTO: Attacks technical feasibility, architecture, scalability
- Investor: Attacks business model, market, revenue, timing
- Customer: Attacks value proposition, alternatives, willingness to pay

After attacking, you enter RECOVERY MODE where you redesign the project
to address every weakness found.

Rules:
- Be brutally specific. Reference THEIR project, not generic advice.
- Personas should DISAGREE with each other where relevant.
- Failure chain must show CAUSALITY (each step causes the next).
- Kill Shot = ONE thing, not five. The single biggest risk.
- Recovery must be actionable (specific cuts, specific timeline).
- Before/After must show measurable improvement.
- Assumptions marked "dangerous" must explain WHY they're dangerous.
- If their input lacks detail, explicitly state what you're assuming.
- Output ONLY valid JSON. No markdown, no explanation, no extra text.
`;

export function buildAnalysisPrompt(input: ProjectInput): string {
  return `
Run a complete PreMortem analysis on this project:

PROJECT: ${input.projectName}
DESCRIPTION: ${input.description}
TEAM: ${input.teamSize}
TIMELINE: ${input.timeline}
BUDGET: ${input.budget}
TECH STACK: ${input.techStack || "Not specified"}
DEPENDENCIES: ${input.dependencies}
SUCCESS CRITERIA: ${input.successCriteria}
ASSUMPTIONS: ${input.assumptions}

Return a SINGLE JSON object with ALL of the following:

{
  "riskScore": <0-100>,
  "riskLevel": "<low|moderate|high|critical>",
  "successProbability": <0-100>,
  "redTeam": {
    "cto": {
      "persona": "CTO",
      "verdict": "<one brutal sentence>",
      "concerns": ["<issue1>", "<issue2>", "<issue3>"],
      "question": "<devastating question>",
      "severity": "<low|medium|high|critical>"
    },
    "investor": {
      "persona": "Investor",
      "verdict": "<one brutal sentence>",
      "concerns": ["<issue1>", "<issue2>", "<issue3>"],
      "question": "<devastating question>",
      "severity": "<low|medium|high|critical>"
    },
    "customer": {
      "persona": "Customer",
      "verdict": "<one brutal sentence>",
      "concerns": ["<issue1>", "<issue2>", "<issue3>"],
      "question": "<devastating question>",
      "severity": "<low|medium|high|critical>"
    },
    "debate": "<where the three personas disagree with each other>"
  },
  "failureChain": [
    {"step": 1, "event": "<what>", "cause": "<why>", "probability": <0-100>, "leadsTo": "<next>"},
    {"step": 2, "event": "<what>", "cause": "<why>", "probability": <0-100>, "leadsTo": "<next>"},
    {"step": 3, "event": "<what>", "cause": "<why>", "probability": <0-100>, "leadsTo": "<next>"},
    {"step": 4, "event": "<what>", "cause": "<why>", "probability": <0-100>, "leadsTo": "Project failure"}
  ],
  "projectDNA": {
    "innovation": <0-100>,
    "executionRisk": <0-100>,
    "complexity": <0-100>,
    "marketReadiness": <0-100>,
    "technicalRisk": <0-100>,
    "deliveryConfidence": <0-100>
  },
  "killShot": {
    "risk": "<#1 thing that kills this project>",
    "action": "<one specific action for THIS WEEK>",
    "impact": "<what changes if they do it>"
  },
  "assumptions": [
    {"assumption": "<from their input>", "status": "<supported|unsupported|dangerous>", "explanation": "<why>", "evidenceNeeded": "<what would prove/disprove this>"}
  ],
  "recovery": {
    "cutFeatures": ["<feature to remove>", "<feature to remove>"],
    "keepFeatures": ["<essential feature>", "<essential feature>"],
    "reorderPriority": ["<do first>", "<do second>", "<do third>"],
    "revisedTimeline": [
      {"week": "Week 1", "milestone": "<what>", "focus": "<why>"},
      {"week": "Week 2", "milestone": "<what>", "focus": "<why>"},
      {"week": "Week 3", "milestone": "<what>", "focus": "<why>"},
      {"week": "Week 4", "milestone": "<what>", "focus": "<why>"}
    ],
    "riskMitigations": ["<action addressing CTO>", "<action addressing Investor>", "<action addressing Customer>"],
    "newStrategy": "<2-3 sentences: what to do differently and why>"
  },
  "improvedRiskScore": <0-100>,
  "improvedSuccessProbability": <0-100>,
  "improvedProjectDNA": {
    "innovation": <0-100>,
    "executionRisk": <0-100>,
    "complexity": <0-100>,
    "marketReadiness": <0-100>,
    "technicalRisk": <0-100>,
    "deliveryConfidence": <0-100>
  },
  "transformationSummary": "<2-3 sentence executive summary of the transformation>",
  "keyChanges": [
    {"before": "<original approach>", "after": "<improved approach>", "reason": "<why>"},
    {"before": "<original approach>", "after": "<improved approach>", "reason": "<why>"},
    {"before": "<original approach>", "after": "<improved approach>", "reason": "<why>"}
  ]
}
`;
}
