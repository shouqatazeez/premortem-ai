"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BoardMember } from "@/lib/types";
import {
  TrendingUp,
  Monitor,
  LayoutGrid,
  Megaphone,
  Palette,
  ShieldAlert,
} from "lucide-react";

interface ExecutiveBoardProps {
  boardMembers: BoardMember[];
}

const roleConfig: Record<string, { icon: typeof TrendingUp; color: string }> = {
  Investor: { icon: TrendingUp, color: "text-emerald-500" },
  CTO: { icon: Monitor, color: "text-blue-500" },
  "Product Manager": { icon: LayoutGrid, color: "text-violet-500" },
  "Growth Expert": { icon: Megaphone, color: "text-orange-500" },
  "UX Designer": { icon: Palette, color: "text-pink-500" },
  "Risk Analyst": { icon: ShieldAlert, color: "text-red-500" },
};

function confidenceBadgeVariant(confidence: number): "default" | "secondary" | "destructive" | "outline" {
  if (confidence >= 70) return "default";
  if (confidence >= 40) return "secondary";
  return "destructive";
}

export function ExecutiveBoard({ boardMembers }: ExecutiveBoardProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">AI Executive Board</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Six expert personas independently analyzed your project.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {boardMembers.map((member) => {
          const config = roleConfig[member.role] || roleConfig["Risk Analyst"];
          const Icon = config.icon;

          return (
            <Card key={member.role}>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm flex items-center gap-2">
                    <Icon className={`h-4 w-4 ${config.color}`} />
                    {member.role}
                  </CardTitle>
                  <Badge variant={confidenceBadgeVariant(member.confidence)}>
                    {member.confidence}% confident
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm font-medium">{member.verdict}</p>

                <ul className="space-y-1">
                  {member.concerns.map((concern, i) => (
                    <li key={i} className="text-xs text-muted-foreground flex gap-1.5">
                      <span className="text-destructive shrink-0">•</span>
                      {concern}
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-muted-foreground leading-relaxed border-t pt-2">
                  {member.reasoning}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
