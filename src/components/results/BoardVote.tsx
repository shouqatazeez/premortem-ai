"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { BoardVote as BoardVoteType, VoteDecision } from "@/lib/types";
import {
  TrendingUp,
  Monitor,
  LayoutGrid,
  Megaphone,
  Palette,
  ShieldAlert,
  CheckCircle,
  AlertTriangle,
  XCircle,
} from "lucide-react";

interface BoardVoteProps {
  votes: BoardVoteType[];
  overallRecommendation: {
    decision: VoteDecision;
    confidence: number;
    summary: string;
  };
}

const roleIcons: Record<string, typeof TrendingUp> = {
  Investor: TrendingUp,
  CTO: Monitor,
  "Product Manager": LayoutGrid,
  "Growth Expert": Megaphone,
  "UX Designer": Palette,
  "Risk Analyst": ShieldAlert,
};

const roleColors: Record<string, string> = {
  Investor: "text-emerald-500",
  CTO: "text-blue-500",
  "Product Manager": "text-violet-500",
  "Growth Expert": "text-orange-500",
  "UX Designer": "text-pink-500",
  "Risk Analyst": "text-red-500",
};

const voteConfig: Record<VoteDecision, { icon: typeof CheckCircle; label: string; color: string; bg: string }> = {
  build: {
    icon: CheckCircle,
    label: "Build",
    color: "text-green-600",
    bg: "bg-green-50 border-green-200",
  },
  "needs-changes": {
    icon: AlertTriangle,
    label: "Needs Changes",
    color: "text-yellow-600",
    bg: "bg-yellow-50 border-yellow-200",
  },
  "dont-build": {
    icon: XCircle,
    label: "Don't Build",
    color: "text-red-600",
    bg: "bg-red-50 border-red-200",
  },
};

export function BoardVote({ votes, overallRecommendation }: BoardVoteProps) {
  const overallConfig = voteConfig[overallRecommendation.decision];
  const OverallIcon = overallConfig.icon;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Board Vote</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Each expert casts their final decision.
        </p>
      </div>

      {/* Individual votes */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
        {votes.map((vote) => {
          const Icon = roleIcons[vote.role] || ShieldAlert;
          const config = voteConfig[vote.decision];
          const VoteIcon = config.icon;

          return (
            <div
              key={vote.role}
              className={`flex flex-col items-center gap-2 rounded-lg border p-3 ${config.bg}`}
            >
              <Icon className={`h-5 w-5 ${roleColors[vote.role]}`} />
              <span className="text-[11px] font-medium text-center leading-tight">
                {vote.role}
              </span>
              <VoteIcon className={`h-4 w-4 ${config.color}`} />
              <span className={`text-[10px] font-semibold ${config.color}`}>
                {config.label}
              </span>
            </div>
          );
        })}
      </div>

      <Separator />

      {/* Overall recommendation */}
      <Card className={`border-2 ${overallConfig.bg}`}>
        <CardContent className="p-6 text-center space-y-3">
          <OverallIcon className={`h-10 w-10 mx-auto ${overallConfig.color}`} />
          <div>
            <h3 className={`text-lg font-bold ${overallConfig.color}`}>
              {overallConfig.label}
            </h3>
            <Badge variant="outline" className="mt-1">
              {overallRecommendation.confidence}% board confidence
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            {overallRecommendation.summary}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
