"use client";

import { useEffect, useMemo, useState } from "react";
import { Bell, BellRing, Briefcase, Calendar, CheckCircle2, MapPin } from "lucide-react";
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
import { INTERNSHIP_LISTINGS } from "@/data/presentation-features";
import { getSkillName } from "@/data";
import { useCareerApp } from "@/context/career-context";
import { safeStorage } from "@/lib/utils";

const STORAGE_KEY = "compass-crew:internships:v1";

interface InternshipState {
  alertedIds: string[];
  appliedIds: string[];
}

export default function InternshipsPage() {
  const { profile } = useCareerApp();
  const [branchFilter, setBranchFilter] = useState<"ALL" | "IT" | "ECE" | "Hybrid">("ALL");
  const [meta, setMeta] = useState<InternshipState>({ alertedIds: ["int-2", "int-1"], appliedIds: [] });

  useEffect(() => {
    const saved = safeStorage.get<InternshipState | null>(STORAGE_KEY, null);
    if (saved && Array.isArray(saved.alertedIds) && Array.isArray(saved.appliedIds)) {
      setMeta(saved);
    }
  }, []);

  const persist = (next: InternshipState) => {
    setMeta(next);
    safeStorage.set(STORAGE_KEY, next);
  };

  const studentSkillIds = useMemo(
    () => new Set(profile.skills.map((s) => s.skillId)),
    [profile.skills],
  );

  const ranked = useMemo(() => {
    return INTERNSHIP_LISTINGS.map((item) => {
      const matched = item.requiredSkillIds.filter((id) => studentSkillIds.has(id));
      const missing = item.requiredSkillIds.filter((id) => !studentSkillIds.has(id));
      const matchPct = Math.round((matched.length / Math.max(1, item.requiredSkillIds.length)) * 100);
      return { item, matched, missing, matchPct };
    })
      .filter((r) => branchFilter === "ALL" || r.item.branch === branchFilter)
      .sort((a, b) => b.matchPct - a.matchPct);
  }, [studentSkillIds, branchFilter]);

  const toggleAlert = (id: string) => {
    const exists = meta.alertedIds.includes(id);
    persist({
      ...meta,
      alertedIds: exists
        ? meta.alertedIds.filter((x) => x !== id)
        : [...meta.alertedIds, id],
    });
  };

  const toggleApply = (id: string) => {
    const exists = meta.appliedIds.includes(id);
    persist({
      ...meta,
      appliedIds: exists
        ? meta.appliedIds.filter((x) => x !== id)
        : [...meta.appliedIds, id],
    });
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="Feature 4 of 6 · Openings that fit your skills"
          title="Internship Alerts"
          description="Live-ranked IT & ECE internship openings matched against your profile skills. Turn on alerts and track applications before deadlines close."
          actions={
            <Badge tone="warning" size="md" icon={<BellRing className="h-3.5 w-3.5" />}>
              {meta.alertedIds.length} Alerts Active · {meta.appliedIds.length} Applied
            </Badge>
          }
        />

        <div className="flex flex-wrap gap-2">
          {(["ALL", "IT", "ECE", "Hybrid"] as const).map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setBranchFilter(b)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                branchFilter === b
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                  : "border-[var(--border-subtle)] bg-[var(--surface-default)] text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              {b === "ALL" ? "All Openings" : b}
            </button>
          ))}
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {ranked.map(({ item, matched, missing, matchPct }) => {
            const alerted = meta.alertedIds.includes(item.id);
            const applied = meta.appliedIds.includes(item.id);
            return (
              <Card key={item.id} variant={matchPct >= 75 ? "elevated" : "default"}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          tone={item.branch === "IT" ? "primary" : item.branch === "ECE" ? "cyan" : "violet"}
                          size="sm"
                        >
                          {item.branch}
                        </Badge>
                        <Badge tone="neutral" size="sm">
                          {item.mode}
                        </Badge>
                        {matchPct >= 75 && (
                          <Badge tone="success" size="sm">
                            Strong Fit
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="mt-2 text-lg">{item.role}</CardTitle>
                      <CardDescription className="flex items-center gap-1.5">
                        <Briefcase className="h-3.5 w-3.5" />
                        {item.company} · {item.stipend}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold tabular-nums text-[var(--text-brand)]">
                        {matchPct}%
                      </p>
                      <p className="text-[0.65rem] text-[var(--text-muted)]">skill match</p>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 text-xs">
                  <p className="text-[var(--text-secondary)]">{item.description}</p>
                  <Progress value={matchPct} tone={matchPct >= 75 ? "success" : "primary"} size="sm" />
                  <div className="flex flex-wrap gap-3 text-[var(--text-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {item.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      Deadline: {item.deadline}
                    </span>
                    <span>{item.duration}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {matched.map((id) => (
                      <Badge key={id} tone="success" size="sm">
                        ✓ {getSkillName(id)}
                      </Badge>
                    ))}
                    {missing.map((id) => (
                      <Badge key={id} tone="warning" size="sm">
                        {getSkillName(id)}
                      </Badge>
                    ))}
                  </div>
                  <p className="rounded-[var(--radius-md)] bg-[var(--surface-subtle)] p-2 text-[0.72rem] text-[var(--text-secondary)]">
                    <strong>Tip:</strong> {item.applyHint}
                  </p>
                </CardContent>

                <CardFooter>
                  <Button
                    size="sm"
                    variant={alerted ? "subtle" : "secondary"}
                    leftIcon={alerted ? <BellRing className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />}
                    onClick={() => toggleAlert(item.id)}
                  >
                    {alerted ? "Alert On" : "Notify Me"}
                  </Button>
                  <Button
                    size="sm"
                    variant={applied ? "navy" : "primary"}
                    leftIcon={applied ? <CheckCircle2 className="h-3.5 w-3.5" /> : undefined}
                    onClick={() => toggleApply(item.id)}
                  >
                    {applied ? "Marked Applied" : "Apply / Track"}
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
