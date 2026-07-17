"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { KillShot as KillShotType } from "@/lib/types";
import { Crosshair } from "lucide-react";

interface KillShotProps {
  killShot: KillShotType;
}

export function KillShot({ killShot }: KillShotProps) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">Kill Shot</h2>
        <p className="text-sm text-muted-foreground mt-1">
          The single biggest reason this project fails.
        </p>
      </div>

      <Card className="border-destructive/50 bg-destructive/5">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="shrink-0">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
                <Crosshair className="h-6 w-6 text-destructive" />
              </div>
            </div>
            <div className="space-y-3 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold">{killShot.risk}</h3>
                <Badge variant="destructive">{killShot.confidence}%</Badge>
              </div>

              <div className="space-y-2">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Why this kills you
                  </p>
                  <p className="text-sm mt-0.5">{killShot.why}</p>
                </div>

                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Impact if unaddressed
                  </p>
                  <p className="text-sm mt-0.5">{killShot.impact}</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
