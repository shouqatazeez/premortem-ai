"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import type { RecoveryItem } from "@/lib/types";
import { Wrench, ArrowDown } from "lucide-react";

interface RecoveryPlanProps {
  recovery: RecoveryItem[];
}

export function RecoveryPlan({ recovery }: RecoveryPlanProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Wrench className="h-6 w-6" />
          Recovery Mode
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          The board switches into Co-Founder mode. Instead of criticizing — redesigning.
        </p>
      </div>

      <div className="space-y-4">
        {recovery.map((item, i) => (
          <Card key={i}>
            <CardContent className="p-5 space-y-3">
              <div className="space-y-2">
                <div>
                  <p className="text-xs font-semibold text-destructive uppercase tracking-wide">
                    Problem
                  </p>
                  <p className="text-sm font-medium mt-0.5">{item.problem}</p>
                </div>

                <ArrowDown className="h-4 w-4 text-muted-foreground mx-auto" />

                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Why it matters
                  </p>
                  <p className="text-sm mt-0.5">{item.reason}</p>
                </div>

                <ArrowDown className="h-4 w-4 text-muted-foreground mx-auto" />

                <div>
                  <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                    Improved Strategy
                  </p>
                  <p className="text-sm mt-0.5">{item.improvedStrategy}</p>
                </div>

                <ArrowDown className="h-4 w-4 text-muted-foreground mx-auto" />

                <div>
                  <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                    Expected Improvement
                  </p>
                  <p className="text-sm mt-0.5">{item.expectedImprovement}</p>
                </div>
              </div>

              {i < recovery.length - 1 && <Separator />}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
