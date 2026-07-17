"use client";

import { Card, CardContent } from "@/components/ui/card";
import type { DebateMessage } from "@/lib/types";
import {
  TrendingUp,
  Monitor,
  LayoutGrid,
  Megaphone,
  Palette,
  ShieldAlert,
} from "lucide-react";

interface DebateThreadProps {
  debate: DebateMessage[];
}

const roleConfig: Record<string, { icon: typeof TrendingUp; color: string; bg: string }> = {
  Investor: { icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-50 border-emerald-200" },
  CTO: { icon: Monitor, color: "text-blue-500", bg: "bg-blue-50 border-blue-200" },
  "Product Manager": { icon: LayoutGrid, color: "text-violet-500", bg: "bg-violet-50 border-violet-200" },
  "Growth Expert": { icon: Megaphone, color: "text-orange-500", bg: "bg-orange-50 border-orange-200" },
  "UX Designer": { icon: Palette, color: "text-pink-500", bg: "bg-pink-50 border-pink-200" },
  "Risk Analyst": { icon: ShieldAlert, color: "text-red-500", bg: "bg-red-50 border-red-200" },
};

export function DebateThread({ debate }: DebateThreadProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Board Discussion</h2>
        <p className="text-sm text-muted-foreground mt-1">
          The experts challenge each other&apos;s positions.
        </p>
      </div>

      <div className="space-y-3">
        {debate.map((msg, i) => {
          const config = roleConfig[msg.role] || roleConfig["Risk Analyst"];
          const Icon = config.icon;

          return (
            <Card key={i} className={`border ${config.bg}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="shrink-0 mt-0.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white border shadow-sm">
                      <Icon className={`h-4 w-4 ${config.color}`} />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold">{msg.role}</span>
                      {msg.respondsTo && (
                        <span className="text-xs text-muted-foreground">
                          replying to {msg.respondsTo}
                        </span>
                      )}
                    </div>
                    <p className="text-sm leading-relaxed">{msg.message}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
