"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  FileText,
  FileUp,
  Gamepad2,
  MessagesSquare,
  Mic,
  Route,
  Sparkles,
  Target,
  TrendingUp,
  UserRound,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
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
} from "@/components/ui";
import { useCareerApp } from "@/context/career-context";

const FEATURE_SHORTCUTS = [
  {
    href: "/career-simulation",
    title: "Career Simulation",
    subtitle: "Try a job before you choose it",
    icon: Gamepad2,
    tone: "cyan" as const,
  },
  {
    href: "/mock-interview",
    title: "Voice Mock Interview",
    subtitle: "Live voice demo · score & tip",
    icon: Mic,
    tone: "violet" as const,
    live: true,
  },
  {
    href: "/resume-upload",
    title: "Resume Analyzer",
    subtitle: "Upload resume → extract skills",
    icon: FileUp,
    tone: "success" as const,
  },
  {
    href: "/internships",
    title: "Internship Alerts",
    subtitle: "Openings matched to your profile",
    icon: Briefcase,
    tone: "warning" as const,
  },
  {
    href: "/skill-badges",
    title: "Skill Badges",
    subtitle: "Test & prove your skills",
    icon: Award,
    tone: "primary" as const,
  },
  {
    href: "/mentor-board",
    title: "Ask a Mentor",
    subtitle: "Learn from seniors & alumni",
    icon: MessagesSquare,
    tone: "cyan" as const,
  },
];

