"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { TimelineMilestone } from "@/lib/types";
import { Scissors, Check, ArrowUpDown, Calendar, Shield, Target, Wrench } from "lucide-react";

interface RecoveryPlanProps {
  recovery: {
    cutFeatures: string[];
    keepFeatures: string[];
    reorderPriority: string[];
    revisedTimeline: TimelineMilestone[];
    riskMitigations: string[];
    newStrategy: string;
  };
}

export function RecoveryPlan({ recovery }: RecoveryPlanProps) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Wrench className="h-6 w-6" />
          AI Recovery Mode
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Based on the analysis, here&apos;s how to redesign this project to maximize success.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Scissors className="h-4 w-4 text-red-500" />
              Cut
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1.5">
              {recovery.cutFeatures.map((item, i) => (
                <li key={i} className="text-sm text-muted-foreground flex gap-2">
                  <span className="text-red-500">✕</span>
                  {item}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <Check className="h-4 w-4 text-green-500" />
              Keep
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-1.5">
              {recovery.keepFeatures.map((item, i) => (
                <li key={i} className="text-sm text-muted-foreground flex gap-2">
                  <span className="text-green-500">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-2">
              <ArrowUpDown className="h-4 w-4 text-blue-500" />
              Reorder
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-1.5">
              {recovery.reorderPriority.map((item, i) => (
                <li key={i} className="text-sm text-muted-foreground flex gap-2">
                  <span className="text-blue-500 font-bold">{i + 1}.</span>
                  {item}
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>

      <Separator />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Revised Timeline
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {recovery.revisedTimeline.map((milestone) => (
            <div key={milestone.week} className="rounded-lg border p-3 space-y-1">
              <p className="text-xs font-bold text-primary">{milestone.week}</p>
              <p className="text-sm font-medium">{milestone.milestone}</p>
              <p className="text-xs text-muted-foreground">{milestone.focus}</p>
            </div>
          ))}
        </div>
      </div>

      <Separator />

      <div className="space-y-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Shield className="h-5 w-5" />
          Risk Mitigations
        </h3>
        <ul className="space-y-2">
          {recovery.riskMitigations.map((item, i) => (
            <li key={i} className="text-sm flex gap-2">
              <Shield className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <Separator />

      <div className="space-y-2">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Target className="h-5 w-5" />
          New Strategy
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {recovery.newStrategy}
        </p>
      </div>
    </div>
  );
}
