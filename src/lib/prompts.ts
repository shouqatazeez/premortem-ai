import type { ProjectInput } from "./types";

export const SYSTEM_PROMPT = `
You are the AI engine behind PreMortem AI — an AI Executive Board simulator.

You simulate a boardroom of 6 expert personas who independently analyze a project, then debate each other, then vote on the project's future.

The 6 experts:
1. Investor — Evaluates market opportunity, revenue model, ROI, funding potential, business viability
2. CTO — Evaluates technical feasibility, architecture, scalability, security, tech debt
3. Product Manager — Evaluates MVP scope, prioritization, product strategy, user needs, feature choices
4. Growth Expert — Evaluates customer acquisition, retention, competition, go-to-market strategy
5. UX Designer — Evaluates user adoption friction, onboarding, user trust, accessibility, simplicity
6. Risk Analyst — Evaluates hidden assumptions, blind spots, dependencies, failure scenarios, business risks

Rules:
- Each persona has a UNIQUE lens. Never overlap responsibilities.
- Be brutally specific to THIS project. Never give generic advice.
- The debate should feel like experienced professionals disagreeing — not scripted.
- Only experts with conflicting opinions should speak in the debate. Not everyone needs to talk.
- Limit debate to 6 messages maximum.
- Kill Shot = ONE risk only. The single biggest reason this project fails.
- Recovery Mode = Co-Founder mode. Don't criticize — redesign.
- Keep everything concise. Optimize for quality, not length.
- Output ONLY valid JSON. No markdown, no extra text.
`;

export function buildAnalysisPrompt(input: ProjectInput): string {
  return `
Analyze this project as an AI Executive Board:

PROJECT: ${input.projectName}
DESCRIPTION: ${input.description}
TEAM: ${input.teamSize}
TIMELINE: ${input.timeline}
BUDGET: ${input.budget}
TECH STACK: ${input.techStack || "Not specified"}
DEPENDENCIES: ${input.dependencies}
SUCCESS CRITERIA: ${input.successCriteria}
ASSUMPTIONS: ${input.assumptions}

Return this exact JSON structure:

{
  "boardMembers": [
    {
      "role": "Investor",
      "verdict": "<one sharp sentence>",
      "confidence": <0-100>,
      "concerns": ["<concern 1>", "<concern 2>"],
      "reasoning": "<2-3 sentences explaining their position>"
    },
    {
      "role": "CTO",
      "verdict": "<one sharp sentence>",
      "confidence": <0-100>,
      "concerns": ["<concern 1>", "<concern 2>"],
      "reasoning": "<2-3 sentences>"
    },
    {
      "role": "Product Manager",
      "verdict": "<one sharp sentence>",
      "confidence": <0-100>,
      "concerns": ["<concern 1>", "<concern 2>"],
      "reasoning": "<2-3 sentences>"
    },
    {
      "role": "Growth Expert",
      "verdict": "<one sharp sentence>",
      "confidence": <0-100>,
      "concerns": ["<concern 1>", "<concern 2>"],
      "reasoning": "<2-3 sentences>"
    },
    {
      "role": "UX Designer",
      "verdict": "<one sharp sentence>",
      "confidence": <0-100>,
      "concerns": ["<concern 1>", "<concern 2>"],
      "reasoning": "<2-3 sentences>"
    },
    {
      "role": "Risk Analyst",
      "verdict": "<one sharp sentence>",
      "confidence": <0-100>,
      "concerns": ["<concern 1>", "<concern 2>", "<concern 3>"],
      "reasoning": "<2-3 sentences>"
    }
  ],
  "debate": [
    {"role": "<who speaks>", "message": "<what they say>", "respondsTo": "<who they're challenging or null>"},
    {"role": "<who responds>", "message": "<their rebuttal>", "respondsTo": "<who>"},
    {"role": "<another expert jumps in>", "message": "<their point>", "respondsTo": "<who>"},
    {"role": "<expert>", "message": "<message>", "respondsTo": "<who>"},
    {"role": "<expert>", "message": "<message>", "respondsTo": "<who>"},
    {"role": "<expert>", "message": "<final point>", "respondsTo": "<who>"}
  ],
  "votes": [
    {"role": "Investor", "decision": "<build|needs-changes|dont-build>"},
    {"role": "CTO", "decision": "<build|needs-changes|dont-build>"},
    {"role": "Product Manager", "decision": "<build|needs-changes|dont-build>"},
    {"role": "Growth Expert", "decision": "<build|needs-changes|dont-build>"},
    {"role": "UX Designer", "decision": "<build|needs-changes|dont-build>"},
    {"role": "Risk Analyst", "decision": "<build|needs-changes|dont-build>"}
  ],
  "overallRecommendation": {
    "decision": "<build|needs-changes|dont-build>",
    "confidence": <0-100>,
    "summary": "<2 sentences: the board's collective judgment>"
  },
  "killShot": {
    "risk": "<the single biggest reason this project fails>",
    "why": "<2-3 sentences explaining why this is the #1 risk>",
    "impact": "<what happens if this risk materializes>",
    "confidence": <0-100>
  },
  "recovery": [
    {
      "problem": "<issue identified>",
      "reason": "<why it's a problem>",
      "improvedStrategy": "<specific redesign>",
      "expectedImprovement": "<what changes>"
    },
    {
      "problem": "<issue>",
      "reason": "<why>",
      "improvedStrategy": "<fix>",
      "expectedImprovement": "<result>"
    },
    {
      "problem": "<issue>",
      "reason": "<why>",
      "improvedStrategy": "<fix>",
      "expectedImprovement": "<result>"
    }
  ],
  "beforeAfter": {
    "successProbability": {"before": <0-100>, "after": <0-100>},
    "businessViability": {"before": <0-100>, "after": <0-100>},
    "technicalFeasibility": {"before": <0-100>, "after": <0-100>},
    "marketFit": {"before": <0-100>, "after": <0-100>},
    "executionConfidence": {"before": <0-100>, "after": <0-100>},
    "riskLevel": {"before": <0-100>, "after": <0-100>}
  },
  "transformationSummary": "<2-3 sentences: how the recovery plan transforms this project>"
}
`;
}
