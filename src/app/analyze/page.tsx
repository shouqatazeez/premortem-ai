"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import type { ProjectInput } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skull } from "lucide-react";

const teamSizeOptions = [
  { value: "solo", label: "Solo" },
  { value: "2-5", label: "2-5 people" },
  { value: "5-10", label: "5-10 people" },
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

  const [submitting, setSubmitting] = useState(false);

  function updateField<K extends keyof ProjectInput>(
    key: K,
    value: ProjectInput[K]
  ) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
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
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <div className="mx-auto max-w-2xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Tell us about your project</CardTitle>
            <p className="text-muted-foreground text-sm">
              The more detail you provide, the sharper the analysis.
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="projectName">Project Name *</Label>
                <Input
                  id="projectName"
                  placeholder="e.g. PreMortem AI"
                  value={form.projectName}
                  onChange={(e) => updateField("projectName", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">What are you building? *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe your project in detail — what it does, who it's for, and why it matters."
                  rows={4}
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  required
                  minLength={10}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Team Size *</Label>
                  <Select
                    value={form.teamSize}
                    onValueChange={(val) =>
                      updateField("teamSize", val as ProjectInput["teamSize"])
                    }
                  >
                    <SelectTrigger className="w-full">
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

                <div className="space-y-2">
                  <Label>Timeline *</Label>
                  <Select
                    value={form.timeline}
                    onValueChange={(val) =>
                      updateField("timeline", val as ProjectInput["timeline"])
                    }
                  >
                    <SelectTrigger className="w-full">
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
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Budget *</Label>
                  <Select
                    value={form.budget}
                    onValueChange={(val) =>
                      updateField("budget", val as ProjectInput["budget"])
                    }
                  >
                    <SelectTrigger className="w-full">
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

                <div className="space-y-2">
                  <Label htmlFor="techStack">Tech Stack</Label>
                  <Input
                    id="techStack"
                    placeholder="e.g. Next.js, Python, AWS"
                    value={form.techStack}
                    onChange={(e) => updateField("techStack", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dependencies">Key Dependencies *</Label>
                <Textarea
                  id="dependencies"
                  placeholder="APIs, vendors, approvals, people, or services you depend on."
                  rows={2}
                  value={form.dependencies}
                  onChange={(e) => updateField("dependencies", e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="successCriteria">
                  What does success look like? *
                </Label>
                <Textarea
                  id="successCriteria"
                  placeholder="Define what a successful outcome looks like for this project."
                  rows={2}
                  value={form.successCriteria}
                  onChange={(e) =>
                    updateField("successCriteria", e.target.value)
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="assumptions">Key Assumptions *</Label>
                <Textarea
                  id="assumptions"
                  placeholder="What are you assuming to be true? (e.g. 'Users will pay for this', 'API will stay free')"
                  rows={2}
                  value={form.assumptions}
                  onChange={(e) => updateField("assumptions", e.target.value)}
                  required
                />
              </div>

              <Button
                type="submit"
                disabled={submitting}
                className="w-full h-12 text-base font-semibold"
                variant="destructive"
              >
                {submitting ? (
                  "AI Red Team is attacking your project..."
                ) : (
                  <>
                    <Skull className="mr-2 h-5 w-5" />
                    Run PreMortem — Try to Kill My Project
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
