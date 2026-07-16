"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Crosshair } from "lucide-react";

interface KillShotProps {
  killShot: {
    risk: string;
    action: string;
    impact: string;
  };
}

export function KillShot({ killShot }: KillShotProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Kill Shot</h2>

      <Card className="border-destructive/50 bg-destructive/5">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-start gap-3">
            <Crosshair className="h-6 w-6 text-destructive shrink-0 mt-0.5" />
            <div className="space-y-3">
              <div>
                <p className="text-xs font-semibold text-destructive uppercase tracking-wide">
                  What kills you
                </p>
                <p className="text-sm font-medium mt-1">{killShot.risk}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-green-600 uppercase tracking-wide">
                  Do this now
                </p>
                <p className="text-sm font-medium mt-1">{killShot.action}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                  Impact
                </p>
                <p className="text-sm text-muted-foreground mt-1">{killShot.impact}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
