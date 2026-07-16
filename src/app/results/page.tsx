"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { RiskScore } from "@/components/results/RiskScore";
import { RedTeamPanel } from "@/components/results/RedTeamPanel";
import { FailureChain } from "@/components/results/FailureChain";
import { ProjectDNA } from "@/components/results/ProjectDNA";
import { KillShot } from "@/components/results/KillShot";
import { Assumptions } from "@/components/results/Assumptions";
import { RecoveryPlan } from "@/components/results/RecoveryPlan";
import { BeforeAfter } from "@/components/results/BeforeAfter";

const navItems = [
  { id: "analysis", label: "Analysis" },
  { id: "recovery", label: "Recovery" },
  { id: "transformation", label: "Transformation" },
];

export default function ResultsPage() {
  const router = useRouter();
  const { analysis } = useAppStore();
  const [activeSection, setActiveSection] = useState("analysis");
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (!analysis) {
      router.push("/analyze");
    }
  }, [analysis, router]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { threshold: 0.3 }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [analysis]);

  function scrollTo(id: string) {
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth" });
  }

  if (!analysis) return null;

  return (
    <div className="min-h-screen bg-background">
      <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="mx-auto max-w-4xl flex items-center gap-1 px-4 py-3">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeSection === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>

      <main className="mx-auto max-w-4xl px-4 py-8 space-y-16">
        <section
          id="analysis"
          ref={(el) => { sectionRefs.current["analysis"] = el; }}
          className="space-y-12"
        >
          <RiskScore
            score={analysis.riskScore}
            level={analysis.riskLevel}
            successProbability={analysis.successProbability}
          />
          <RedTeamPanel redTeam={analysis.redTeam} />
          <FailureChain chain={analysis.failureChain} />
          <ProjectDNA dna={analysis.projectDNA} />
          <KillShot killShot={analysis.killShot} />
          <Assumptions assumptions={analysis.assumptions} />
        </section>

        <section
          id="recovery"
          ref={(el) => { sectionRefs.current["recovery"] = el; }}
          className="space-y-8"
        >
          <RecoveryPlan recovery={analysis.recovery} />
        </section>

        <section
          id="transformation"
          ref={(el) => { sectionRefs.current["transformation"] = el; }}
          className="space-y-8"
        >
          <BeforeAfter
            riskScore={analysis.riskScore}
            improvedRiskScore={analysis.improvedRiskScore}
            successProbability={analysis.successProbability}
            improvedSuccessProbability={analysis.improvedSuccessProbability}
            projectDNA={analysis.projectDNA}
            improvedProjectDNA={analysis.improvedProjectDNA}
            keyChanges={analysis.keyChanges}
            transformationSummary={analysis.transformationSummary}
          />
        </section>
      </main>
    </div>
  );
}
