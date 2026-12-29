"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Scale, Search, Sparkles, Target } from "lucide-react";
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
  Input,
  Progress,
  SectionHeading,
} from "@/components/ui";
import { useCareerApp } from "@/context/career-context";

export default function CareerRecommendationsPage() {
  const {
    recommendations,
    state,
    setSelectedCareer,
    toggleComparedCareer,
  } = useCareerApp();

  const [branchFilter, setBranchFilter] = useState<"ALL" | "IT" | "ECE">("ALL");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return recommendations.filter((r) => {
      const branchOk = branchFilter === "ALL" || r.career.branch === branchFilter;
      const q = search.trim().toLowerCase();
      const searchOk =
        !q ||
        r.career.title.toLowerCase().includes(q) ||
        r.career.domain.toLowerCase().includes(q) ||
        r.career.description.toLowerCase().includes(q);
      return branchOk && searchOk;
    });
  }, [recommendations, branchFilter, search]);

  const suitabilityTone = (label: string) => {
    if (label === "Strong Match") return "success" as const;
    if (label === "Good Match") return "primary" as const;
    if (label === "Promising Fit") return "cyan" as const;
    return "neutral" as const;
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="Step 03 · Smart Role Matching"
          title="Career Recommendations"
          description="Transparent, explainable match scores across 22 IT & ECE careers based on your real skills, grades, interests, projects, and aptitude."
          actions={
            <Link href="/career-insights">
              <Button variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Score Breakdown
              </Button>
            </Link>
          }
        />

        {/* Filters */}
        <Card padded={false} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {(["ALL", "IT", "ECE"] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBranchFilter(b)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  branchFilter === b
                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                    : "border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
                }`}
              >
                {b === "ALL" ? "All Tracks (22)" : b === "IT" ? "IT & Software" : "ECE & Hardware"}
              </button>
            ))}
          </div>
          <div className="w-full sm:w-72">
            <Input
              placeholder="Search roles..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              leftIcon={<Search className="h-4 w-4" />}
            />
          </div>
        </Card>

        {/* Ranked Cards */}
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((rec, index) => {
            const isSelected = state.selectedCareerId === rec.career.id;
            const isCompared = state.comparedCareerIds.includes(rec.career.id);
            return (
              <Card
                key={rec.career.id}
                variant={isSelected ? "elevated" : "interactive"}
                className={isSelected ? "border-[var(--border-brand)] ring-1 ring-[var(--border-brand)]/25" : ""}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold tabular-nums text-[var(--text-muted)]">
                          #{index + 1}
                        </span>
                        <Badge tone={rec.career.branch === "IT" ? "primary" : "cyan"} size="sm">
                          {rec.career.branch}
                        </Badge>
                        <Badge tone={suitabilityTone(rec.suitability)} size="sm">
                          {rec.suitability}
                        </Badge>
                        {isSelected && (
                          <Badge tone="navy" size="sm" icon={<CheckCircle2 className="h-3 w-3" />}>
                            Target Role
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="mt-2 text-lg">{rec.career.title}</CardTitle>
                      <CardDescription className="mt-1">{rec.career.description}</CardDescription>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-2xl font-bold tabular-nums text-[var(--text-brand)]">
                        {rec.score}%
                      </p>
                      <p className="text-[0.68rem] text-[var(--text-muted)]">fit score</p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="grid grid-cols-5 gap-1.5 text-center">
                    {[
                      { label: "Skills", val: rec.breakdown.technicalSkills, max: 40 },
                      { label: "Acad.", val: rec.breakdown.academicAlignment, max: 20 },
                      { label: "Interest", val: rec.breakdown.interestAlignment, max: 20 },
                      { label: "Projects", val: rec.breakdown.projectsAndCerts, max: 10 },
                      { label: "Aptitude", val: rec.breakdown.aptitudeAlignment, max: 10 },
                    ].map((b) => (
                      <div
                        key={b.label}
                        className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-1.5"
                      >
                        <p className="text-[0.65rem] text-[var(--text-muted)]">{b.label}</p>
                        <p className="text-xs font-semibold tabular-nums text-[var(--text-primary)]">
                          {b.val}/{b.max}
                        </p>
                      </div>
                    ))}
                  </div>

                  <Progress value={rec.score} tone={rec.career.branch === "IT" ? "primary" : "cyan"} size="sm" />

                  <div className="space-y-2 text-xs">
                    <div>
                      <span className="font-semibold text-[var(--status-success)]">Matched skills: </span>
                      <span className="text-[var(--text-secondary)]">
                        {rec.matchedSkills.length > 0
                          ? rec.matchedSkills.map((s) => s.name).join(", ")
                          : "Build foundation skills first"}
                      </span>
                    </div>
                    <div>
                      <span className="font-semibold text-[var(--status-warning)]">Missing skills: </span>
                      <span className="text-[var(--text-secondary)]">
                        {rec.missingSkills.length > 0
                          ? rec.missingSkills.slice(0, 4).map((s) => s.name).join(", ")
                          : "None — strong coverage!"}
                      </span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant={isSelected ? "navy" : "primary"}
                      leftIcon={<Sparkles className="h-3.5 w-3.5" />}
                      onClick={() => setSelectedCareer(rec.career.id)}
                    >
                      {isSelected ? "Active Target" : "Set Target"}
                    </Button>
                    <Button
                      size="sm"
                      variant={isCompared ? "subtle" : "secondary"}
                      leftIcon={<Scale className="h-3.5 w-3.5" />}
                      onClick={() => toggleComparedCareer(rec.career.id)}
                    >
                      {isCompared ? "Comparing" : "Compare"}
                    </Button>
                  </div>
                  <Link href="/skill-gap" onClick={() => setSelectedCareer(rec.career.id)}>
                    <Button size="sm" variant="ghost" leftIcon={<Target className="h-3.5 w-3.5" />}>
                      Skill Gap
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
