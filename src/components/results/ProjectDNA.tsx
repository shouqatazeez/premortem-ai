"use client";

import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import type { ProjectDNA as ProjectDNAType } from "@/lib/types";

interface ProjectDNAProps {
  dna: ProjectDNAType;
}

export function ProjectDNA({ dna }: ProjectDNAProps) {
  const data = [
    { dimension: "Innovation", value: dna.innovation },
    { dimension: "Execution Risk", value: dna.executionRisk },
    { dimension: "Complexity", value: dna.complexity },
    { dimension: "Market Ready", value: dna.marketReadiness },
    { dimension: "Tech Risk", value: dna.technicalRisk },
    { dimension: "Delivery", value: dna.deliveryConfidence },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Project DNA</h2>
      <p className="text-sm text-muted-foreground">
        Your project&apos;s profile across 6 key dimensions.
      </p>

      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data}>
            <PolarGrid stroke="hsl(var(--border))" />
            <PolarAngleAxis
              dataKey="dimension"
              tick={{ fontSize: 12, fill: "hsl(var(--muted-foreground))" }}
            />
            <PolarRadiusAxis
              angle={90}
              domain={[0, 100]}
              tick={{ fontSize: 10 }}
            />
            <Radar
              name="Project DNA"
              dataKey="value"
              stroke="hsl(var(--primary))"
              fill="hsl(var(--primary))"
              fillOpacity={0.2}
              strokeWidth={2}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
