import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Cpu,
  FileUp,
  Gamepad2,
  LayoutDashboard,
  MessagesSquare,
  Mic,
  Sparkles,
  Terminal,
  UserRound,
} from "lucide-react";
import { BrandLogo } from "@/components/layout";
import { Badge, Button, Card } from "@/components/ui";
import { APP_CONFIG } from "@/lib/constants";

const SIX_FEATURES = [
  {
    num: "01",
    href: "/career-simulation",
    title: "Career Simulation",
    tagline: "Try a job before you choose it",
    desc: "Pick VLSI, Cloud, AI/ML or Embedded and solve real-world micro-tasks to uncover your natural strengths.",
    icon: Gamepad2,
    tone: "cyan" as const,
  },
  {
    num: "02",
    href: "/mock-interview",
    title: "Voice AI Mock Interview",
    tagline: "Live demo · speak aloud & get scored",
    desc: "Browser speech synthesis reads questions aloud, mic captures your answer, and instant feedback scores you out of 10.",
    icon: Mic,
    tone: "violet" as const,
    live: true,
  },
  {
    num: "03",
    href: "/resume-upload",
    title: "Resume Upload & Analyzer",
    tagline: "From resume to skill profile",
    desc: "Upload a resume or load a sample to extract IT & ECE skills, compare gaps, and sync straight to your profile.",
    icon: FileUp,
    tone: "success" as const,
  },
  {
    num: "04",
    href: "/internships",
    title: "Internship Alerts",
    tagline: "Openings that fit your skills",
    desc: "Live-matched internships ranked by skill overlap with deadline tracking and one-click alert toggles.",
    icon: Briefcase,
    tone: "warning" as const,
  },
  {
    num: "05",
    href: "/skill-badges",
    title: "Skill Badges",
    tagline: "Show skills you have proved",
    desc: "Take quick 4-question verification quizzes across Python, ML, Digital Logic, Embedded C, Verilog, and Cloud.",
    icon: Award,
    tone: "primary" as const,
  },
  {
    num: "06",
    href: "/mentor-board",
    title: "Ask a Mentor Board",
    tagline: "Learn from seniors and alumni",
    desc: "Browse real career Q&A, upvote helpful advice, and post your own question to the community board.",
    icon: MessagesSquare,
    tone: "cyan" as const,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-svh bg-[var(--surface-canvas)] text-[var(--text-primary)]">
      {/* Top Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--surface-default)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[var(--container-max)] items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" aria-label="Compass Crew Home">
            <BrandLogo />
          </Link>
          <nav className="hidden items-center gap-6 text-sm font-medium text-[var(--text-secondary)] md:flex">
            <a href="#workflow" className="hover:text-[var(--text-primary)] transition-colors">
              How It Works
            </a>
            <a href="#tracks" className="hover:text-[var(--text-primary)] transition-colors">
              IT &amp; ECE Tracks
            </a>
            <a href="#features" className="hover:text-[var(--text-primary)] transition-colors">
              Features
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/mock-interview" className="hidden sm:inline-flex">
              <Button variant="ghost" size="sm" leftIcon={<Mic className="h-4 w-4" />}>
                Live Demo
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="primary" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Launch App
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--surface-navy)] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(6,182,212,0.22),transparent_42%),radial-gradient(circle_at_20%_80%,rgba(37,99,235,0.25),transparent_45%)]"
        />
        <div className="relative mx-auto grid max-w-[var(--container-max)] gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-7">
            <Badge tone="navy" size="md" className="border border-cyan-400/40 bg-cyan-500/10 text-cyan-200">
              Team Compass Crew · IT &amp; ECE Smart Career Recommendation
            </Badge>
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              From confusion to{" "}
              <span className="text-[var(--palette-cyan-200)]">clarity</span> in IT &amp; ECE
              careers.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              An AI-powered career guidance platform bridging academic learning and next-gen
              software, AI, cloud, VLSI, embedded, and telecom careers — running 100% locally in
              your browser with zero setup required.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/dashboard">
                <Button variant="primary" size="lg" leftIcon={<LayoutDashboard className="h-4 w-4" />}>
                  Open Student Dashboard
                </Button>
              </Link>
              <Link href="/mock-interview">
                <Button variant="secondary" size="lg" leftIcon={<Mic className="h-4 w-4" />}>
                  Try Voice Mock Interview
                </Button>
              </Link>
              <Link href="/onboarding">
                <Button variant="ghost" size="lg" className="text-slate-200 hover:bg-white/10 hover:text-white" leftIcon={<UserRound className="h-4 w-4" />}>
                  Build My Profile
                </Button>
              </Link>
            </div>
            <p className="text-xs text-slate-400">
              Team Members: {APP_CONFIG.teamMembers.join("  |  ")}
            </p>
          </div>

          {/* Right Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[var(--radius-2xl)] border border-white/15 bg-white/5 p-6 backdrop-blur-md">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-cyan-200">
                  Live Demo Preview
                </span>
                <Badge tone="success" size="sm" dot>
                  No Backend Needed
                </Badge>
              </div>
              <div className="mt-5 space-y-3">
                {[
                  { label: "AI / ML Engineer", track: "IT", score: "91%" },
                  { label: "Embedded Systems & IoT", track: "ECE", score: "87%" },
                  { label: "VLSI & Chip Design", track: "ECE", score: "78%" },
                  { label: "Cloud & DevOps Engineer", track: "IT", score: "74%" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-[var(--radius-lg)] border border-white/10 bg-white/5 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{item.label}</p>
                      <p className="text-xs text-slate-400">{item.track} Track · Explainable Fit</p>
                    </div>
                    <span className="text-lg font-bold tabular-nums text-cyan-300">
                      {item.score}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-slate-300">
                <span>22 careers · 6 interactive modules</span>
                <Link href="/career-recommendations" className="font-semibold text-cyan-300 hover:underline">
                  Explore →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-Step Proposed Solution Workflow */}
      <section id="workflow" className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-brand)]">
            Smart Career Recommendation System
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            Four steps from profile to placement readiness
          </h2>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { step: "STEP 01", title: "Student Profile Input", desc: "Grades, coding & hardware skills, projects, interests & aptitude." },
            { step: "STEP 02", title: "AI & NLP Analysis", desc: "Parses resumes & skill profiles, detects trends & skill gaps." },
            { step: "STEP 03", title: "Smart Role Matching", desc: "Ranks 22 IT & ECE careers with transparent 40/20/20/10/10 fit scores." },
            { step: "STEP 04", title: "Actionable Roadmap", desc: "Curates courses, certifications, projects & internship targets." },
          ].map((item) => (
            <Card key={item.step}>
              <p className="text-xs font-bold text-[var(--accent-cyan)]">{item.step}</p>
              <h3 className="mt-2 text-base font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">{item.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Dual-Domain Career Coverage */}
      <section id="tracks" className="border-y border-[var(--border-subtle)] bg-[var(--surface-default)]">
        <div className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-6">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Dual-Domain Career Coverage
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-secondary)] sm:text-base">
            Simultaneous recommendation intelligence across both software and hardware engineering.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Card variant="subtle">
              <div className="flex items-center gap-2.5 text-[var(--text-brand)]">
                <Terminal className="h-5 w-5" />
                <h3 className="text-lg font-semibold">IT &amp; Software Track</h3>
              </div>
              <ul className="mt-4 grid gap-2 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
                <li>• AI / ML &amp; Data Science</li>
                <li>• Full-Stack &amp; Cloud Eng.</li>
                <li>• Cybersecurity &amp; Networks</li>
                <li>• DevOps &amp; Platform Eng.</li>
              </ul>
            </Card>
            <Card variant="subtle">
              <div className="flex items-center gap-2.5 text-[var(--text-accent-cyan)]">
                <Cpu className="h-5 w-5" />
                <h3 className="text-lg font-semibold">ECE &amp; Hardware Track</h3>
              </div>
              <ul className="mt-4 grid gap-2 text-sm text-[var(--text-secondary)] sm:grid-cols-2">
                <li>• VLSI &amp; Chip Design</li>
                <li>• Embedded Systems &amp; IoT</li>
                <li>• 5G / Telecom &amp; RF Eng.</li>
                <li>• Signal Proc. &amp; Robotics</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      {/* 6 Interactive Features */}
      <section id="features" className="mx-auto max-w-[var(--container-max)] px-4 py-16 sm:px-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--text-brand)]">
              Presentation Highlights
            </p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
              6 Interactive Features Built Right In
            </h2>
          </div>
          <Link href="/dashboard">
            <Button variant="outline" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
              Open Full Workspace
            </Button>
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SIX_FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <Link key={f.href} href={f.href} className="group">
                <Card variant="interactive" className="flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-lg)] bg-[var(--accent-primary-soft)] text-[var(--text-brand)] transition-colors group-hover:bg-[var(--accent-primary)] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="flex items-center gap-2">
                      {f.live && (
                        <Badge tone="cyan" size="sm" dot>
                          LIVE DEMO
                        </Badge>
                      )}
                      <span className="text-xs font-bold text-[var(--text-muted)]">{f.num}</span>
                    </div>
                  </div>
                  <h3 className="mt-4 text-base font-semibold">{f.title}</h3>
                  <p className="mt-0.5 text-xs font-medium text-[var(--text-brand)]">{f.tagline}</p>
                  <p className="mt-2 flex-1 text-sm text-[var(--text-secondary)]">{f.desc}</p>
                  <p className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-brand)]">
                    Launch feature <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </p>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] bg-[var(--surface-default)]">
        <div className="mx-auto flex max-w-[var(--container-max)] flex-col gap-4 px-4 py-8 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
            <span>
              <strong className="text-[var(--text-primary)]">Team Compass Crew</strong> —{" "}
              {APP_CONFIG.teamMembers.join(" | ")}
            </span>
          </div>
          <span>100% Frontend-Only · Next.js + Tailwind CSS + Recharts + jsPDF</span>
        </div>
      </footer>
    </div>
  );
}
