"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DashboardLayout } from "@/components/layout";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  SectionHeading,
} from "@/components/ui";
import { useCareerApp } from "@/context/career-context";
import { SKILLS_CATALOG } from "@/data";

export default function CareerInsightsPage() {
  const { selectedRecommendation, recommendations } = useCareerApp();

  const radarData = [
    {
      factor: "Skills (40)",
      score: Math.round((selectedRecommendation.breakdown.technicalSkills / 40) * 100),
    },
    {
      factor: "Academics (20)",
      score: Math.round((selectedRecommendation.breakdown.academicAlignment / 20) * 100),
    },
    {
      factor: "Interests (20)",
      score: Math.round((selectedRecommendation.breakdown.interestAlignment / 20) * 100),
    },
    {
      factor: "Projects (10)",
      score: Math.round((selectedRecommendation.breakdown.projectsAndCerts / 10) * 100),
    },
    {
      factor: "Aptitude (10)",
      score: Math.round((selectedRecommendation.breakdown.aptitudeAlignment / 10) * 100),
    },
  ];

  const demandData = [...SKILLS_CATALOG]
    .sort((a, b) => b.demandScore - a.demandScore)
    .slice(0, 10)
    .map((s) => ({
      name: s.name.length > 13 ? `${s.name.slice(0, 12)}…` : s.name,
      demand: s.demandScore,
    }));

  const itAvg = Math.round(
    recommendations
      .filter((r) => r.career.branch === "IT")
      .reduce((a, b) => a + b.score, 0) /
      Math.max(1, recommendations.filter((r) => r.career.branch === "IT").length),
  );
  const eceAvg = Math.round(
    recommendations
      .filter((r) => r.career.branch === "ECE")
      .reduce((a, b) => a + b.score, 0) /
      Math.max(1, recommendations.filter((r) => r.career.branch === "ECE").length),
  );

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="Explainable AI Analytics"
          title="Career Insights"
          description="Understand why each career matched your profile and which IT & ECE skills carry the highest market demand."
        />

        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <p className="text-xs text-[var(--text-muted)]">IT Track Average Fit</p>
            <p className="mt-1 text-3xl font-bold tabular-nums text-[var(--text-brand)]">{itAvg}%</p>
            <Badge tone="primary" size="sm" className="mt-2">IT &amp; Software</Badge>
          </Card>
          <Card>
            <p className="text-xs text-[var(--text-muted)]">ECE Track Average Fit</p>
            <p className="mt-1 text-3xl font-bold tabular-nums text-[var(--text-accent-cyan)]">{eceAvg}%</p>
            <Badge tone="cyan" size="sm" className="mt-2">ECE &amp; Hardware</Badge>
          </Card>
          <Card>
            <p className="text-xs text-[var(--text-muted)]">Top Target Fit</p>
            <p className="mt-1 text-3xl font-bold tabular-nums text-[var(--text-accent-violet)]">
              {selectedRecommendation.score}%
            </p>
            <p className="mt-2 truncate text-xs text-[var(--text-secondary)]">
              {selectedRecommendation.career.title}
            </p>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>5-Factor Match Radar</CardTitle>
              <CardDescription>
                Normalized strength breakdown for {selectedRecommendation.career.title}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="var(--chart-grid)" />
                    <PolarAngleAxis dataKey="factor" tick={{ fill: "var(--chart-tick)", fontSize: 11 }} />
                    <PolarRadiusAxis domain={[0, 100]} tick={{ fill: "var(--chart-tick)", fontSize: 10 }} />
                    <Radar
                      name="Alignment %"
                      dataKey="score"
                      stroke="var(--chart-blue)"
                      fill="var(--chart-blue)"
                      fillOpacity={0.28}
                    />
                    <RechartsTooltip />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top 10 In-Demand Skills (IT &amp; ECE)</CardTitle>
              <CardDescription>Market relevance index from local benchmark dataset.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={demandData} margin={{ top: 10, right: 16, bottom: 24, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
                    <XAxis
                      dataKey="name"
                      angle={-25}
                      textAnchor="end"
                      interval={0}
                      tick={{ fill: "var(--chart-tick)", fontSize: 10 }}
                    />
                    <YAxis domain={[70, 100]} tick={{ fill: "var(--chart-tick)", fontSize: 11 }} />
                    <RechartsTooltip />
                    <Bar dataKey="demand" fill="var(--chart-cyan)" radius={[5, 5, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Why {selectedRecommendation.career.title} Matched You</CardTitle>
            <CardDescription>Human-readable explanations from the scoring engine.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {selectedRecommendation.matchReasons.map((reason) => (
              <div
                key={reason}
                className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3 text-sm text-[var(--text-secondary)]"
              >
                {reason}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
