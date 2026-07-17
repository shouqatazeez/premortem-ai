"use client";

import { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import type { ProjectInput } from "@/lib/types";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LoadingState } from "@/components/shared/LoadingState";
import {
  Skull,
  Info,
  Lightbulb,
  Rocket,
  Code,
  Smartphone,
  Brain,
  GraduationCap,
  GitBranch,
  Layers,
} from "lucide-react";

const teamSizeOptions = [
  { value: "solo", label: "Solo" },
  { value: "2-5", label: "2–5 people" },
  { value: "5-10", label: "5–10 people" },
  { value: "10+", label: "10+ people" },
];

const timelineOptions = [
  { value: "1-week", label: "1 week" },
  { value: "1-month", label: "1 month" },
  { value: "3-months", label: "3 months" },
  { value: "6-months", label: "6 months" },
  { value: "1-year", label: "1 year" },
];

const budgetOptions = [
  { value: "zero", label: "₹0 (No budget)" },
  { value: "under-50k", label: "Under ₹50K" },
  { value: "under-5L", label: "Under ₹5L" },
  { value: "above-5L", label: "Above ₹5L" },
];

const projectTypes = [
  { label: "Startups", icon: Rocket },
  { label: "Hackathons", icon: Lightbulb },
  { label: "SaaS", icon: Layers },
  { label: "Mobile Apps", icon: Smartphone },
  { label: "AI Products", icon: Brain },
  { label: "College Projects", icon: GraduationCap },
  { label: "Open Source", icon: GitBranch },
];

function AutoTextarea({
  id,
  placeholder,
  value,
  onChange,
  required,
  minLength,
}: {
  id: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
  required?: boolean;
  minLength?: number;
}) {
  const ref = useRef<HTMLTextAreaElement>(null);

  const handleInput = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      onChange(e.target.value);
      const el = e.target;
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    },
    [onChange]
  );

  return (
    <textarea
      ref={ref}
      id={id}
      placeholder={placeholder}
      value={value}
      onChange={handleInput}
      required={required}
      minLength={minLength}
      rows={2}
      className="flex w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm transition-all placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 resize-none overflow-hidden"
    />
  );
}

