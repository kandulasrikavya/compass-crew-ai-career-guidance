"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Gamepad2,
  Lightbulb,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Progress,
  SectionHeading,
} from "@/components/ui";
import { CAREER_SIMULATIONS, type CareerSimulation } from "@/data/presentation-features";
import { useCareerApp } from "@/context/career-context";

export default function CareerSimulationPage() {
  const { setSelectedCareer } = useCareerApp();
  const [activeSim, setActiveSim] = useState<CareerSimulation | null>(null);
  const [taskIdx, setTaskIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [results, setResults] = useState<Array<{ optimal: boolean; trait: string }>>([]);

  const startSimulation = (sim: CareerSimulation) => {
    setActiveSim(sim);
    setTaskIdx(0);
    setSelectedOptionId(null);
    setResults([]);
  };

  const currentTask = activeSim ? activeSim.tasks[taskIdx] : null;
  const chosenOption = currentTask?.options.find((o) => o.id === selectedOptionId) ?? null;
  const isFinished = activeSim !== null && results.length === activeSim.tasks.length && selectedOptionId === null;

  const handleSelectOption = (optionId: string) => {
    if (selectedOptionId || !currentTask) return;
    setSelectedOptionId(optionId);
  };

  const handleNext = () => {
    if (!activeSim || !chosenOption) return;
    const updated = [
      ...results,
      { optimal: chosenOption.isOptimal, trait: chosenOption.strengthTrait },
    ];
    setResults(updated);
    setSelectedOptionId(null);
    if (taskIdx + 1 < activeSim.tasks.length) {
      setTaskIdx((i) => i + 1);
    }
  };

  const scorePercent =
    activeSim && results.length > 0
      ? Math.round((results.filter((r) => r.optimal).length / activeSim.tasks.length) * 100)
      : 0;

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="Feature 1 of 6 · Try a job before you choose it"
          title="Career Simulation"
          description="Pick an IT or ECE career, solve short real-world engineering challenges, and discover where your strengths shine."
          actions={
            activeSim && (
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                onClick={() => {
                  setActiveSim(null);
                  setResults([]);
                  setSelectedOptionId(null);
                }}
              >
                All Simulations
              </Button>
            )
          }
        />

        {/* Step Indicator */}
        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { num: "01", title: "Pick a role", desc: "Choose VLSI, Cloud, AI/ML or Embedded" },
            { num: "02", title: "Try a task", desc: "Solve a short real-world problem" },
            { num: "03", title: "Get insight", desc: "See your strengths and fit score" },
          ].map((step) => (
            <Card key={step.num} padded={false} className="p-4">
              <p className="text-xs font-bold text-[var(--accent-cyan)]">{step.num}</p>
              <p className="mt-1 text-sm font-semibold">{step.title}</p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">{step.desc}</p>
            </Card>
          ))}
        </div>

        {/* Role Selection Grid */}
        {!activeSim && (
          <div className="grid gap-4 md:grid-cols-2">
            {CAREER_SIMULATIONS.map((sim) => (
              <Card key={sim.id} variant="interactive" className="flex flex-col">
                <CardHeader>
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone={sim.branch === "IT" ? "primary" : "cyan"} size="sm">
                      {sim.branch} Track
                    </Badge>
                    <span className="text-xs text-[var(--text-muted)]">
                      {sim.tasks.length} tasks · {sim.durationLabel}
                    </span>
                  </div>
                  <CardTitle className="mt-2 flex items-center gap-2 text-xl">
                    <Gamepad2 className="h-5 w-5 text-[var(--text-brand)]" />
                    {sim.roleTitle}
                  </CardTitle>
                  <CardDescription>{sim.tagline}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-1.5">
                  {sim.skillsTested.map((skill) => (
                    <Badge key={skill} tone="neutral" size="sm">
                      {skill}
                    </Badge>
                  ))}
                </CardContent>
                <CardFooter className="mt-auto">
                  <Button
                    variant="primary"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                    onClick={() => startSimulation(sim)}
                  >
                    Start Simulation
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        {/* Active Task View */}
        {activeSim && !isFinished && currentTask && (
          <Card variant="elevated" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Badge tone={activeSim.branch === "IT" ? "primary" : "cyan"} size="sm">
                  {activeSim.roleTitle}
                </Badge>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Task {taskIdx + 1} of {activeSim.tasks.length}
                </p>
              </div>
              <Progress
                value={((taskIdx + (selectedOptionId ? 1 : 0)) / activeSim.tasks.length) * 100}
                className="w-40"
                size="sm"
              />
            </div>

            <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                Real-World Context
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">{currentTask.context}</p>
            </div>

            <h2 className="text-lg font-semibold leading-snug">{currentTask.prompt}</h2>

            <div className="space-y-2.5">
              {currentTask.options.map((option) => {
                const isChosen = selectedOptionId === option.id;
                const revealed = selectedOptionId !== null;
                let style =
                  "border-[var(--border-subtle)] bg-[var(--surface-default)] hover:border-[var(--border-brand)] hover:bg-[var(--accent-primary-soft)]/40";
                if (revealed && option.isOptimal) {
                  style =
                    "border-[var(--status-success-border)] bg-[var(--status-success-bg)] text-[var(--status-success)]";
                } else if (revealed && isChosen && !option.isOptimal) {
                  style =
                    "border-[var(--status-danger-border)] bg-[var(--status-danger-bg)] text-[var(--status-danger)]";
                }

                return (
                  <button
                    key={option.id}
                    type="button"
                    disabled={revealed}
                    onClick={() => handleSelectOption(option.id)}
                    className={`flex w-full items-start gap-3 rounded-[var(--radius-lg)] border p-4 text-left text-sm font-medium transition-colors ${style}`}
                  >
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-current text-xs font-bold uppercase">
                      {option.id}
                    </span>
                    <span className="flex-1">{option.label}</span>
                    {revealed && option.isOptimal && (
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                    )}
                    {revealed && isChosen && !option.isOptimal && (
                      <XCircle className="h-5 w-5 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {chosenOption && (
              <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4">
                <div className="flex items-start gap-2.5">
                  <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" />
                  <div>
                    <p className="text-sm font-semibold">
                      {chosenOption.isOptimal ? "Great engineering instinct!" : "Learning moment"}
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-secondary)]">
                      {chosenOption.feedback}
                    </p>
                    <p className="mt-2 text-xs text-[var(--text-muted)]">
                      Trait evaluated: <strong>{chosenOption.strengthTrait}</strong>
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <Button
                    variant="primary"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                    onClick={handleNext}
                  >
                    {taskIdx + 1 < activeSim.tasks.length ? "Next Task" : "See My Insight"}
                  </Button>
                </div>
              </div>
            )}
          </Card>
        )}

        {/* Insight Summary */}
        {activeSim && isFinished && (
          <Card variant="elevated" className="space-y-5 text-center sm:text-left">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <Badge tone="success" size="sm" icon={<Sparkles className="h-3.5 w-3.5" />}>
                  Simulation Complete
                </Badge>
                <h2 className="mt-2 text-2xl font-bold">{activeSim.roleTitle}</h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  {scorePercent >= 100
                    ? "Strong natural aptitude! This role aligns closely with your problem-solving mindset."
                    : scorePercent >= 50
                      ? "Promising fit! You already grasp key instincts — targeted practice will sharpen the rest."
                      : "Great exploration! Trying tasks early helps you decide which track feels most exciting."}
                </p>
              </div>
              <div className="shrink-0 rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-6 py-4 text-center">
                <p className="text-3xl font-bold tabular-nums text-[var(--text-brand)]">
                  {scorePercent}%
                </p>
                <p className="text-xs text-[var(--text-muted)]">Simulation Fit</p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {results.map((r, i) => (
                <div
                  key={`${r.trait}-${i}`}
                  className="flex items-center justify-between rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3 text-sm"
                >
                  <span>{r.trait}</span>
                  <Badge tone={r.optimal ? "success" : "warning"} size="sm">
                    {r.optimal ? "Strong" : "Practice"}
                  </Badge>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/learning-roadmap"
                onClick={() => setSelectedCareer(activeSim.careerId)}
              >
                <Button variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Explore This Roadmap
                </Button>
              </Link>
              <Link href="/mock-interview">
                <Button variant="secondary">Practice Voice Interview</Button>
              </Link>
              <Button variant="ghost" onClick={() => startSimulation(activeSim)}>
                Retry Simulation
              </Button>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
