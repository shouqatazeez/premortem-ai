import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Skull,
  Shield,
  ArrowRight,
  Users,
  TrendingDown,
  Zap,
  Target,
  RefreshCw,
  BarChart3,
} from "lucide-react";

const steps = [
  {
    icon: Target,
    title: "Describe your project",
    description: "Tell us what you're building, your team, timeline, and assumptions.",
  },
  {
    icon: Skull,
    title: "AI Red Team attacks it",
    description: "Three expert personas find every weakness, blind spot, and failure path.",
  },
  {
    icon: RefreshCw,
    title: "AI Recovery Mode fixes it",
    description: "The AI redesigns your project to eliminate the risks it just found.",
  },
  {
    icon: BarChart3,
    title: "See Before vs After",
    description: "Visual proof your project is stronger — risk score drops, success rises.",
  },
];

const examples = [
  {
    title: "Food Delivery App",
    description: "Solo dev, 3 months, ₹0 budget",
    href: "/analyze",
  },
  {
    title: "SaaS Startup",
    description: "Team of 5, 6 months, seed funded",
    href: "/analyze",
  },
  {
    title: "Hackathon Project",
    description: "Solo, 4 days, competing for top 3",
    href: "/analyze",
  },
];

const stats = [
  { value: "70%", label: "of projects fail" },
  { value: "3", label: "AI expert personas" },
  { value: "30s", label: "to get your analysis" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-4 py-24 sm:py-32 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm text-muted-foreground mb-8">
            <Skull className="h-4 w-4 text-destructive" />
            AI-powered adversarial project analysis
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-tight">
            Your AI Co-Founder that tries to{" "}
            <span className="text-destructive">kill your project</span>
            <br />
            — so reality doesn&apos;t.
          </h1>

          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Describe your project. Let three AI experts attack it from every angle.
            Then watch AI fix it and show you the stronger version.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/analyze">
              <Button variant="destructive" size="lg" className="h-12 px-8 text-base">
                Run a PreMortem
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 flex items-center justify-center gap-8 sm:gap-16">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl sm:text-3xl font-bold">{stat.value}</p>
                <p className="text-xs sm:text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator />

      {/* How it works */}
      <section className="mx-auto max-w-4xl px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold">How it works</h2>
          <p className="mt-2 text-muted-foreground">
            From project description to actionable improvement in four steps.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="text-center space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide">
                  Step {i + 1}
                </p>
                <h3 className="text-sm font-semibold">{step.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      <Separator />

      {/* What you get */}
      <section className="mx-auto max-w-4xl px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold">What you get</h2>
          <p className="mt-2 text-muted-foreground">
            Not just analysis — a complete project redesign.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardContent className="pt-6 text-center space-y-3">
              <Users className="h-8 w-8 mx-auto text-blue-500" />
              <h3 className="font-semibold">AI Red Team</h3>
              <p className="text-sm text-muted-foreground">
                CTO, Investor, and Customer personas debate your project&apos;s weaknesses.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-center space-y-3">
              <TrendingDown className="h-8 w-8 mx-auto text-red-500" />
              <h3 className="font-semibold">Failure Chain</h3>
              <p className="text-sm text-muted-foreground">
                See exactly how one failure cascades into project death, step by step.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-center space-y-3">
              <Shield className="h-8 w-8 mx-auto text-green-500" />
              <h3 className="font-semibold">Recovery Mode</h3>
              <p className="text-sm text-muted-foreground">
                AI doesn&apos;t just criticize — it redesigns your project to survive.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Try an example */}
      <section className="mx-auto max-w-4xl px-4 py-20">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Try an example</h2>
          <p className="mt-2 text-muted-foreground">
            See how PreMortem AI analyzes different types of projects.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {examples.map((example) => (
            <Link key={example.title} href={example.href}>
              <Card className="hover:border-primary/50 transition-colors cursor-pointer h-full">
                <CardContent className="pt-6 text-center space-y-2">
                  <h3 className="font-semibold">{example.title}</h3>
                  <p className="text-sm text-muted-foreground">{example.description}</p>
                  <Zap className="h-4 w-4 mx-auto text-primary" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <Separator />

      {/* Final CTA */}
      <section className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold">
          Know how you&apos;ll fail — so you don&apos;t.
        </h2>
        <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
          Every project plan should end with a pre-mortem.
          Find your blind spots before reality does.
        </p>
        <div className="mt-8">
          <Link href="/analyze">
            <Button variant="destructive" size="lg" className="h-12 px-8 text-base">
              Run a PreMortem
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="mx-auto max-w-4xl px-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            PreMortem AI — Built for OpenAI × NamasteDev Codex Hackathon 2026
          </p>
          <div className="flex items-center gap-1">
            <Skull className="h-4 w-4 text-destructive" />
            <span className="text-sm font-semibold">PreMortem</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
