"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileUp, Sparkles, Upload } from "lucide-react";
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
import { SKILLS_CATALOG } from "@/data";
import { SAMPLE_RESUMES } from "@/data/presentation-features";
import { useCareerApp } from "@/context/career-context";
import { PROFICIENCY_SCORE } from "@/lib/constants";

const EXTRA_KEYWORDS = [
  "esp32",
  "stm32",
  "mqtt",
  "git",
  "github",
  "docker",
  "aws",
  "rest api",
  "ci/cd",
  "node.js",
  "tensorflow",
  "scikit-learn",
  "fft",
  "dsp",
  "computer vision",
];

export default function ResumeUploadPage() {
  const { profile, selectedRecommendation, updateProfile } = useCareerApp();
  const [resumeText, setResumeText] = useState("");
  const [fileName, setFileName] = useState("");
  const [analyzed, setAnalyzed] = useState(false);
  const [synced, setSynced] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file?: File) => {
    if (!file) return;
    setFileName(file.name);
    setSynced(false);
    try {
      const raw = await file.text();
      // Keep readable printable ASCII/text even for simple PDFs/binary exports
      const cleaned = raw.replace(/[^\x20-\x7E\n\r\t]/g, " ").replace(/\s{3,}/g, " ");
      setResumeText(cleaned.slice(0, 12000));
      setAnalyzed(true);
    } catch {
      setResumeText("");
    }
  };

  const analysis = useMemo(() => {
    const lower = resumeText.toLowerCase();
    const detectedSkills = SKILLS_CATALOG.filter((s) => {
      const name = s.name.toLowerCase();
      if (name === "c") {
        return /\bembedded c\b|\bc\s*[,/|)]|\bc language\b/.test(lower);
      }
      return lower.includes(name) || lower.includes(s.id.replace(/-/g, " "));
    });

    const detectedTools = EXTRA_KEYWORDS.filter((kw) => lower.includes(kw));
    const hasProjects = /project|built|developed|implemented|created/.test(lower);
    const hasCerts = /certif|nptel|coursera|udemy|aws/.test(lower);

    const targetReqIds = selectedRecommendation.career.requiredSkills.map((r) => r.skillId);
    const matchedTarget = detectedSkills.filter((s) => targetReqIds.includes(s.id));
    const missingTarget = selectedRecommendation.career.requiredSkills
      .filter((r) => !detectedSkills.some((ds) => ds.id === r.skillId))
      .map((r) => SKILLS_CATALOG.find((s) => s.id === r.skillId))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const matchPercent =
      targetReqIds.length > 0
        ? Math.round((matchedTarget.length / targetReqIds.length) * 100)
        : 0;

    return {
      detectedSkills,
      detectedTools,
      hasProjects,
      hasCerts,
      matchedTarget,
      missingTarget,
      matchPercent,
    };
  }, [resumeText, selectedRecommendation]);

  const handleSyncToProfile = () => {
    const existingMap = new Map(profile.skills.map((s) => [s.skillId, s]));
    analysis.detectedSkills.forEach((skill) => {
      if (!existingMap.has(skill.id)) {
        existingMap.set(skill.id, {
          skillId: skill.id,
          name: skill.name,
          branch: skill.branch,
          category: skill.category,
          proficiency: "intermediate",
          score: PROFICIENCY_SCORE.intermediate,
        });
      }
    });
    updateProfile({
      ...profile,
      skills: Array.from(existingMap.values()),
    });
    setSynced(true);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="Feature 3 of 6 · From resume to skill profile"
          title="Resume Upload &amp; Analyzer"
          description="Upload a resume file or load a sample resume to automatically detect IT & ECE skills, compare against your target role, and update your profile in one click."
        />

        {/* Upload Area */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileUp className="h-5 w-5 text-[var(--accent-primary)]" />
              01 · Upload or Paste Resume
            </CardTitle>
            <CardDescription>
              Runs 100% locally in your browser — your resume never leaves your device.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <input
                ref={fileRef}
                type="file"
                accept=".txt,.md,.pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => handleFile(e.target.files?.[0])}
              />
              <Button
                variant="primary"
                leftIcon={<Upload className="h-4 w-4" />}
                onClick={() => fileRef.current?.click()}
              >
                Choose Resume File
              </Button>
              {SAMPLE_RESUMES.map((sample) => (
                <Button
                  key={sample.id}
                  variant="secondary"
                  onClick={() => {
                    setFileName(`${sample.label}.txt`);
                    setResumeText(sample.text);
                    setAnalyzed(true);
                    setSynced(false);
                  }}
                >
                  Load {sample.label}
                </Button>
              ))}
            </div>

            {fileName && (
              <Badge tone="cyan" size="sm">
                Loaded: {fileName}
              </Badge>
            )}

            <textarea
              rows={6}
              value={resumeText}
              onChange={(e) => {
                setResumeText(e.target.value);
                setSynced(false);
              }}
              placeholder="Or paste your resume text here (skills, projects, certifications)..."
              className="w-full rounded-[var(--radius-lg)] border border-[var(--border-control)] bg-[var(--surface-subtle)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:border-[var(--border-brand)] focus-visible:outline-none"
            />

            <div className="flex justify-end">
              <Button
                variant="navy"
                disabled={!resumeText.trim()}
                leftIcon={<Sparkles className="h-4 w-4" />}
                onClick={() => setAnalyzed(true)}
              >
                02 · Analyze Resume
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {analyzed && resumeText.trim() && (
          <div className="grid gap-6 lg:grid-cols-2">
            <Card variant="elevated">
              <CardHeader>
                <CardTitle>Detected Skills &amp; Signals</CardTitle>
                <CardDescription>
                  Extracted {analysis.detectedSkills.length} core skills and {analysis.detectedTools.length} tools.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                    IT &amp; ECE Skills Found
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {analysis.detectedSkills.length > 0 ? (
                      analysis.detectedSkills.map((s) => (
                        <Badge key={s.id} tone={s.branch === "IT" ? "primary" : "cyan"} size="sm">
                          {s.name}
                        </Badge>
                      ))
                    ) : (
                      <p className="text-xs text-[var(--text-muted)]">
                        No catalog skills matched yet. Try adding skills like Python, SQL, Verilog, Embedded C.
                      </p>
                    )}
                  </div>
                </div>

                {analysis.detectedTools.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[var(--text-muted)]">
                      Tools &amp; Keywords
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {analysis.detectedTools.map((t) => (
                        <Badge key={t} tone="neutral" size="sm">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 text-xs">
                  <Badge tone={analysis.hasProjects ? "success" : "warning"} size="sm">
                    {analysis.hasProjects ? "Projects section detected" : "Add a Projects section"}
                  </Badge>
                  <Badge tone={analysis.hasCerts ? "success" : "warning"} size="sm">
                    {analysis.hasCerts ? "Certifications detected" : "Consider adding certifications"}
                  </Badge>
                </div>

                <div className="pt-2">
                  {synced ? (
                    <Badge tone="success" size="md" icon={<CheckCircle2 className="h-4 w-4" />}>
                      Skills synced to My Profile! Matches updated.
                    </Badge>
                  ) : (
                    <Button
                      variant="primary"
                      disabled={analysis.detectedSkills.length === 0}
                      onClick={handleSyncToProfile}
                    >
                      Add Detected Skills to My Profile
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardHeader>
                <CardTitle>03 · Compare vs {selectedRecommendation.career.title}</CardTitle>
                <CardDescription>Resume skill alignment for your active target role.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Progress
                  value={analysis.matchPercent}
                  label="Target Role Coverage"
                  showValue
                  tone={analysis.matchPercent >= 70 ? "success" : "primary"}
                  size="md"
                />

                <div>
                  <p className="text-xs font-semibold text-[var(--status-success)]">
                    Matched ({analysis.matchedTarget.length})
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {analysis.matchedTarget.map((s) => (
                      <Badge key={s.id} tone="success" size="sm">
                        {s.name}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[var(--status-warning)]">
                    Missing / Add Next ({analysis.missingTarget.length})
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {analysis.missingTarget.map((s) => (
                      <Badge key={s.id} tone="warning" size="sm">
                        {s.name}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Link href="/career-recommendations">
                  <Button variant="outline" size="sm" rightIcon={<ArrowRight className="h-3.5 w-3.5" />}>
                    View Updated Matches
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
