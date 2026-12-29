import { type SkillProficiency } from "@/types";

export const APP_CONFIG = {
  name: "Compass Crew",
  brandMark: "Compass AI",
  tagline: "Smart Career Recommendation & AI Career Guidance for IT & ECE",
  description:
    "Discover the right IT and ECE career path through explainable local career intelligence, career simulations, voice mock interviews, resume analysis, skill badges, internship alerts, and mentor Q&A.",
  storageKey: "ai-career-guidance:state:v1",
  teamMembers: ["K. Srikavya", "K. Navya", "K. Parnitha", "J. Varshini"],
} as const;

export const PROFICIENCY_SCORE: Record<SkillProficiency, number> = {
  beginner: 38,
  intermediate: 68,
  advanced: 92,
};

export const PROFICIENCY_LABEL: Record<SkillProficiency | "missing", string> = {
  missing: "Not Started",
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export const SCORING_WEIGHTS = {
  technicalSkills: 40,
  academicAlignment: 20,
  interestAlignment: 20,
  projectsAndCerts: 10,
  aptitudeAlignment: 10,
} as const;

export interface NavItemConfig {
  readonly path: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly description: string;
  readonly group?: "core" | "features" | "tools";
  readonly badge?: string;
  readonly icon:
    | "layout-dashboard"
    | "user-round"
    | "sparkles"
    | "target"
    | "route"
    | "compass"
    | "brain-circuit"
    | "message-square-code"
    | "file-text"
    | "settings"
    | "gamepad-2"
    | "mic"
    | "file-up"
    | "briefcase"
    | "award"
    | "messages-square";
}

export const SIDEBAR_NAV_ITEMS: readonly NavItemConfig[] = [
  {
    path: "/dashboard",
    label: "Dashboard",
    shortLabel: "Dashboard",
    description: "Personalized overview and readiness metrics.",
    group: "core",
    icon: "layout-dashboard",
  },
  {
    path: "/onboarding",
    label: "My Profile",
    shortLabel: "Profile",
    description: "Edit academic details, skills, projects, and interests.",
    group: "core",
    icon: "user-round",
  },
  {
    path: "/career-recommendations",
    label: "Career Matches",
    shortLabel: "Matches",
    description: "Weighted, explainable IT & ECE career matches.",
    group: "core",
    icon: "sparkles",
  },
  {
    path: "/skill-gap",
    label: "Skill Gap Analyzer",
    shortLabel: "Skill Gap",
    description: "Compare current abilities with role benchmarks.",
    group: "core",
    icon: "target",
  },
  {
    path: "/learning-roadmap",
    label: "Learning Roadmap",
    shortLabel: "Roadmap",
    description: "Actionable 5-stage learning progression.",
    group: "core",
    icon: "route",
  },
  {
    path: "/career-explorer",
    label: "Career Explorer",
    shortLabel: "Explorer",
    description: "Browse and compare 22 IT & ECE career paths.",
    group: "core",
    icon: "compass",
  },
  // ── 6 Presentation Features + Live Demo ──
  {
    path: "/career-simulation",
    label: "Career Simulation",
    shortLabel: "Simulation",
    description: "Try a real IT or ECE job task before you choose it.",
    group: "features",
    icon: "gamepad-2",
  },
  {
    path: "/mock-interview",
    label: "Voice Mock Interview",
    shortLabel: "Interview",
    description: "Speak or type answers and get an AI score & tip.",
    group: "features",
    badge: "LIVE",
    icon: "mic",
  },
  {
    path: "/resume-upload",
    label: "Resume Analyzer",
    shortLabel: "Resume",
    description: "Upload a resume to extract and compare skills.",
    group: "features",
    icon: "file-up",
  },
  {
    path: "/internships",
    label: "Internship Alerts",
    shortLabel: "Internships",
    description: "Matched IT & ECE internship openings & alerts.",
    group: "features",
    icon: "briefcase",
  },
  {
    path: "/skill-badges",
    label: "Skill Badges",
    shortLabel: "Badges",
    description: "Take quick quizzes and earn verified skill badges.",
    group: "features",
    icon: "award",
  },
  {
    path: "/mentor-board",
    label: "Ask a Mentor",
    shortLabel: "Mentors",
    description: "Q&A board to learn from seniors and alumni.",
    group: "features",
    icon: "messages-square",
  },
  // ── Insights & Tools ──
  {
    path: "/career-insights",
    label: "Career Insights",
    shortLabel: "Insights",
    description: "Explainable AI score breakdown & priorities.",
    group: "tools",
    icon: "brain-circuit",
  },
  {
    path: "/assistant",
    label: "Career Assistant",
    shortLabel: "Assistant",
    description: "Simulated local career guidance assistant.",
    group: "tools",
    icon: "message-square-code",
  },
  {
    path: "/career-report",
    label: "Career Report",
    shortLabel: "Report",
    description: "Preview and export your PDF assessment report.",
    group: "tools",
    icon: "file-text",
  },
  {
    path: "/settings",
    label: "Settings",
    shortLabel: "Settings",
    description: "Manage theme, backups, and demo data reset.",
    group: "tools",
    icon: "settings",
  },
] as const;

export const ROUTE_TITLES: Record<string, string> = {
  "/": "Home",
  "/dashboard": "Student Dashboard",
  "/onboarding": "My Profile & Onboarding",
  "/career-recommendations": "Career Recommendations",
  "/skill-gap": "Skill Gap Analyzer",
  "/learning-roadmap": "Learning Roadmap",
  "/career-explorer": "Career Explorer",
  "/career-simulation": "Career Simulation",
  "/mock-interview": "Voice-Based Mock Interview",
  "/resume-upload": "Resume Upload & Analyzer",
  "/internships": "Internship Alerts",
  "/skill-badges": "Skill Badges",
  "/mentor-board": "Ask a Mentor Board",
  "/career-insights": "Career Insights",
  "/assistant": "Career Assistant",
  "/career-report": "Career Report",
  "/settings": "Settings",
};

export const INTEREST_OPTIONS: readonly string[] = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science & Analytics",
  "Software Development",
  "Full-Stack Web",
  "Cloud Computing",
  "Cybersecurity",
  "Hardware Design",
  "Semiconductor Technology",
  "Embedded Systems",
  "Internet of Things",
  "Networking & 5G",
  "RF & Wireless",
  "Signal Processing",
  "Robotics & Automation",
  "Research and Development",
];

export const SUBJECT_STRENGTH_OPTIONS: readonly string[] = [
  "Data Structures & Algorithms",
  "Database Management Systems",
  "Operating Systems",
  "Computer Networks",
  "Machine Learning",
  "Linear Algebra & Probability",
  "Discrete Mathematics",
  "Digital Logic Design",
  "Analog Circuits",
  "Signals & Systems",
  "Microprocessors & Microcontrollers",
  "VLSI Design",
  "Electromagnetic Theory",
  "Communication Engineering",
  "Control Systems",
];

export const ASSISTANT_SUGGESTIONS: readonly string[] = [
  "Which career is best suited to my skills?",
  "What skills should I learn next?",
  "How can I become an AI Engineer?",
  "Which ECE careers match my profile?",
  "What projects should I build?",
  "How can I improve my placement readiness?",
  "Which certifications should I pursue?",
];