export default function AnalyzePage() {
  const router = useRouter();
  const { setProjectInput, setAnalysis, setIsAnalyzing, setError } =
    useAppStore();

  const [form, setForm] = useState<ProjectInput>({
    projectName: "",
    description: "",
    teamSize: "solo",
    timeline: "1-month",
    budget: "zero",
    techStack: "",
    dependencies: "",
    successCriteria: "",
    assumptions: "",
  });

  const [showLoading, setShowLoading] = useState(false);

  function updateField<K extends keyof ProjectInput>(
    key: K,
    value: ProjectInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setShowLoading(true);
    setIsAnalyzing(true);
    setError(null);
    setProjectInput(form);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Analysis failed");
      }

      const analysis = await res.json();
      setAnalysis(analysis);
      setIsAnalyzing(false);
      router.push("/results");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Something went wrong";
      setError(message);
      setIsAnalyzing(false);
      setShowLoading(false);
    }
  }

  if (showLoading) {
    return <LoadingState />;
  }

  return (
    <div className="min-h-screen bg-background py-6 px-4">
      <div className="mx-auto max-w-xl space-y-5">
        {/* Progress */}
        <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px] font-bold">
              1
            </span>
            Details
          </span>
          <Separator className="w-6" />
          <span className="flex items-center gap-1.5 opacity-40">
            <span className="flex h-5 w-5 items-center justify-center rounded-full border text-[10px]">
              2
            </span>
            Analysis
          </span>
          <Separator className="w-6" />
          <span className="flex items-center gap-1.5 opacity-40">
            <span className="flex h-5 w-5 items-center justify-center rounded-full border text-[10px]">
              3
            </span>
            Recovery
          </span>
        </div>

        {/* Header */}
        <div className="text-center space-y-1">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
            Brief your AI co-founder
          </h1>
          <p className="text-muted-foreground text-sm">
            Tell me about your project like you&apos;re explaining it to a sharp advisor.
          </p>
        </div>

        {/* Info tip */}
        <div className="flex items-start gap-2.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2">
          <Info className="h-3.5 w-3.5 text-blue-600 shrink-0 mt-0.5" />
          <p className="text-xs text-blue-700 leading-relaxed">
            More context = sharper analysis. Include specifics about constraints, unknowns, and what keeps you up at night.
          </p>
        </div>

        {/* Project types */}
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          {projectTypes.map((type) => {
            const Icon = type.icon;
            return (
              <Badge key={type.label} variant="secondary" className="gap-1 py-0.5 px-2 text-[11px]">
                <Icon className="h-3 w-3" />
                {type.label}
              </Badge>
            );
          })}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: The Pitch */}
          <div className="space-y-3">
            <div>
              <h2 className="text-sm font-semibold flex items-center gap-1.5">
                <Code className="h-3.5 w-3.5 text-primary" />
                The Pitch
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                What are you building and why should it exist?
              </p>
            </div>

            <div className="space-y-1">
              <Label htmlFor="projectName" className="text-xs">
                Project name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="projectName"
                placeholder="Fintrack — Personal finance tracker for Gen Z"
                value={form.projectName}
                onChange={(e) => updateField("projectName", e.target.value)}
                required
                className="h-9 text-sm transition-all focus:shadow-sm"
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="description" className="text-xs">
                Describe it like I&apos;m an investor at a coffee chat <span className="text-destructive">*</span>
              </Label>
              <AutoTextarea
                id="description"
                placeholder="A mobile app that connects to bank accounts via Plaid, categorizes spending with AI, and sends weekly reports. For college students who want better money habits without spreadsheets."
                value={form.description}
                onChange={(val) => updateField("description", val)}
                required
                minLength={10}
              />
            </div>

            <div className="space-y-1">
              <Label htmlFor="techStack" className="text-xs">
                Tech stack
                <Badge variant="outline" className="ml-1.5 text-[9px] px-1.5 py-0">
                  optional
                </Badge>
              </Label>
              <Input
                id="techStack"
                placeholder="React Native, Node.js, PostgreSQL, Plaid API"
                value={form.techStack}
                onChange={(e) => updateField("techStack", e.target.value)}
                className="h-9 text-sm transition-all focus:shadow-sm"
              />
            </div>
          </div>

          <Separator />

          {/* Section 2: Constraints */}
          <div className="space-y-3">
            <div>
              <h2 className="text-sm font-semibold flex items-center gap-1.5">
                <Lightbulb className="h-3.5 w-3.5 text-primary" />
                Reality Check
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                What are you working with? Time, money, people.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1">
                <Label className="text-xs">Team <span className="text-destructive">*</span></Label>
                <Select
                  value={form.teamSize}
                  onValueChange={(val) =>
                    updateField("teamSize", val as ProjectInput["teamSize"])
                  }
                >
                  <SelectTrigger className="w-full h-9 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {teamSizeOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label className="text-xs">Timeline <span className="text-destructive">*</span></Label>
                <Select
                  value={form.timeline}
                  onValueChange={(val) =>
                    updateField("timeline", val as ProjectInput["timeline"])
                  }
                >
                  <SelectTrigger className="w-full h-9 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {timelineOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1">
                <Label className="text-xs">Budget <span className="text-destructive">*</span></Label>
                <Select
                  value={form.budget}
                  onValueChange={(val) =>
                    updateField("budget", val as ProjectInput["budget"])
                  }
                >
                  <SelectTrigger className="w-full h-9 text-sm">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {budgetOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1">
              <Label htmlFor="dependencies" className="text-xs">
                Who or what do you depend on? <span className="text-destructive">*</span>
              </Label>
              <AutoTextarea
                id="dependencies"
                placeholder="Plaid API for bank data, OpenAI for categorization, App Store approval, one freelance designer"
                value={form.dependencies}
                onChange={(val) => updateField("dependencies", val)}
                required
              />
              <p className="text-[11px] text-muted-foreground">
                External APIs, vendors, approvals, key hires — anything outside your control.
              </p>
            </div>
          </div>

          <Separator />

          {/* Section 3: Success & Assumptions */}
          <div className="space-y-3">
            <div>
              <h2 className="text-sm font-semibold flex items-center gap-1.5">
                <Brain className="h-3.5 w-3.5 text-primary" />
                Beliefs & Goals
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                What does winning look like — and what are you betting on?
              </p>
            </div>

            <div className="space-y-1">
              <Label htmlFor="successCriteria" className="text-xs">
                How will you know this worked? <span className="text-destructive">*</span>
              </Label>
              <AutoTextarea
                id="successCriteria"
                placeholder="500 users in 3 months, 4.5+ rating, $2K MRR by month 6, one newsletter feature"
                value={form.successCriteria}
                onChange={(val) => updateField("successCriteria", val)}
                required
              />
              <p className="text-[11px] text-muted-foreground">
                Specific numbers and timelines help the AI challenge your targets.
              </p>
            </div>

            <div className="space-y-1">
              <Label htmlFor="assumptions" className="text-xs">
                What are you assuming is true but haven&apos;t proven? <span className="text-destructive">*</span>
              </Label>
              <AutoTextarea
                id="assumptions"
                placeholder="Students will link bank accounts to a new app. Plaid free tier is enough. Users prefer AI categorization over manual. We can acquire via TikTok."
                value={form.assumptions}
                onChange={(val) => updateField("assumptions", val)}
                required
              />
              <p className="text-[11px] text-muted-foreground">
                These are what the AI Red Team will attack hardest. Be honest.
              </p>
            </div>
          </div>

          {/* CTA */}
          <Card className="border-destructive/20 bg-destructive/5">
            <CardContent className="py-5 text-center space-y-3">
              <Button
                type="submit"
                variant="destructive"
                className="h-11 px-6 text-sm font-semibold"
              >
                <Skull className="mr-2 h-4 w-4" />
                Run PreMortem — Try to Kill My Project
              </Button>
              <p className="text-[11px] text-muted-foreground">
                Takes ~20–30s. Three AI experts will tear this apart, then rebuild it stronger.
              </p>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}
