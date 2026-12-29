"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Scale, Search, Trash2, TrendingUp } from "lucide-react";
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
  SectionHeading,
} from "@/components/ui";
import { useCareerApp } from "@/context/career-context";
import { getSkillName } from "@/data";

function CareerExplorerContent() {
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") ?? "";
  const {
    recommendations,
    state,
    setSelectedCareer,
    toggleComparedCareer,
    clearComparedCareers,
  } = useCareerApp();

  const [query, setQuery] = useState("");
  const [branch, setBranch] = useState<"ALL" | "IT" | "ECE">("ALL");
  const [focusedId, setFocusedId] = useState<string>(initialRole);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return recommendations.filter((r) => {
      const bOk = branch === "ALL" || r.career.branch === branch;
      const qOk =
        !q ||
        r.career.title.toLowerCase().includes(q) ||
        r.career.category.toLowerCase().includes(q) ||
        r.career.description.toLowerCase().includes(q);
      return bOk && qOk;
    });
  }, [recommendations, query, branch]);

  const comparedRecs = useMemo(
    () => recommendations.filter((r) => state.comparedCareerIds.includes(r.career.id)),
    [recommendations, state.comparedCareerIds],
  );

  const focusedRec =
    recommendations.find((r) => r.career.id === focusedId) ?? filtered[0] ?? recommendations[0];

  return (
    <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
      <SectionHeading
        eyebrow="Dual-Domain Catalog · 22 Pathways"
        title="Career Explorer"
        description="Search IT & Software and ECE & Hardware careers, inspect responsibilities and tools, and compare up to 3 roles side by side."
      />

      {/* Side-by-Side Comparison Panel */}
      {comparedRecs.length > 0 && (
        <Card variant="elevated">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="flex items-center gap-2">
                <Scale className="h-4 w-4 text-[var(--accent-primary)]" />
                Side-by-Side Comparison ({comparedRecs.length}/3)
              </CardTitle>
              <Button
                size="sm"
                variant="ghost"
                leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                onClick={clearComparedCareers}
              >
                Clear
              </Button>
            </div>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-[var(--text-muted)]">
                  <th className="py-2 pr-4 font-semibold">Metric</th>
                  {comparedRecs.map((rec) => (
                    <th key={rec.career.id} className="py-2 px-3 font-semibold text-[var(--text-primary)]">
                      {rec.career.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border-subtle)]">
                <tr>
                  <td className="py-2.5 pr-4 font-medium text-[var(--text-muted)]">Track</td>
                  {comparedRecs.map((rec) => (
                    <td key={rec.career.id} className="py-2.5 px-3">
                      <Badge tone={rec.career.branch === "IT" ? "primary" : "cyan"} size="sm">
                        {rec.career.branch}
                      </Badge>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium text-[var(--text-muted)]">Your Fit Score</td>
                  {comparedRecs.map((rec) => (
                    <td key={rec.career.id} className="py-2.5 px-3 font-bold tabular-nums text-[var(--text-brand)]">
                      {rec.score}%
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium text-[var(--text-muted)]">Growth Outlook</td>
                  {comparedRecs.map((rec) => (
                    <td key={rec.career.id} className="py-2.5 px-3">{rec.career.growthOutlook}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium text-[var(--text-muted)]">Difficulty</td>
                  {comparedRecs.map((rec) => (
                    <td key={rec.career.id} className="py-2.5 px-3">{rec.career.difficulty}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium text-[var(--text-muted)]">Salary Range</td>
                  {comparedRecs.map((rec) => (
                    <td key={rec.career.id} className="py-2.5 px-3">{rec.career.salaryRangeLabel}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-2.5 pr-4 font-medium text-[var(--text-muted)]">Core Skills</td>
                  {comparedRecs.map((rec) => (
                    <td key={rec.career.id} className="py-2.5 px-3 text-[var(--text-secondary)]">
                      {rec.career.requiredSkills.slice(0, 4).map((s) => getSkillName(s.skillId)).join(", ")}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>
      )}

      {/* Search & Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["ALL", "IT", "ECE"] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBranch(b)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                branch === b
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                  : "border-[var(--border-subtle)] bg-[var(--surface-default)] text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              {b === "ALL" ? `All (${recommendations.length})` : b}
            </button>
          ))}
        </div>
        <div className="w-full sm:w-72">
          <Input
            placeholder="Search career or domain..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        {/* Catalog List */}
        <div className="space-y-3 lg:col-span-3">
          {filtered.map((rec) => {
            const active = focusedRec?.career.id === rec.career.id;
            const compared = state.comparedCareerIds.includes(rec.career.id);
            return (
              <Card
                key={rec.career.id}
                variant={active ? "elevated" : "interactive"}
                className={`cursor-pointer ${active ? "border-[var(--border-brand)]" : ""}`}
                onClick={() => setFocusedId(rec.career.id)}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone={rec.career.branch === "IT" ? "primary" : "cyan"} size="sm">
                        {rec.career.branch}
                      </Badge>
                      <span className="text-[0.7rem] text-[var(--text-muted)]">
                        {rec.career.category}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold">{rec.career.title}</h3>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{rec.career.description}</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-lg font-bold tabular-nums text-[var(--text-brand)]">{rec.score}%</p>
                    <p className="text-[0.65rem] text-[var(--text-muted)]">{rec.career.salaryRangeLabel}</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant={compared ? "subtle" : "secondary"}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleComparedCareer(rec.career.id);
                    }}
                  >
                    {compared ? "In Compare" : "+ Compare"}
                  </Button>
                  <Button
                    size="sm"
                    variant={state.selectedCareerId === rec.career.id ? "navy" : "outline"}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCareer(rec.career.id);
                    }}
                  >
                    {state.selectedCareerId === rec.career.id ? "Target Role" : "Set Target"}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Detail Inspector */}
        {focusedRec && (
          <div className="lg:col-span-2">
            <Card className="sticky top-20">
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Badge tone={focusedRec.career.branch === "IT" ? "primary" : "cyan"} size="sm">
                    {focusedRec.career.branch} Track
                  </Badge>
                  <Badge tone="success" size="sm" icon={<TrendingUp className="h-3 w-3" />}>
                    {focusedRec.career.growthOutlook} Growth
                  </Badge>
                </div>
                <CardTitle className="mt-2 text-xl">{focusedRec.career.title}</CardTitle>
                <CardDescription>{focusedRec.career.overview}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-[var(--radius-md)] bg-[var(--surface-subtle)] p-2.5">
                    <p className="text-[var(--text-muted)]">Typical Salary</p>
                    <p className="mt-0.5 font-semibold text-[var(--text-primary)]">{focusedRec.career.salaryRangeLabel}</p>
                  </div>
                  <div className="rounded-[var(--radius-md)] bg-[var(--surface-subtle)] p-2.5">
                    <p className="text-[var(--text-muted)]">Difficulty</p>
                    <p className="mt-0.5 font-semibold text-[var(--text-primary)]">{focusedRec.career.difficulty}</p>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-[var(--text-primary)]">Core Responsibilities</h4>
                  <ul className="mt-1.5 space-y-1 text-[var(--text-secondary)]">
                    {focusedRec.career.responsibilities.slice(0, 4).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-cyan)]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold text-[var(--text-primary)]">Tools &amp; Technologies</h4>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {focusedRec.career.relevantTools.map((tool) => (
                      <Badge key={tool} tone="neutral" size="sm">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-[var(--text-primary)]">Recommended Certifications</h4>
                  <ul className="mt-1.5 list-disc pl-4 space-y-1 text-[var(--text-secondary)]">
                    {focusedRec.career.recommendedCertifications.map((cert) => (
                      <li key={cert}>{cert}</li>
                    ))}
                  </ul>
                </div>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full"
                  variant="primary"
                  onClick={() => setSelectedCareer(focusedRec.career.id)}
                >
                  {state.selectedCareerId === focusedRec.career.id
                    ? "Selected as Your Target Role"
                    : "Choose as Target Role"}
                </Button>
              </CardFooter>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}

export default function CareerExplorerPage() {
  return (
    <DashboardLayout>
      <Suspense fallback={<div className="p-8 text-sm text-[var(--text-muted)]">Loading explorer…</div>}>
        <CareerExplorerContent />
      </Suspense>
    </DashboardLayout>
  );
}
