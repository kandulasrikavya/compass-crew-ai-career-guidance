import { type AppNotification, type ChatMessage, type StudentProfile } from "@/types";
import { PROFICIENCY_SCORE } from "@/lib/constants";

export const DEMO_STUDENT_PROFILE: StudentProfile = {
  id: "demo-student-aarav",
  fullName: "Aarav Sharma",
  email: "aarav.sharma@college.edu",
  collegeName: "National Institute of Engineering & Technology",
  degree: "B.Tech",
  branch: "ECE",
  semester: 6,
  graduationYear: 2027,
  cgpa: 8.4,
  programmingGrade: 86,
  mathematicsGrade: 88,
  electronicsGrade: 82,
  subjectStrengths: [
    "Data Structures & Algorithms",
    "Linear Algebra & Probability",
    "Digital Logic Design",
    "Signals & Systems",
    "Microprocessors & Microcontrollers",
  ],
  skills: [
    {
      skillId: "python",
      name: "Python",
      branch: "IT",
      category: "programming",
      proficiency: "advanced",
      score: PROFICIENCY_SCORE.advanced,
    },
    {
      skillId: "c",
      name: "C",
      branch: "IT",
      category: "systems",
      proficiency: "intermediate",
      score: PROFICIENCY_SCORE.intermediate,
    },
    {
      skillId: "cpp",
      name: "C++",
      branch: "IT",
      category: "programming",
      proficiency: "intermediate",
      score: PROFICIENCY_SCORE.intermediate,
    },
    {
      skillId: "data-structures",
      name: "Data Structures",
      branch: "IT",
      category: "programming",
      proficiency: "intermediate",
      score: PROFICIENCY_SCORE.intermediate,
    },
    {
      skillId: "machine-learning",
      name: "Machine Learning",
      branch: "IT",
      category: "data-ai",
      proficiency: "intermediate",
      score: PROFICIENCY_SCORE.intermediate,
    },
    {
      skillId: "sql",
      name: "SQL",
      branch: "IT",
      category: "data-ai",
      proficiency: "beginner",
      score: PROFICIENCY_SCORE.beginner,
    },
    {
      skillId: "javascript",
      name: "JavaScript",
      branch: "IT",
      category: "web-cloud",
      proficiency: "beginner",
      score: PROFICIENCY_SCORE.beginner,
    },
    {
      skillId: "digital-electronics",
      name: "Digital Electronics",
      branch: "ECE",
      category: "core-ece",
      proficiency: "advanced",
      score: PROFICIENCY_SCORE.advanced,
    },
    {
      skillId: "embedded-c",
      name: "Embedded C",
      branch: "ECE",
      category: "hardware",
      proficiency: "intermediate",
      score: PROFICIENCY_SCORE.intermediate,
    },
    {
      skillId: "microcontrollers",
      name: "Microcontrollers",
      branch: "ECE",
      category: "hardware",
      proficiency: "intermediate",
      score: PROFICIENCY_SCORE.intermediate,
    },
    {
      skillId: "iot",
      name: "IoT",
      branch: "ECE",
      category: "hardware",
      proficiency: "advanced",
      score: PROFICIENCY_SCORE.advanced,
    },
    {
      skillId: "signal-processing",
      name: "Signal Processing",
      branch: "ECE",
      category: "core-ece",
      proficiency: "intermediate",
      score: PROFICIENCY_SCORE.intermediate,
    },
    {
      skillId: "matlab",
      name: "MATLAB",
      branch: "ECE",
      category: "core-ece",
      proficiency: "intermediate",
      score: PROFICIENCY_SCORE.intermediate,
    },
    {
      skillId: "verilog",
      name: "Verilog",
      branch: "ECE",
      category: "hardware",
      proficiency: "beginner",
      score: PROFICIENCY_SCORE.beginner,
    },
  ],
  projects: [
    {
      id: "proj-1",
      name: "Smart IoT Air Quality Monitor",
      description:
        "Built an ESP32 telemetry node streaming PM2.5, humidity, and temperature metrics with anomaly alerts.",
      technologies: ["ESP32", "Embedded C", "MQTT", "Python"],
      domain: "IoT",
    },
    {
      id: "proj-2",
      name: "Predictive Maintenance Classifier",
      description:
        "Trained a scikit-learn model on motor vibration FFT features to flag early bearing faults.",
      technologies: ["Python", "Machine Learning", "Signal Processing", "MATLAB"],
      domain: "AI/ML",
    },
  ],
  certifications: [
    {
      id: "cert-1",
      name: "DeepLearning.AI Machine Learning Specialization",
      provider: "Coursera",
    },
    {
      id: "cert-2",
      name: "Introduction to Industry 4.0 and Industrial IoT",
      provider: "NPTEL",
    },
  ],
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Internet of Things",
    "Embedded Systems",
    "Signal Processing",
    "Robotics & Automation",
  ],
  aptitude: {
    problemSolving: "analytical",
    preferredEnvironment: "hybrid",
    projectPreference: "data-insights",
    learningPace: "structured",
  },
  completedOnboarding: true,
  isDemoProfile: true,
  updatedAt: "2026-12-29T12:00:00.000Z",
};

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: "notif-1",
    title: "Demo profile loaded",
    description:
      "Explore Aarav Sharma's hybrid ECE + AI profile immediately, or personalize it in My Profile.",
    timestamp: "Just now",
    read: false,
    href: "/onboarding",
  },
  {
    id: "notif-2",
    title: "Career matches calculated",
    description:
      "22 IT and ECE roles have been ranked locally using the 40/20/20/10/10 scoring engine.",
    timestamp: "2m ago",
    read: false,
    href: "/career-recommendations",
  },
  {
    id: "notif-3",
    title: "Ready for PDF export",
    description:
      "Download a structured career assessment report anytime from the Career Report page.",
    timestamp: "5m ago",
    read: true,
    href: "/career-report",
  },
];

export const INITIAL_CHAT_HISTORY: ChatMessage[] = [
  {
    id: "msg-welcome",
    role: "assistant",
    content:
      "Welcome to the **Local Career Guidance Assistant** (simulated rule-based engine — runs 100% in your browser with no external APIs).\n\nI can inspect your profile, calculated career matches, skill gaps, and learning roadmap. Ask me anything or try a suggested prompt below.",
    timestamp: new Date().toISOString(),
    intent: "welcome",
    suggestions: [
      "Which career is best suited to my skills?",
      "What skills should I learn next?",
      "What projects should I build?",
    ],
  },
];
