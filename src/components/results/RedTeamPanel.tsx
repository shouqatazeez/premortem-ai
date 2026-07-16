"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { PersonaAttack } from "@/lib/types";
import { Monitor, TrendingUp, User, Flame } from "lucide-react";

interface RedTeamPanelProps {
  redTeam: {
    cto: PersonaAttack;
    investor: PersonaAttack;
    customer: PersonaAttack;
    debate: string;
  };
}

const personaConfig = {
  CTO: { icon: Monitor, color: "text-blue-500" },
  Investor: { icon: TrendingUp, color: "text-green-500" },
  Customer: { icon: User, color: "text-purple-500" },
};

const severityVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  low: "secondary",
  medium: "outline",
  high: "destructive",
  critical: "destructive",
};

function PersonaCard({ attack }: { attack: PersonaAttack }) {
  const config = personaConfig[attack.persona];
  const Icon = config.icon;

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Icon className={`h-5 w-5 ${config.color}`} />
            <CardTitle className="text-base">{attack.persona}</CardTitle>
          </div>
          <Badge variant={severityVariant[attack.severity]}>
            {attack.severity}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm font-medium italic">&ldquo;{attack.verdict}&rdquo;</p>

        <ul className="space-y-1">
          {attack.concerns.map((concern, i) => (
            <li key={i} className="text-sm text-muted-foreground flex gap-2">
              <span className="text-destructive">•</span>
              {concern}
            </li>
          ))}
        </ul>

        <div className="rounded-md bg-muted p-3">
          <p className="text-sm font-medium">{attack.question}</p>
        </div>
      </CardContent>
    </Card>
  );
}

export function RedTeamPanel({ redTeam }: RedTeamPanelProps) {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">AI Red Team</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <PersonaCard attack={redTeam.cto} />
        <PersonaCard attack={redTeam.investor} />
        <PersonaCard attack={redTeam.customer} />
      </div>

      <Separator />

      <div className="rounded-lg border p-4">
        <h3 className="text-sm font-semibold mb-2 flex items-center gap-2">
          <Flame className="h-4 w-4 text-orange-500" />
          Red Team Debate
        </h3>
        <p className="text-sm text-muted-foreground">{redTeam.debate}</p>
      </div>
    </div>
  );
}
