"use client";

import { useEffect, useState } from "react";
import { Award, CheckCircle2, RotateCcw, ShieldCheck } from "lucide-react";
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
import { SKILL_BADGE_TESTS, type SkillBadgeTest } from "@/data/presentation-features";
import { safeStorage } from "@/lib/utils";

const BADGE_STORAGE_KEY = "compass-crew:badges:v1";

export default function SkillBadgesPage() {
  const [earnedIds, setEarnedIds] = useState<string[]>([]);
  const [activeTest, setActiveTest] = useState<SkillBadgeTest | null>(null);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submittedScore, setSubmittedScore] = useState<number | null>(null);

  useEffect(() => {
    const saved = safeStorage.get<string[]>(BADGE_STORAGE_KEY, []);
    if (Array.isArray(saved)) setEarnedIds(saved);
  }, []);

  const earnBadge = (id: string) => {
    if (earnedIds.includes(id)) return;
    const next = [...earnedIds, id];
    setEarnedIds(next);
    safeStorage.set(BADGE_STORAGE_KEY, next);
  };

  const startTest = (test: SkillBadgeTest) => {
    setActiveTest(test);
    setAnswers({});
    setSubmittedScore(null);
  };

  const handleSubmit = () => {
    if (!activeTest) return;
    const correct = activeTest.questions.filter(
      (q, i) => answers[i] === q.answerIndex,
    ).length;
    const pct = Math.round((correct / activeTest.questions.length) * 100);
    setSubmittedScore(pct);
    if (pct >= activeTest.passPercent) {
      earnBadge(activeTest.id);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="Feature 5 of 6 · Show skills you have proved"
          title="Skill Badges"
          description="Follow your roadmap, pass a quick 4-question verification test (75% to pass), and earn verified skill badges saved to your profile."
          actions={
            <Badge tone="success" size="md" icon={<ShieldCheck className="h-3.5 w-3.5" />}>
              {earnedIds.length} / {SKILL_BADGE_TESTS.length} Badges Earned
            </Badge>
          }
        />

        {/* Quiz View */}
        {activeTest && (
          <Card variant="elevated" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <Badge tone={activeTest.branch === "IT" ? "primary" : "cyan"} size="sm">
                  {activeTest.title} · {activeTest.level}
                </Badge>
                <h2 className="mt-1.5 text-xl font-semibold">Skill Verification Quiz</h2>
              </div>
              <Button variant="ghost" size="sm" onClick={() => setActiveTest(null)}>
                Close Quiz
              </Button>
            </div>

            <div className="space-y-4">
              {activeTest.questions.map((q, qi) => (
                <div
                  key={q.q}
                  className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4"
                >
                  <p className="text-sm font-semibold">
                    {qi + 1}. {q.q}
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, oi) => {
                      const picked = answers[qi] === oi;
                      const showResult = submittedScore !== null;
                      const isRight = oi === q.answerIndex;
                      let cls =
                        "border-[var(--border-subtle)] bg-[var(--surface-default)] hover:border-[var(--border-brand)]";
                      if (showResult && isRight) {
                        cls =
                          "border-[var(--status-success-border)] bg-[var(--status-success-bg)] text-[var(--status-success)]";
                      } else if (showResult && picked && !isRight) {
                        cls =
                          "border-[var(--status-danger-border)] bg-[var(--status-danger-bg)] text-[var(--status-danger)]";
                      } else if (picked) {
                        cls =
                          "border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--text-brand)]";
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={showResult}
                          onClick={() => setAnswers((prev) => ({ ...prev, [qi]: oi }))}
                          className={`rounded-[var(--radius-md)] border px-3 py-2 text-left text-xs font-medium transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {submittedScore === null ? (
              <div className="flex justify-end">
                <Button
                  variant="primary"
                  disabled={Object.keys(answers).length < activeTest.questions.length}
                  onClick={handleSubmit}
                >
                  Submit &amp; Verify Score
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-base font-bold">
                    {submittedScore >= activeTest.passPercent
                      ? `Badge Earned! You scored ${submittedScore}%`
                      : `You scored ${submittedScore}% — need ${activeTest.passPercent}% to earn`}
                  </p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {submittedScore >= activeTest.passPercent
                      ? "Your badge is now highlighted on your Skill Badges board."
                      : "Review the highlighted answers above and retry anytime!"}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
                    onClick={() => startTest(activeTest)}
                  >
                    Retry
                  </Button>
                  <Button variant="primary" size="sm" onClick={() => setActiveTest(null)}>
                    Back to Badges
                  </Button>
                </div>
              </div>
            )}
          </Card>
        )}

        {/* Badges Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_BADGE_TESTS.map((test) => {
            const earned = earnedIds.includes(test.id);
            return (
              <Card
                key={test.id}
                variant={earned ? "elevated" : "interactive"}
                className={earned ? "border-[var(--status-success-border)]" : ""}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-xl)] ${
                        earned
                          ? "bg-[var(--status-success-bg)] text-[var(--status-success)]"
                          : "bg-[var(--accent-primary-soft)] text-[var(--text-brand)]"
                      }`}
                    >
                      <Award className="h-6 w-6" />
                    </span>
                    {earned ? (
                      <Badge tone="success" size="sm" icon={<CheckCircle2 className="h-3 w-3" />}>
                        Earned
                      </Badge>
                    ) : (
                      <Badge tone={test.branch === "IT" ? "primary" : "cyan"} size="sm">
                        {test.branch} · {test.level}
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="mt-2">{test.title}</CardTitle>
                  <CardDescription>{test.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress
                    value={earned ? 100 : 0}
                    tone={earned ? "success" : "primary"}
                    size="sm"
                    label={earned ? "Verified" : `Pass score: ${test.passPercent}%`}
                    showValue
                  />
                </CardContent>
                <CardFooter>
                  <Button
                    size="sm"
                    variant={earned ? "secondary" : "primary"}
                    className="w-full"
                    onClick={() => startTest(test)}
                  >
                    {earned ? "Retake Test" : "Take Skill Test"}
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
