"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Plus, Save, Sparkles, Trash2 } from "lucide-react";
import { DashboardLayout } from "@/components/layout";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  SectionHeading,
  Select,
} from "@/components/ui";
import { useCareerApp } from "@/context/career-context";
import { SKILLS_CATALOG } from "@/data";
import {
  INTEREST_OPTIONS,
  PROFICIENCY_SCORE,
  SUBJECT_STRENGTH_OPTIONS,
} from "@/lib/constants";
import {
  type EngineeringBranch,
  type SkillProficiency,
  type StudentProfile,
  type WorkStyle,
} from "@/types";

export default function OnboardingPage() {
  const router = useRouter();
  const { profile, updateProfile } = useCareerApp();

  const [draft, setDraft] = useState<StudentProfile>(profile);
  const [newProjectTitle, setNewProjectTitle] = useState("");
  const [newProjectDesc, setNewProjectDesc] = useState("");
  const [newProjectTech, setNewProjectTech] = useState("");
  const [newCertName, setNewCertName] = useState("");
  const [newCertProvider, setNewCertProvider] = useState("");
  const [savedMessage, setSavedMessage] = useState(false);

  const toggleSkill = (skillId: string, proficiency: SkillProficiency) => {
    const def = SKILLS_CATALOG.find((s) => s.id === skillId);
    if (!def) return;
    setDraft((prev) => {
      const existing = prev.skills.find((s) => s.skillId === skillId);
      if (existing && existing.proficiency === proficiency) {
        return {
          ...prev,
          skills: prev.skills.filter((s) => s.skillId !== skillId),
        };
      }
      const nextSkill = {
        skillId: def.id,
        name: def.name,
        branch: def.branch,
        category: def.category,
        proficiency,
        score: PROFICIENCY_SCORE[proficiency],
      };
      return {
        ...prev,
        skills: existing
          ? prev.skills.map((s) => (s.skillId === skillId ? nextSkill : s))
          : [...prev.skills, nextSkill],
      };
    });
  };

  const toggleInterest = (interest: string) => {
    setDraft((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const toggleSubject = (subject: string) => {
    setDraft((prev) => ({
      ...prev,
      subjectStrengths: prev.subjectStrengths.includes(subject)
        ? prev.subjectStrengths.filter((s) => s !== subject)
        : [...prev.subjectStrengths, subject],
    }));
  };

  const addProject = () => {
    if (!newProjectTitle.trim()) return;
    setDraft((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: `proj-${Date.now()}`,
          name: newProjectTitle.trim(),
          description: newProjectDesc.trim() || "Engineering portfolio project.",
          technologies: newProjectTech
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean),
          domain: prev.branch,
        },
      ],
    }));
    setNewProjectTitle("");
    setNewProjectDesc("");
    setNewProjectTech("");
  };

  const addCert = () => {
    if (!newCertName.trim()) return;
    setDraft((prev) => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        {
          id: `cert-${Date.now()}`,
          name: newCertName.trim(),
          provider: newCertProvider.trim() || "Online Platform",
        },
      ],
    }));
    setNewCertName("");
    setNewCertProvider("");
  };

  const handleSave = (redirect: boolean) => {
    updateProfile(draft);
    setSavedMessage(true);
    if (redirect) {
      router.push("/career-recommendations");
    } else {
      setTimeout(() => setSavedMessage(false), 3000);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="Step 01 · Student Profile Input"
          title="My Profile &amp; Skills"
          description="Fill in your grades, IT & ECE skills, projects, and interests. All recommendations, skill gaps, and internship alerts update instantly in your browser."
          actions={
            <div className="flex flex-wrap items-center gap-2">
              {savedMessage && (
                <Badge tone="success" icon={<CheckCircle2 className="h-3.5 w-3.5" />}>
                  Profile saved!
                </Badge>
              )}
              <Button variant="secondary" leftIcon={<Save className="h-4 w-4" />} onClick={() => handleSave(false)}>
                Save Draft
              </Button>
              <Button variant="primary" leftIcon={<Sparkles className="h-4 w-4" />} onClick={() => handleSave(true)}>
                Save &amp; See Matches
              </Button>
            </div>
          }
        />

        {/* Academic Details */}
        <Card>
          <CardHeader>
            <CardTitle>Academic Details</CardTitle>
            <CardDescription>Basic student info used for academic alignment scoring (20% weight).</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Input
              label="Full Name"
              value={draft.fullName}
              onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
            />
            <Input
              label="Email"
              type="email"
              value={draft.email}
              onChange={(e) => setDraft({ ...draft, email: e.target.value })}
            />
            <Input
              label="College Name"
              value={draft.collegeName}
              onChange={(e) => setDraft({ ...draft, collegeName: e.target.value })}
            />
            <Select
              label="Engineering Branch"
              value={draft.branch}
              onChange={(e) =>
                setDraft({ ...draft, branch: e.target.value as EngineeringBranch })
              }
              options={[
                { value: "IT", label: "IT / CSE (Software Track)" },
                { value: "ECE", label: "ECE (Hardware & Hybrid Track)" },
              ]}
            />
            <Input
              label="Current Semester"
              type="number"
              min={1}
              max={8}
              value={draft.semester}
              onChange={(e) =>
                setDraft({ ...draft, semester: Number(e.target.value) || 1 })
              }
            />
            <Input
              label="CGPA (out of 10)"
              type="number"
              step="0.1"
              min={0}
              max={10}
              value={draft.cgpa}
              onChange={(e) =>
                setDraft({ ...draft, cgpa: Number(e.target.value) || 0 })
              }
            />
            <Input
              label="Programming Score (%)"
              type="number"
              min={0}
              max={100}
              value={draft.programmingGrade}
              onChange={(e) =>
                setDraft({ ...draft, programmingGrade: Number(e.target.value) || 0 })
              }
            />
            <Input
              label="Mathematics Score (%)"
              type="number"
              min={0}
              max={100}
              value={draft.mathematicsGrade}
              onChange={(e) =>
                setDraft({ ...draft, mathematicsGrade: Number(e.target.value) || 0 })
              }
            />
            <Input
              label="Electronics Score (%)"
              type="number"
              min={0}
              max={100}
              value={draft.electronicsGrade}
              onChange={(e) =>
                setDraft({ ...draft, electronicsGrade: Number(e.target.value) || 0 })
              }
            />
          </CardContent>
        </Card>

        {/* Technical Skills */}
        <Card>
          <CardHeader>
            <CardTitle>Technical Skills ({draft.skills.length} selected)</CardTitle>
            <CardDescription>
              Tap Beginner, Intermediate, or Advanced for each skill you know. Tap again to remove.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {(["IT", "ECE"] as const).map((branch) => (
              <div key={branch} className="space-y-2.5">
                <h4 className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-muted)]">
                  {branch === "IT" ? "IT & Software Skills" : "ECE & Hardware Skills"}
                </h4>
                <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {SKILLS_CATALOG.filter((s) => s.branch === branch).map((skill) => {
                    const current = draft.skills.find((s) => s.skillId === skill.id);
                    return (
                      <div
                        key={skill.id}
                        className="flex flex-col gap-2 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-[var(--text-primary)]">
                            {skill.name}
                          </span>
                          {current && (
                            <Badge tone="primary" size="sm">
                              {current.proficiency}
                            </Badge>
                          )}
                        </div>
                        <div className="grid grid-cols-3 gap-1">
                          {(["beginner", "intermediate", "advanced"] as const).map((lvl) => {
                            const active = current?.proficiency === lvl;
                            return (
                              <button
                                key={lvl}
                                type="button"
                                onClick={() => toggleSkill(skill.id, lvl)}
                                className={`rounded-[var(--radius-sm)] border px-1.5 py-1 text-[0.68rem] font-medium capitalize transition-colors ${
                                  active
                                    ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                                    : "border-[var(--border-subtle)] bg-[var(--surface-default)] text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
                                }`}
                              >
                                {lvl === "intermediate" ? "Interm." : lvl}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Interests & Subject Strengths */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Career Interests</CardTitle>
              <CardDescription>Select domains that excite you most (20% scoring weight).</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map((interest) => {
                const active = draft.interests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-[var(--accent-primary)] bg-[var(--accent-primary-soft)] text-[var(--text-brand)]"
                        : "border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
                    }`}
                  >
                    {interest}
                  </button>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Subject Strengths &amp; Work Style</CardTitle>
              <CardDescription>Pick your strongest subjects and preferred environment.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {SUBJECT_STRENGTH_OPTIONS.map((subject) => {
                  const active = draft.subjectStrengths.includes(subject);
                  return (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => toggleSubject(subject)}
                      className={`rounded-full border px-2.5 py-1 text-[0.7rem] font-medium transition-colors ${
                        active
                          ? "border-[var(--accent-cyan)] bg-[var(--accent-cyan-soft)] text-[var(--text-accent-cyan)]"
                          : "border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
                      }`}
                    >
                      {subject}
                    </button>
                  );
                })}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <Select
                  label="Preferred Environment"
                  value={draft.aptitude.preferredEnvironment}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      aptitude: {
                        ...draft.aptitude,
                        preferredEnvironment: e.target.value as
                          | "software"
                          | "hardware"
                          | "hybrid",
                      },
                    })
                  }
                  options={[
                    { value: "software", label: "Software & Cloud" },
                    { value: "hardware", label: "Hardware & Lab" },
                    { value: "hybrid", label: "Hybrid (Software + Hardware)" },
                  ]}
                />
                <Select
                  label="Problem-Solving Style"
                  value={draft.aptitude.problemSolving}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      aptitude: {
                        ...draft.aptitude,
                        problemSolving: e.target.value as WorkStyle,
                      },
                    })
                  }
                  options={[
                    { value: "analytical", label: "Analytical" },
                    { value: "hands-on", label: "Hands-on Builder" },
                    { value: "creative", label: "Creative Designer" },
                    { value: "research", label: "Research & Deep Dive" },
                    { value: "collaborative", label: "Collaborative Team" },
                  ]}
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Projects & Certifications */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Projects ({draft.projects.length})</CardTitle>
              <CardDescription>Boosts practical readiness score and internship matching.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {draft.projects.map((p) => (
                <div
                  key={p.id}
                  className="flex items-start justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3"
                >
                  <div>
                    <p className="text-sm font-semibold">{p.name}</p>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{p.description}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {p.technologies.map((t) => (
                        <Badge key={t} tone="neutral" size="sm">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove project ${p.name}`}
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        projects: prev.projects.filter((x) => x.id !== p.id),
                      }))
                    }
                    className="rounded-md p-1.5 text-[var(--text-muted)] hover:bg-[var(--status-danger-bg)] hover:text-[var(--status-danger)]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <div className="space-y-2 rounded-[var(--radius-lg)] border border-dashed border-[var(--border-default)] p-3">
                <Input
                  placeholder="Project title (e.g., Smart Traffic Signal)"
                  value={newProjectTitle}
                  onChange={(e) => setNewProjectTitle(e.target.value)}
                />
                <Input
                  placeholder="Short description"
                  value={newProjectDesc}
                  onChange={(e) => setNewProjectDesc(e.target.value)}
                />
                <Input
                  placeholder="Technologies (comma-separated: Python, ESP32, React)"
                  value={newProjectTech}
                  onChange={(e) => setNewProjectTech(e.target.value)}
                />
                <Button variant="secondary" size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={addProject}>
                  Add Project
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Certifications ({draft.certifications.length})</CardTitle>
              <CardDescription>List NPTEL, Coursera, AWS, or college workshop certificates.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {draft.certifications.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-3 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-3"
                >
                  <div>
                    <p className="text-sm font-medium">{c.name}</p>
                    <p className="text-xs text-[var(--text-muted)]">{c.provider}</p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove certification ${c.name}`}
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        certifications: prev.certifications.filter((x) => x.id !== c.id),
                      }))
                    }
                    className="rounded-md p-1.5 text-[var(--text-muted)] hover:bg-[var(--status-danger-bg)] hover:text-[var(--status-danger)]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
              <div className="space-y-2 rounded-[var(--radius-lg)] border border-dashed border-[var(--border-default)] p-3">
                <Input
                  placeholder="Certification name"
                  value={newCertName}
                  onChange={(e) => setNewCertName(e.target.value)}
                />
                <Input
                  placeholder="Provider (e.g., NPTEL, Coursera, AWS)"
                  value={newCertProvider}
                  onChange={(e) => setNewCertProvider(e.target.value)}
                />
                <Button variant="secondary" size="sm" leftIcon={<Plus className="h-3.5 w-3.5" />} onClick={addCert}>
                  Add Certification
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex justify-end gap-3 pb-4">
          <Button variant="secondary" onClick={() => handleSave(false)}>
            Save Profile
          </Button>
          <Button variant="primary" leftIcon={<Sparkles className="h-4 w-4" />} onClick={() => handleSave(true)}>
            Save &amp; View Career Matches
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
