"use client";

import { BookOpen, CheckCircle2, Circle, Clock } from "lucide-react";
import { DashboardLayout } from "@/components/layout";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Progress,
  SectionHeading,
  Select,
} from "@/components/ui";
import { useCareerApp } from "@/context/career-context";

export default function LearningRoadmapPage() {
  const {
    recommendations,
    selectedRecommendation,
    setSelectedCareer,
    roadmap,
    roadmapCompletion,
    state,
    toggleMilestoneComplete,
  } = useCareerApp();

  const totalWeeks = roadmap.reduce((acc, m) => acc + m.estimatedWeeks, 0);
  const doneCount = roadmap.filter((m) =>
    state.completedMilestoneIds.includes(m.id),
  ).length;

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="Step 04 · Actionable Roadmap"
          title="Personalized Learning Roadmap"
          description="Follow 5 structured stages tailored to your current skills and target career. Check off milestones as you progress — saved locally in your browser."
          actions={
            <Select
              aria-label="Select target role"
              wrapperClassName="w-64"
              value={selectedRecommendation.career.id}
              onChange={(e) => setSelectedCareer(e.target.value)}
              options={recommendations.map((r) => ({
                value: r.career.id,
                label: `${r.career.title} (${r.score}%)`,
              }))}
            />
          }
        />

        <Card>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold">
                {selectedRecommendation.career.title} Roadmap Progress
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                {doneCount} of {roadmap.length} milestones completed · Estimated {totalWeeks} weeks total
              </p>
            </div>
            <Badge tone={roadmapCompletion === 100 ? "success" : "primary"} size="md">
              {roadmapCompletion}% Complete
            </Badge>
          </div>
          <Progress value={roadmapCompletion} tone="primary" size="md" className="mt-4" />
        </Card>

        <div className="space-y-4">
          {roadmap.map((milestone, idx) => {
            const done = state.completedMilestoneIds.includes(milestone.id);
            return (
              <Card
                key={milestone.id}
                className={done ? "border-[var(--status-success-border)] bg-[var(--status-success-bg)]/30" : ""}
              >
                <CardHeader>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => toggleMilestoneComplete(milestone.id)}
                        aria-label={done ? "Mark milestone incomplete" : "Mark milestone complete"}
                        className="mt-0.5 shrink-0 text-[var(--text-brand)] transition-transform hover:scale-110"
                      >
                        {done ? (
                          <CheckCircle2 className="h-6 w-6 text-[var(--status-success)]" />
                        ) : (
                          <Circle className="h-6 w-6 text-[var(--text-muted)]" />
                        )}
                      </button>
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge tone="cyan" size="sm">
                            Stage {idx + 1} · {milestone.stage}
                          </Badge>
                          <span className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                            {milestone.estimatedWeeks} weeks
                          </span>
                        </div>
                        <CardTitle className={`mt-1.5 text-lg ${done ? "line-through opacity-75" : ""}`}>
                          {milestone.title}
                        </CardTitle>
                        <CardDescription className="mt-1">{milestone.description}</CardDescription>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="grid gap-4 border-t border-[var(--border-subtle)] pt-4 md:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                      Key Objectives
                    </h4>
                    <ul className="mt-2 space-y-1.5 text-xs text-[var(--text-secondary)]">
                      {milestone.objectives.map((obj) => (
                        <li key={obj} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs text-[var(--text-secondary)]">
                      <strong className="text-[var(--text-primary)]">Hands-on Assignment:</strong>{" "}
                      {milestone.assignment}
                    </p>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                      <BookOpen className="h-3.5 w-3.5" />
                      Recommended Resources
                    </h4>
                    <ul className="mt-2 space-y-2">
                      {milestone.resources.map((res) => (
                        <li
                          key={res.title}
                          className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-default)] p-2.5 text-xs"
                        >
                          <p className="font-semibold text-[var(--text-primary)]">{res.title}</p>
                          <p className="mt-0.5 text-[var(--text-muted)]">
                            {res.provider} · {res.type} · {res.duration}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
