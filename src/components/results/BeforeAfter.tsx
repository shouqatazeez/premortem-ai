"use client";

import { Card, CardContent } from "@/components/ui/card";
import type { BeforeAfterMetrics } from "@/lib/types";
import { BarChart3, ArrowRight } from "lucide-react";

interface BeforeAfterProps {
  beforeAfter: BeforeAfterMetrics;
  transformationSummary: string;
}

const metricLabels: Record<keyof BeforeAfterMetrics, string> = {
  successProbability: "Success Probability",
  businessViability: "Business Viability",
  technicalFeasibility: "Technical Feasibility",
  marketFit: "Market Fit",
  executionConfidence: "Execution Confidence",
  riskLevel: "Risk Level",
};

function MetricRow({
  label,
  before,
  after,
  invertColor,
}: {
  label: string;
  before: number;
  after: number;
  invertColor?: boolean;
}) {
  const improved = invertColor ? after < before : after > before;
  const change = after - before;
  const sign = change > 0 ? "+" : "";

  return (
    <div className="flex items-center gap-3 py-2">
      <span className="text-sm flex-1 min-w-0">{label}</span>
      <span className="text-sm text-muted-foreground w-10 text-right">{before}</span>
      <ArrowRight className="h-3 w-3 text-muted-foreground shrink-0" />
      <span className={`text-sm font-semibold w-10 text-right ${improved ? "text-green-600" : "text-red-500"}`}>
        {after}
      </span>
      <span className={`text-xs w-12 text-right ${improved ? "text-green-600" : "text-red-500"}`}>
        {sign}{change}
      </span>
    </div>
  );
}

export function BeforeAfter({ beforeAfter, transformationSummary }: BeforeAfterProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <BarChart3 className="h-6 w-6" />
          Transformation
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          How the recovery plan improves your project.
        </p>
      </div>

      <Card>
        <CardContent className="p-5">
          <div className="flex items-center gap-3 mb-3 text-xs text-muted-foreground font-medium">
            <span className="flex-1">Metric</span>
            <span className="w-10 text-right">Before</span>
            <span className="w-3" />
            <span className="w-10 text-right">After</span>
            <span className="w-12 text-right">Change</span>
          </div>

          <div className="divide-y">
            <MetricRow
              label={metricLabels.successProbability}
              before={beforeAfter.successProbability.before}
              after={beforeAfter.successProbability.after}
            />
            <MetricRow
              label={metricLabels.businessViability}
              before={beforeAfter.businessViability.before}
              after={beforeAfter.businessViability.after}
            />
            <MetricRow
              label={metricLabels.technicalFeasibility}
              before={beforeAfter.technicalFeasibility.before}
              after={beforeAfter.technicalFeasibility.after}
            />
            <MetricRow
              label={metricLabels.marketFit}
              before={beforeAfter.marketFit.before}
              after={beforeAfter.marketFit.after}
            />
            <MetricRow
              label={metricLabels.executionConfidence}
              before={beforeAfter.executionConfidence.before}
              after={beforeAfter.executionConfidence.after}
            />
            <MetricRow
              label={metricLabels.riskLevel}
              before={beforeAfter.riskLevel.before}
              after={beforeAfter.riskLevel.after}
              invertColor
            />
          </div>
        </CardContent>
      </Card>

      <div className="rounded-lg bg-muted p-5">
        <h3 className="text-sm font-semibold mb-2">Executive Summary</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {transformationSummary}
        </p>
      </div>
    </div>
  );
}
