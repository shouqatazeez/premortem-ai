"use client";

import { Badge } from "@/components/ui/badge";
import type { AssumptionCheck } from "@/lib/types";
import { CheckCircle, AlertTriangle, ShieldAlert } from "lucide-react";

interface AssumptionsProps {
  assumptions: AssumptionCheck[];
}

const statusConfig = {
  supported: {
    label: "Supported",
    variant: "secondary" as const,
    icon: CheckCircle,
    iconColor: "text-green-500",
  },
  unsupported: {
    label: "Unsupported",
    variant: "outline" as const,
    icon: AlertTriangle,
    iconColor: "text-yellow-500",
  },
  dangerous: {
    label: "Dangerous",
    variant: "destructive" as const,
    icon: ShieldAlert,
    iconColor: "text-red-500",
  },
};

export function Assumptions({ assumptions }: AssumptionsProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Assumption Challenges</h2>

      <div className="space-y-3">
        {assumptions.map((item, i) => {
          const config = statusConfig[item.status];
          const Icon = config.icon;
          return (
            <div key={i} className="rounded-lg border p-4 space-y-2">
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium flex items-center gap-2">
                  <Icon className={`h-4 w-4 ${config.iconColor} shrink-0`} />
                  {item.assumption}
                </p>
                <Badge variant={config.variant}>{config.label}</Badge>
              </div>
              <p className="text-sm text-muted-foreground pl-6">{item.explanation}</p>
              {item.evidenceNeeded && (
                <p className="text-xs text-muted-foreground italic pl-6">
                  Evidence needed: {item.evidenceNeeded}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
