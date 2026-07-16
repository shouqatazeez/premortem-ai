"use client";

interface RiskScoreProps {
  score: number;
  level: "low" | "moderate" | "high" | "critical";
  successProbability: number;
}

const levelColors = {
  low: "text-green-500",
  moderate: "text-yellow-500",
  high: "text-red-500",
  critical: "text-red-700",
};

const levelBgColors = {
  low: "stroke-green-500",
  moderate: "stroke-yellow-500",
  high: "stroke-red-500",
  critical: "stroke-red-700",
};

export function RiskScore({ score, level, successProbability }: RiskScoreProps) {
  const circumference = 2 * Math.PI * 60;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-6">
      <h2 className="text-2xl font-bold">Project Risk Score</h2>

      <div className="relative w-40 h-40">
        <svg className="w-40 h-40 -rotate-90" viewBox="0 0 140 140">
          <circle
            cx="70"
            cy="70"
            r="60"
            fill="none"
            stroke="currentColor"
            strokeWidth="10"
            className="text-muted/30"
          />
          <circle
            cx="70"
            cy="70"
            r="60"
            fill="none"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className={levelBgColors[level]}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-4xl font-bold ${levelColors[level]}`}>
            {score}
          </span>
          <span className="text-xs text-muted-foreground uppercase font-medium">
            {level}
          </span>
        </div>
      </div>

      <p className="text-sm text-muted-foreground text-center">
        Success probability: <span className="font-semibold text-foreground">{successProbability}%</span>
      </p>
    </div>
  );
}
