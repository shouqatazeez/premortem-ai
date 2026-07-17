"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Brain,
  Search,
  Users,
  TrendingDown,
  Shield,
  CheckCircle,
} from "lucide-react";

const steps = [
  { icon: Brain, text: "Understanding your project", duration: 3000 },
  { icon: Search, text: "Detecting assumptions", duration: 3000 },
  { icon: Users, text: "Launching AI Red Team", duration: 4000 },
  { icon: TrendingDown, text: "Simulating failure scenarios", duration: 5000 },
  { icon: Shield, text: "Preparing recovery strategy", duration: 5000 },
];

export function LoadingState() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const timers: NodeJS.Timeout[] = [];
    let elapsed = 0;

    steps.forEach((step, i) => {
      if (i === 0) return;
      elapsed += steps[i - 1].duration;
      timers.push(setTimeout(() => setCurrentStep(i), elapsed));
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm">
      <Card className="w-full max-w-md mx-4">
        <CardContent className="pt-8 pb-8 px-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-destructive/10 mb-4">
              <Brain className="h-8 w-8 text-destructive animate-pulse" />
            </div>
            <h2 className="text-lg font-semibold">Analyzing your project</h2>
            <p className="text-sm text-muted-foreground mt-1">
              This usually takes 20–30 seconds
            </p>
          </div>

          <div className="space-y-3">
            {steps.map((step, i) => {
              const Icon = step.icon;
              const isActive = i === currentStep;
              const isCompleted = i < currentStep;

              return (
                <div
                  key={step.text}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 transition-all duration-500 ${
                    isActive
                      ? "bg-primary/5 border border-primary/20"
                      : isCompleted
                      ? "opacity-60"
                      : "opacity-30"
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle className="h-4 w-4 text-green-500 shrink-0" />
                  ) : (
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        isActive ? "text-primary animate-pulse" : "text-muted-foreground"
                      }`}
                    />
                  )}
                  <span
                    className={`text-sm ${
                      isActive ? "font-medium text-foreground" : "text-muted-foreground"
                    }`}
                  >
                    {step.text}
                  </span>
                  {isActive && (
                    <div className="ml-auto flex gap-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:0ms]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:150ms]" />
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:300ms]" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
