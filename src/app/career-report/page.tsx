"use client";

import { jsPDF } from "jspdf";
import { CheckCircle2, Download, FileText } from "lucide-react";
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

export default function CareerReportPage() {
  const {
    profile,
    recommendations,
    selectedRecommendation,
    roadmap,
    readinessScore,
    roadmapCompletion,
  } = useCareerApp();

  const handleDownloadPdf = () => {
    const doc = new jsPDF();
    let y = 20;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Compass Crew — AI Career Guidance Report", 14, y);
    y += 8;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`Student: ${profile.fullName} | ${profile.branch} Sem ${profile.semester} | CGPA: ${profile.cgpa}`, 14, y);
    y += 6;
    doc.text(`College: ${profile.collegeName}`, 14, y);
    y += 6;
    doc.text(`Readiness Score: ${readinessScore}% | Roadmap Progress: ${roadmapCompletion}%`, 14, y);
    y += 10;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("Top 5 Recommended Careers", 14, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    recommendations.slice(0, 5).forEach((rec, i) => {
      doc.text(
        `${i + 1}. ${rec.career.title} (${rec.career.branch}) — ${rec.score}% Fit [${rec.suitability}]`,
        14,
        y,
      );
      y += 6;
    });

    y += 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text(`Priority Skill Gaps (${selectedRecommendation.career.title})`, 14, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    selectedRecommendation.skillGaps.slice(0, 6).forEach((gap) => {
      doc.text(
        `- ${gap.skillName}: ${gap.currentScore}/${gap.requiredScore} (${gap.priority})`,
        14,
        y,
      );
      y += 6;
    });

    y += 6;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("5-Stage Learning Roadmap", 14, y);
    y += 7;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    roadmap.forEach((m, i) => {
      doc.text(`${i + 1}. [${m.stage}] ${m.title} (${m.estimatedWeeks} wks)`, 14, y);
      y += 6;
    });

    doc.setFontSize(8);
    doc.text("Generated 100% locally in browser by Team Compass Crew (K. Srikavya, K. Navya, K. Parnitha, J. Varshini)", 14, 285);
    doc.save(`${profile.fullName.toLowerCase().replace(/\s+/g, "-")}-career-report.pdf`);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="Client-Side PDF Export"
          title="Career Readiness Report"
          description="Preview your complete IT & ECE career recommendation summary and download it instantly as a PDF — generated right in your browser with jsPDF."
          actions={
            <Button
              variant="primary"
              leftIcon={<Download className="h-4 w-4" />}
              onClick={handleDownloadPdf}
            >
              Download PDF Report
            </Button>
          }
        />

        <Card variant="elevated" className="space-y-6">
          <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-xl)] bg-[var(--accent-navy)] text-white">
                <FileText className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-semibold">{profile.fullName}</h2>
                <p className="text-xs text-[var(--text-muted)]">
                  {profile.collegeName} · {profile.branch} · Semester {profile.semester} · CGPA {profile.cgpa}
                </p>
              </div>
            </div>
            <Badge tone="primary" size="md">
              Readiness: {readinessScore}%
            </Badge>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold">Top 5 Career Matches</h3>
              <ul className="mt-3 space-y-2">
                {recommendations.slice(0, 5).map((rec, idx) => (
                  <li
                    key={rec.career.id}
                    className="flex items-center justify-between rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] px-3 py-2 text-xs"
                  >
                    <span>
                      <strong>#{idx + 1}</strong> {rec.career.title}{" "}
                      <span className="text-[var(--text-muted)]">({rec.career.branch})</span>
                    </span>
                    <span className="font-bold tabular-nums text-[var(--text-brand)]">{rec.score}%</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold">Target Role Gap Summary</h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{selectedRecommendation.career.title}</p>
              <div className="mt-3 space-y-2.5">
                {selectedRecommendation.skillGaps.slice(0, 5).map((gap) => (
                  <div key={gap.skillId}>
                    <div className="flex justify-between text-xs">
                      <span>{gap.skillName}</span>
                      <span className="tabular-nums text-[var(--text-muted)]">
                        {gap.currentScore}/{gap.requiredScore}
                      </span>
                    </div>
                    <Progress value={gap.currentScore} max={gap.requiredScore || 100} size="sm" className="mt-1" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <CardHeader className="p-0">
            <CardTitle className="text-sm">Roadmap Snapshot ({roadmapCompletion}% Complete)</CardTitle>
            <CardDescription>Actionable stages included in your downloadable PDF.</CardDescription>
          </CardHeader>
          <CardContent className="mt-0 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            {roadmap.map((m, i) => (
              <div
                key={m.id}
                className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3 text-xs"
              >
                <div className="flex items-center gap-1.5 font-semibold text-[var(--text-brand)]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Stage {i + 1}</span>
                </div>
                <p className="mt-1 font-medium text-[var(--text-primary)]">{m.stage}</p>
                <p className="mt-0.5 text-[var(--text-muted)]">{m.estimatedWeeks} wks</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
