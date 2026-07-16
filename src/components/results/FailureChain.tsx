"use client";

import { Card, CardContent } from "@/components/ui/card";
import type { FailureNode } from "@/lib/types";
import { ArrowDown } from "lucide-react";

interface FailureChainProps {
  chain: FailureNode[];
}

export function FailureChain({ chain }: FailureChainProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Failure Chain</h2>
      <p className="text-sm text-muted-foreground">
        How one failure cascades into project death.
      </p>

      <div className="flex flex-col items-center gap-2">
        {chain.map((node, i) => (
          <div key={node.step} className="flex flex-col items-center w-full max-w-md">
            <Card className="w-full">
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold bg-destructive/10 text-destructive px-2 py-0.5 rounded">
                        Step {node.step}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {node.probability}% likely
                      </span>
                    </div>
                    <p className="text-sm font-medium">{node.event}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Because: {node.cause}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {i < chain.length - 1 && (
              <div className="flex flex-col items-center py-1">
                <ArrowDown className="h-5 w-5 text-destructive" />
                <span className="text-[10px] text-muted-foreground">
                  {node.leadsTo}
                </span>
              </div>
            )}

            {i === chain.length - 1 && (
              <div className="flex flex-col items-center py-2">
                <ArrowDown className="h-5 w-5 text-destructive" />
                <span className="text-sm font-bold text-destructive mt-1">
                  Project Failure
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
