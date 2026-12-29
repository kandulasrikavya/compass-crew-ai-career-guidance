"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Flame } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DashboardLayout } from "@/components/layout";
import {
  Badge,
  Button,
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

export default function SkillGapPage() {
  const {
    recommendations,
    selectedRecommendation,
    setSelectedCareer,
    state,
    toggleImprovingSkill,
  } = useCareerApp();

  const gaps = selectedRecommendation.skillGaps;
  const chartData = gaps.slice(0, 8).map((g) => ({
    skill: g.skillName.length > 14 ? `${g.skillName.slice(0, 13)}…` : g.skillName,
    Current: g.currentScore,
    Required: g.requiredScore,
  }));

  const statusTone = (status: string) => {
    if (status === "Strong") return "success" as const;
    if (status === "Developing") return "primary" as const;
    if (status === "Needs Improvement") return "warning" as const;
    return "danger" as const;
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="Explainable AI · Gap Analysis"
          title="Skill Gap Analyzer"
          description="Compare your current skill levels against industry benchmarks for your chosen IT or ECE role."
          actions={
            <div className="flex flex-wrap items-center gap-2">
              <Select
                aria-label="Target career role"
                wrapperClassName="w-60"
                value={selectedRecommendation.career.id}
                onChange={(e) => setSelectedCareer(e.target.value)}
                options={recommendations.map((r) => ({
                  value: r.career.id,
                  label: `${r.career.title} (${r.score}%)`,
                }))}
              />
              <Link href="/learning-roadmap">
                <Button variant="primary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                  Go to Roadmap
                </Button>
              </Link>
            </div>
          }
        />

        <Card>
          <CardHeader>
            <CardTitle>Current vs Benchmark Proficiency</CardTitle>
            <CardDescription>
              Target role: <strong className="text-[var(--text-primary)]">{selectedRecommendation.career.title}</strong> ({selectedRecommendation.career.branch} Track)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 16, bottom: 8, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                  <XAxis dataKey="skill" tick={{ fill: "var(--chart-tick)", fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fill: "var(--chart-tick)", fontSize: 12 }} />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: "var(--surface-elevated)",
                      borderColor: "var(--border-subtle)",
                      borderRadius: "10px",
                      fontSize: "12px",
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: "12px" }} />
                  <Bar dataKey="Current" fill="var(--chart-blue)" radius={[5, 5, 0, 0]} />
                  <Bar dataKey="Required" fill="var(--chart-cyan)" radius={[5, 5, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          {gaps.map((gap) => {
            const isImproving = state.improvingSkillIds.includes(gap.skillId);
            return (
              <Card key={gap.skillId}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold">{gap.skillName}</h3>
                      <Badge tone={statusTone(gap.status)} size="sm">
                        {gap.status}
                      </Badge>
                      <Badge tone="neutral" size="sm">
                        {gap.priority} Priority
                      </Badge>
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">{gap.reason}</p>
                  </div>
                  <span className="shrink-0 text-sm font-bold tabular-nums text-[var(--text-primary)]">
                    {gap.currentScore}/{gap.requiredScore}
                  </span>
                </div>

                <Progress
                  value={gap.currentScore}
                  max={gap.requiredScore || 100}
                  tone={gap.gap <= 0 ? "success" : gap.priority === "Critical" ? "warning" : "primary"}
                  size="sm"
                  className="mt-3"
                />

                <p className="mt-3 rounded-[var(--radius-md)] bg-[var(--surface-subtle)] p-2.5 text-xs text-[var(--text-secondary)]">
                  <strong>Next Action:</strong> {gap.recommendedAction}
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <span className="text-[0.7rem] text-[var(--text-muted)]">
                    Gap: {gap.gap > 0 ? `${gap.gap} pts to close` : "Benchmark met!"}
                  </span>
                  <Button
                    size="sm"
                    variant={isImproving ? "subtle" : "secondary"}
                    leftIcon={
                      isImproving ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Flame className="h-3.5 w-3.5" />
                      )
                    }
                    onClick={() => toggleImprovingSkill(gap.skillId)}
                  >
                    {isImproving ? "Learning Now" : "Mark as Improving"}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