export default function DashboardPage() {
  const {
    profile,
    recommendations,
    selectedRecommendation,
    roadmap,
    state,
    profileCompletion,
    roadmapCompletion,
    readinessScore,
  } = useCareerApp();

  const topMatches = recommendations.slice(0, 5);
  const completedCount = roadmap.filter((m) =>
    state.completedMilestoneIds.includes(m.id),
  ).length;
  const criticalGaps = selectedRecommendation.skillGaps.filter(
    (g) => g.priority === "Critical" || g.priority === "High",
  );

  const chartData = topMatches.map((rec) => ({
    name:
      rec.career.title.length > 18
        ? `${rec.career.title.slice(0, 17)}…`
        : rec.career.title,
    score: rec.score,
    branch: rec.career.branch,
  }));

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow={`Team Compass Crew · ${profile.branch} Semester ${profile.semester}`}
          title={`Welcome back, ${profile.fullName.split(" ")[0]}`}
          description={
            profile.isDemoProfile
              ? "Exploring demo profile right now. Customize your own skills & grades in My Profile anytime."
              : "Your personalized AI career readiness overview, recalculated live in your browser."
          }
          actions={
            <>
              <Link href="/mock-interview">
                <Button variant="primary" leftIcon={<Mic className="h-4 w-4" />}>
                  Try Voice Interview
                </Button>
              </Link>
              <Link href="/onboarding">
                <Button variant="secondary" leftIcon={<UserRound className="h-4 w-4" />}>
                  Edit Profile
                </Button>
              </Link>
            </>
          }
        />

        {/* KPI Cards */}
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Card>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--text-muted)]">
                Placement Readiness
              </span>
              <TrendingUp className="h-4 w-4 text-[var(--accent-primary)]" aria-hidden="true" />
            </div>
            <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">
              {readinessScore}%
            </p>
            <Progress value={readinessScore} tone="primary" size="sm" className="mt-3" />
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--text-muted)]">
                Top Career Match
              </span>
              <Sparkles className="h-4 w-4 text-[var(--accent-violet)]" aria-hidden="true" />
            </div>
            <p className="mt-2 truncate text-lg font-semibold tracking-tight">
              {selectedRecommendation.career.title}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <Badge tone="violet" size="sm">
                {selectedRecommendation.score}% Fit
              </Badge>
              <Badge tone={selectedRecommendation.career.branch === "IT" ? "primary" : "cyan"} size="sm">
                {selectedRecommendation.career.branch}
              </Badge>
            </div>
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--text-muted)]">
                Roadmap Progress
              </span>
              <Route className="h-4 w-4 text-[var(--accent-cyan)]" aria-hidden="true" />
            </div>
            <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">
              {completedCount}/{roadmap.length}
            </p>
            <Progress value={roadmapCompletion} tone="cyan" size="sm" className="mt-3" />
          </Card>

          <Card>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--text-muted)]">
                Profile Strength
              </span>
              <CheckCircle2 className="h-4 w-4 text-[var(--status-success)]" aria-hidden="true" />
            </div>
            <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">
              {profileCompletion}%
            </p>
            <p className="mt-2 text-xs text-[var(--text-muted)]">
              {profile.skills.length} skills · {profile.projects.length} projects
            </p>
          </Card>
        </section>

        {/* 6 New Presentation Features Grid */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
              Interactive Features &amp; Live Demo
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_SHORTCUTS.map((feat) => {
              const Icon = feat.icon;
              return (
                <Link key={feat.href} href={feat.href} className="group">
                  <Card variant="interactive" padded={false} className="h-full p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--accent-primary-soft)] text-[var(--text-brand)] group-hover:bg-[var(--accent-primary)] group-hover:text-white transition-colors">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <div className="flex items-center gap-2">
                            <p className="text-sm font-semibold text-[var(--text-primary)]">
                              {feat.title}
                            </p>
                            {feat.live && (
                              <Badge tone="cyan" size="sm" dot>
                                LIVE
                              </Badge>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                            {feat.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--text-brand)]" />
                    </div>
                  </Card>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Chart + Skill Gap Spotlight */}
        <section className="grid gap-6 lg:grid-cols-5">
          <Card className="lg:col-span-3">
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle>Top 5 Career Match Scores</CardTitle>
                  <CardDescription>
                    Weighted 40% skills · 20% academics · 20% interests · 10% projects · 10% aptitude
                  </CardDescription>
                </div>
                <Link href="/career-recommendations">
                  <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                    View all
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={chartData}
                    layout="vertical"
                    margin={{ top: 4, right: 20, bottom: 4, left: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" horizontal={false} />
                    <XAxis
                      type="number"
                      domain={[0, 100]}
                      tick={{ fill: "var(--chart-tick)", fontSize: 12 }}
                    />
                    <YAxis
                      type="category"
                      dataKey="name"
                      width={130}
                      tick={{ fill: "var(--chart-tick)", fontSize: 11 }}
                    />
                    <RechartsTooltip
                      contentStyle={{
                        backgroundColor: "var(--surface-elevated)",
                        borderColor: "var(--border-subtle)",
                        borderRadius: "10px",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="score" radius={[0, 6, 6, 0]}>
                      {chartData.map((entry, idx) => (
                        <Cell
                          key={entry.name}
                          fill={
                            idx === 0
                              ? "var(--chart-blue)"
                              : entry.branch === "ECE"
                                ? "var(--chart-cyan)"
                                : "var(--chart-violet)"
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2 flex flex-col">
            <CardHeader>
              <CardTitle>Priority Skill Gaps</CardTitle>
              <CardDescription>
                For <strong className="text-[var(--text-primary)]">{selectedRecommendation.career.title}</strong>
              </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 space-y-3">
              {criticalGaps.length === 0 ? (
                <div className="rounded-[var(--radius-lg)] border border-[var(--status-success-border)] bg-[var(--status-success-bg)] p-4 text-xs text-[var(--status-success)]">
                  Awesome! You have no critical gaps for this target role.
                </div>
              ) : (
                criticalGaps.slice(0, 4).map((gap) => (
                  <div
                    key={gap.skillId}
                    className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[var(--text-primary)]">
                        {gap.skillName}
                      </span>
                      <Badge
                        tone={gap.priority === "Critical" ? "danger" : "warning"}
                        size="sm"
                      >
                        {gap.priority}
                      </Badge>
                    </div>
                    <Progress
                      value={gap.currentScore}
                      max={gap.requiredScore || 100}
                      tone={gap.priority === "Critical" ? "warning" : "primary"}
                      size="sm"
                      className="mt-2"
                    />
                    <p className="mt-1.5 text-[0.7rem] text-[var(--text-muted)]">
                      Current {gap.currentScore} / Benchmark {gap.requiredScore}
                    </p>
                  </div>
                ))
              )}

              <div className="flex flex-wrap gap-2 pt-2">
                <Link href="/skill-gap" className="flex-1">
                  <Button variant="outline" size="sm" className="w-full" leftIcon={<Target className="h-3.5 w-3.5" />}>
                    Analyze Gaps
                  </Button>
                </Link>
                <Link href="/career-report" className="flex-1">
                  <Button variant="secondary" size="sm" className="w-full" leftIcon={<FileText className="h-3.5 w-3.5" />}>
                    PDF Report
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Bottom quick actions */}
        <Card variant="navy" className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--palette-cyan-200)]">
              Explainable AI Guidance
            </p>
            <h3 className="mt-1 text-lg font-semibold text-white">
              Ready to explore all 22 IT &amp; ECE roles?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Compare careers side-by-side, inspect matched skills, and export a polished PDF report.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5">
            <Link href="/career-explorer">
              <Button variant="primary" leftIcon={<Compass className="h-4 w-4" />}>
                Career Explorer
              </Button>
            </Link>
            <Link href="/learning-roadmap">
              <Button variant="secondary">View Roadmap</Button>
            </Link>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
}
