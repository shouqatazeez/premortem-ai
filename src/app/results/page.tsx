"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { ExecutiveBoard } from "@/components/results/ExecutiveBoard";
import { DebateThread } from "@/components/results/DebateThread";
import { BoardVote } from "@/components/results/BoardVote";
import { KillShot } from "@/components/results/KillShot";
import { RecoveryPlan } from "@/components/results/RecoveryPlan";
import { BeforeAfter } from "@/components/results/BeforeAfter";

const navItems = [
  { id: "board", label: "Board" },
  { id: "debate", label: "Debate" },
  { id: "vote", label: "Vote" },
  { id: "killshot", label: "Kill Shot" },
  { id: "recovery", label: "Recovery" },
  { id: "transformation", label: "Before/After" },
];

export default function ResultsPage() {
  const router = useRouter();
  const { analysis } = useAppStore();
  const [activeSection, setActiveSection] = useState("board");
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
      { threshold: 0.2 }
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
        <div className="mx-auto max-w-4xl flex items-center gap-1 px-4 py-2 overflow-x-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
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
          id="board"
          ref={(el) => { sectionRefs.current["board"] = el; }}
        >
          <ExecutiveBoard boardMembers={analysis.boardMembers} />
        </section>

        <section
          id="debate"
          ref={(el) => { sectionRefs.current["debate"] = el; }}
        >
          <DebateThread debate={analysis.debate} />
        </section>

        <section
          id="vote"
          ref={(el) => { sectionRefs.current["vote"] = el; }}
        >
          <BoardVote
            votes={analysis.votes}
            overallRecommendation={analysis.overallRecommendation}
          />
        </section>

        <section
          id="killshot"
          ref={(el) => { sectionRefs.current["killshot"] = el; }}
        >
          <KillShot killShot={analysis.killShot} />
        </section>

        <section
          id="recovery"
          ref={(el) => { sectionRefs.current["recovery"] = el; }}
        >
          <RecoveryPlan recovery={analysis.recovery} />
        </section>

        <section
          id="transformation"
          ref={(el) => { sectionRefs.current["transformation"] = el; }}
        >
          <BeforeAfter
            beforeAfter={analysis.beforeAfter}
            transformationSummary={analysis.transformationSummary}
          />
        </section>
      </main>
    </div>
  );
}
