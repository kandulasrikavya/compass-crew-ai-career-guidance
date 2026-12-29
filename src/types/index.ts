export type EngineeringBranch = "IT" | "ECE";

export type CareerDomain = "IT" | "ECE" | "Hybrid";

export type SkillProficiency = "beginner" | "intermediate" | "advanced";

export type SkillCategory =
  | "programming"
  | "data-ai"
  | "web-cloud"
  | "systems"
  | "core-ece"
  | "hardware";

export type DifficultyLevel = "Moderate" | "Challenging" | "Advanced";

export type GrowthOutlook = "Steady" | "High" | "Very High";

export type WorkStyle =
  | "analytical"
  | "creative"
  | "hands-on"
  | "research"
  | "collaborative";

export interface SkillDefinition {
  id: string;
  name: string;
  branch: EngineeringBranch;
  category: SkillCategory;
  description: string;
  demandScore: number; // 0-100 market relevance
}

export interface StudentSkill {
  skillId: string;
  name: string;
  branch: EngineeringBranch;
  category: SkillCategory;
  proficiency: SkillProficiency;
  score: number; // 0-100 derived from proficiency
}

export interface StudentProject {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  domain: EngineeringBranch | "AI/ML" | "IoT" | "Full-Stack" | "Hardware" | "Cloud";
}

export interface StudentCertification {
  id: string;
  name: string;
  provider: string;
}

export interface AptitudeProfile {
  problemSolving: WorkStyle;
  preferredEnvironment: "software" | "hardware" | "hybrid";
  projectPreference: "product-building" | "data-insights" | "circuit-design" | "research";
  learningPace: "fast-paced" | "structured" | "deep-dive";
}

export interface StudentProfile {
  id: string;
  fullName: string;
  email: string;
  collegeName: string;
  degree: string;
  branch: EngineeringBranch;
  semester: number; // 1-8
  graduationYear: number;
  cgpa: number; // 0-10
  programmingGrade: number; // 0-100
  mathematicsGrade: number; // 0-100
  electronicsGrade: number; // 0-100
  subjectStrengths: string[];
  skills: StudentSkill[];
  projects: StudentProject[];
  certifications: StudentCertification[];
  interests: string[];
  aptitude: AptitudeProfile;
  completedOnboarding: boolean;
  isDemoProfile: boolean;
  updatedAt: string;
}

export interface CareerResource {
  title: string;
  type: "Course" | "Documentation" | "Certification" | "Tutorial" | "Project";
  provider: string;
  duration: string;
}

export interface CareerProjectIdea {
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  skills: string[];
}

export interface CareerSkillRequirement {
  skillId: string;
  requiredScore: number; // 0-100 benchmark proficiency
  importance: "core" | "high" | "supporting";
}

export interface CareerRole {
  id: string;
  title: string;
  branch: EngineeringBranch;
  domain: string;
  category: string;
  description: string;
  overview: string;
  difficulty: DifficultyLevel;
  growthOutlook: GrowthOutlook;
  salaryRangeLabel: string;
  requiredSkills: CareerSkillRequirement[];
  preferredSkillIds: string[];
  academicWeights: {
    programming: number;
    mathematics: number;
    electronics: number;
  };
  academicSubjects: string[];
  relevantInterests: string[];
  preferredEnvironments: Array<"software" | "hardware" | "hybrid">;
  preferredStyles: WorkStyle[];
  relevantTools: string[];
  recommendedCertifications: string[];
  suggestedProjects: CareerProjectIdea[];
  learningPrerequisites: string[];
  responsibilities: string[];
  careerProgression: string[];
  relatedCareerIds: string[];
}

export interface ScoreBreakdown {
  technicalSkills: number; // 0-40
  academicAlignment: number; // 0-20
  interestAlignment: number; // 0-20
  projectsAndCerts: number; // 0-10
  aptitudeAlignment: number; // 0-10
  total: number; // 0-100
}

export type SuitabilityLabel =
  | "Strong Match"
  | "Good Match"
  | "Promising Fit"
  | "Developing Fit";

export interface SkillGapItem {
  skillId: string;
  skillName: string;
  branch: EngineeringBranch;
  category: SkillCategory;
  currentScore: number;
  requiredScore: number;
  gap: number;
  currentLevel: SkillProficiency | "missing";
  targetLevel: SkillProficiency;
  status: "Strong" | "Developing" | "Needs Improvement" | "Missing";
  importance: "core" | "high" | "supporting";
  priorityScore: number;
  priority: "Critical" | "High" | "Medium" | "Low";
  reason: string;
  recommendedAction: string;
  isPreferred: boolean;
}

export interface CareerRecommendation {
  career: CareerRole;
  score: number; // 0-100
  breakdown: ScoreBreakdown;
  suitability: SuitabilityLabel;
  matchedSkills: SkillDefinition[];
  missingSkills: SkillDefinition[];
  recommendedNextSkills: SkillDefinition[];
  academicStrengths: string[];
  matchReasons: string[];
  skillGaps: SkillGapItem[];
}

export type RoadmapStage =
  | "Foundation"
  | "Intermediate"
  | "Advanced"
  | "Practical Projects"
  | "Career Preparation";

export interface RoadmapMilestone {
  id: string;
  stage: RoadmapStage;
  title: string;
  description: string;
  requiredSkills: string[];
  estimatedWeeks: number;
  objectives: string[];
  resources: CareerResource[];
  assignment: string;
  completionCriteria: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  intent?: string;
  suggestions?: string[];
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  read: boolean;
  href?: string;
}

export type ThemeMode = "light" | "dark";

export interface CareerAppState {
  profile: StudentProfile;
  selectedCareerId: string;
  comparedCareerIds: string[];
  improvingSkillIds: string[];
  completedMilestoneIds: string[];
  chatHistory: ChatMessage[];
  notifications: AppNotification[];
  theme: ThemeMode;
}
