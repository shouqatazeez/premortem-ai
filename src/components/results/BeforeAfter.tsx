"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { ProjectDNA, BeforeAfterItem } from "@/lib/types";
import { BarChart3 } from "lucide-react";

interface BeforeAfterProps {
  riskScore: number;
  improvedRiskScore: number;
  successProbability: number;
  improvedSuccessProbability: number;
  projectDNA: ProjectDNA;
  improvedProjectDNA: ProjectDNA;
  keyChanges: BeforeAfterItem[];
  transformationSummary: string;
}

export function BeforeAfter({
  riskScore,
  improvedRiskScore,
  successProbability,
  improvedSuccessProbability,
  projectDNA,
  improvedProjectDNA,
  keyChanges,
  transformationSummary,
}: BeforeAfterProps) {
  const dnaComparison = [
    { dimension: "Innovation", before: projectDNA.innovation, after: improvedProjectDNA.innovation },
    { dimension: "Exec Risk", before: projectDNA.executionRisk, after: improvedProjectDNA.executionRisk },
    { dimension: "Complexity", before: projectDNA.complexity, after: improvedProjectDNA.complexity },
    { dimension: "Market Ready", before: projectDNA.marketReadiness, after: improvedProjectDNA.marketReadiness },
    { dimension: "Tech Risk", before: projectDNA.technicalRisk, after: improvedProjectDNA.technicalRisk },
    { dimension: "Delivery", before: projectDNA.deliveryConfidence, after: improvedProjectDNA.deliveryConfidence },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <BarChart3 className="h-6 w-6" />
          Transformation
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Visual proof the AI made your project better.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="border-red-500/30 bg-red-500/5">
          <CardContent className="p-6 text-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase">Before</p>
            <p className="text-4xl font-bold text-red-500 mt-2">{riskScore}</p>
            <p className="text-xs text-muted-foreground mt-1">Risk Score</p>
            <p className="text-sm mt-2">Success: {successProbability}%</p>
          </CardContent>
        </Card>

        <Card className="border-green-500/30 bg-green-500/5">
          <CardContent className="p-6 text-center">
            <p className="text-xs font-semibold text-muted-foreground uppercase">After</p>
            <p className="text-4xl font-bold text-green-500 mt-2">{improvedRiskScore}</p>
            <p className="text-xs text-muted-foreground mt-1">Risk Score</p>
            <p className="text-sm mt-2">Success: {improvedSuccessProbability}%</p>
          </CardContent>
        </Card>
      </div>

      <Separator />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">What Changed</h3>
        <div className="space-y-3">
          {keyChanges.map((change, i) => (
            <div key={i} className="rounded-lg border p-4 space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-red-500 text-xs font-bold mt-0.5">BEFORE</span>
                <p className="text-sm">{change.before}</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-green-500 text-xs font-bold mt-0.5">AFTER</span>
                <p className="text-sm">{change.after}</p>
              </div>
              <p className="text-xs text-muted-foreground italic pl-14">
                {change.reason}
              </p>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold">DNA Comparison</h3>
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={dnaComparison}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis
                dataKey="dimension"
                tick={{ fontSize: 11, fill: "hsl(var(--muted-foreground))" }}
              />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fontSize: 10 }} />
              <Radar
                name="Before"
                dataKey="before"
                stroke="hsl(0, 70%, 50%)"
                fill="hsl(0, 70%, 50%)"
                fillOpacity={0.1}
                strokeWidth={2}
              />
              <Radar
                name="After"
                dataKey="after"
                stroke="hsl(142, 70%, 45%)"
                fill="hsl(142, 70%, 45%)"
                fillOpacity={0.15}
                strokeWidth={2}
              />
              <Legend />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <Separator />

      <div className="rounded-lg bg-muted p-6">
        <h3 className="text-sm font-semibold mb-2">Executive Summary</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {transformationSummary}
        </p>
      </div>
    </div>
  );
}
