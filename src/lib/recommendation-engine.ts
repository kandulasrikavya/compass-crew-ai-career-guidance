import {
  type CareerRecommendation,
  type CareerRole,
  type ScoreBreakdown,
  type SkillDefinition,
  type SkillGapItem,
  type SkillProficiency,
  type StudentProfile,
  type SuitabilityLabel,
} from "@/types";
import { CAREERS_CATALOG, SKILL_BY_ID } from "@/data";
import { PROFICIENCY_SCORE, SCORING_WEIGHTS } from "@/lib/constants";
import { clamp } from "@/lib/utils";

function round1(value: number): number {
  return Math.round(value * 10) / 10;
}

function getTargetLevel(requiredScore: number): SkillProficiency {
  if (requiredScore >= 82) return "advanced";
  if (requiredScore >= 60) return "intermediate";
  return "beginner";
}

function getSuitabilityLabel(score: number): SuitabilityLabel {
  if (score >= 78) return "Strong Match";
  if (score >= 62) return "Good Match";
  if (score >= 46) return "Promising Fit";
  return "Developing Fit";
}

/**
 * Calculates how complete a student profile is (0-100%).
 */
export function calculateProfileCompletion(profile: StudentProfile): number {
  let filled = 0;
  const total = 10;

  if (profile.fullName.trim().length > 1) filled += 1;
  if (profile.email.trim().includes("@")) filled += 1;
  if (profile.collegeName.trim().length > 1) filled += 1;
  if (profile.degree.trim().length > 1) filled += 1;
  if (profile.cgpa > 0) filled += 1;
  if (profile.subjectStrengths.length >= 2) filled += 1;
  if (profile.skills.length >= 3) filled += 1;
  if (profile.projects.length >= 1) filled += 1;
  if (profile.certifications.length >= 1) filled += 1;
  if (profile.interests.length >= 2) filled += 1;

  return Math.round((filled / total) * 100);
}

/**
 * Evaluates all required + preferred skill gaps between a student profile and a target career.
 */
export function analyzeSkillGaps(
  profile: StudentProfile,
  career: CareerRole,
): SkillGapItem[] {
  const skillMap = new Map(profile.skills.map((skill) => [skill.skillId, skill]));
  const items: SkillGapItem[] = [];

  for (const req of career.requiredSkills) {
    const def = SKILL_BY_ID.get(req.skillId);
    if (!def) continue;

    const studentSkill = skillMap.get(req.skillId);
    const currentScore = studentSkill ? studentSkill.score : 0;
    const currentLevel: SkillProficiency | "missing" = studentSkill
      ? studentSkill.proficiency
      : "missing";
    const gap = Math.max(0, req.requiredScore - currentScore);

    let status: SkillGapItem["status"];
    if (!studentSkill) {
      status = "Missing";
    } else if (gap <= 10) {
      status = "Strong";
    } else if (gap <= 28) {
      status = "Developing";
    } else {
      status = "Needs Improvement";
    }

    const importanceMultiplier =
      req.importance === "core" ? 1.35 : req.importance === "high" ? 1.15 : 0.85;
    const priorityScore = Math.round(gap * importanceMultiplier);

    let priority: SkillGapItem["priority"] = "Low";
    if (priorityScore >= 75 || (status === "Missing" && req.importance === "core")) {
      priority = "Critical";
    } else if (priorityScore >= 42) {
      priority = "High";
    } else if (priorityScore >= 18) {
      priority = "Medium";
    }

    const targetLevel = getTargetLevel(req.requiredScore);
    const reason =
      req.importance === "core"
        ? `Core pillar required for day-to-day ${career.title} execution.`
        : req.importance === "high"
          ? `Strongly expected in technical interviews and real-world ${career.title} tasks.`
          : `Supporting competency that improves cross-team versatility.`;

    const recommendedAction =
      status === "Missing"
        ? `Start a structured ${def.name} fundamentals track and build a small hands-on mini-project.`
        : status === "Needs Improvement"
          ? `Practice targeted exercises to move ${def.name} from ${currentLevel} toward ${targetLevel} proficiency.`
          : status === "Developing"
            ? `Apply ${def.name} in a portfolio project to close the remaining ${gap}-point benchmark gap.`
            : `Maintain sharpness by mentoring peers or tackling advanced ${def.name} challenges.`;

    items.push({
      skillId: def.id,
      skillName: def.name,
      branch: def.branch,
      category: def.category,
      currentScore,
      requiredScore: req.requiredScore,
      gap,
      currentLevel,
      targetLevel,
      status,
      importance: req.importance,
      priorityScore,
      priority,
      reason,
      recommendedAction,
      isPreferred: false,
    });
  }

  for (const preferredId of career.preferredSkillIds) {
    const def = SKILL_BY_ID.get(preferredId);
    if (!def) continue;
    const studentSkill = skillMap.get(preferredId);
    const currentScore = studentSkill ? studentSkill.score : 0;
    const requiredScore = 60;
    const gap = Math.max(0, requiredScore - currentScore);
    const status: SkillGapItem["status"] = !studentSkill
      ? "Missing"
      : gap <= 10
        ? "Strong"
        : "Developing";

    items.push({
      skillId: def.id,
      skillName: def.name,
      branch: def.branch,
      category: def.category,
      currentScore,
      requiredScore,
      gap,
      currentLevel: studentSkill ? studentSkill.proficiency : "missing",
      targetLevel: "intermediate",
      status,
      importance: "supporting",
      priorityScore: Math.round(gap * 0.5),
      priority: gap >= 40 ? "Medium" : "Low",
      reason: `Bonus differentiator that strengthens ${career.title} applications.`,
      recommendedAction:
        status === "Strong"
          ? `Highlight your ${def.name} fluency alongside core role skills.`
          : `Add basic ${def.name} familiarity after closing higher-priority core gaps.`,
      isPreferred: true,
    });
  }

  return items.sort((a, b) => b.priorityScore - a.priorityScore);
}

/**
 * Computes explainable 40 / 20 / 20 / 10 / 10 weighted fit score for a single career.
 */
export function evaluateCareerMatch(
  profile: StudentProfile,
  career: CareerRole,
): CareerRecommendation {
  const skillMap = new Map(profile.skills.map((skill) => [skill.skillId, skill]));

  // 1. Technical Skill Match (40 pts)
  let weightedEarned = 0;
  let weightedMax = 0;
  const matchedSkills: SkillDefinition[] = [];
  const missingSkills: SkillDefinition[] = [];

  for (const req of career.requiredSkills) {
    const def = SKILL_BY_ID.get(req.skillId);
    const importanceWeight =
      req.importance === "core" ? 1.5 : req.importance === "high" ? 1.2 : 0.85;
    weightedMax += importanceWeight;

    const studentSkill = skillMap.get(req.skillId);
    const currentScore = studentSkill ? studentSkill.score : 0;
    const ratio = clamp(currentScore / Math.max(req.requiredScore, 1), 0, 1);
    weightedEarned += ratio * importanceWeight;

    if (def) {
      if (studentSkill && currentScore >= PROFICIENCY_SCORE.beginner) {
        matchedSkills.push(def);
      } else {
        missingSkills.push(def);
      }
    }
  }

  let preferredBonus = 0;
  for (const prefId of career.preferredSkillIds) {
    if (skillMap.has(prefId)) {
      preferredBonus += 0.04;
    }
  }
  const skillRatio =
    weightedMax > 0 ? clamp(weightedEarned / weightedMax + Math.min(preferredBonus, 0.1), 0, 1) : 0;
  const technicalSkills = round1(skillRatio * SCORING_WEIGHTS.technicalSkills);

  // 2. Academic Subject Alignment (20 pts)
  const weightedGrades =
    (profile.programmingGrade || 60) * career.academicWeights.programming +
    (profile.mathematicsGrade || 60) * career.academicWeights.mathematics +
    (profile.electronicsGrade || 60) * career.academicWeights.electronics;
  const cgpaNormalized = clamp(((profile.cgpa || 6.5) / 10) * 100, 0, 100);
  const subjectOverlapCount = career.academicSubjects.filter((subj) =>
    profile.subjectStrengths.includes(subj),
  ).length;
  const subjectRatio =
    career.academicSubjects.length > 0
      ? subjectOverlapCount / career.academicSubjects.length
      : 0;

  const academicRatio = clamp(
    0.55 * (weightedGrades / 100) + 0.25 * (cgpaNormalized / 100) + 0.2 * subjectRatio,
    0,
    1,
  );
  const academicAlignment = round1(academicRatio * SCORING_WEIGHTS.academicAlignment);

  // 3. Interest Alignment (20 pts)
  const matchedInterests = career.relevantInterests.filter((interest) =>
    profile.interests.includes(interest),
  );
  const interestRatio =
    career.relevantInterests.length > 0
      ? clamp(matchedInterests.length / Math.min(career.relevantInterests.length, 3), 0, 1)
      : 0;
  const interestAlignment = round1(interestRatio * SCORING_WEIGHTS.interestAlignment);

  // 4. Project & Certification Relevance (10 pts)
  const requiredSkillNames = new Set(
    [
      ...career.requiredSkills.map((r) => SKILL_BY_ID.get(r.skillId)?.name.toLowerCase()),
      ...career.relevantTools.map((t) => t.toLowerCase()),
      career.domain.toLowerCase(),
      career.category.toLowerCase(),
    ].filter((x): x is string => Boolean(x)),
  );

  let projectMatches = 0;
  for (const project of profile.projects) {
    const tokens = [
      project.name,
      project.description,
      project.domain,
      ...project.technologies,
    ]
      .join(" ")
      .toLowerCase();

    let hit = false;
    for (const keyword of requiredSkillNames) {
      if (keyword.length >= 2 && tokens.includes(keyword)) {
        hit = true;
        break;
      }
    }
    if (hit) projectMatches += 1;
  }

  let certMatches = 0;
  for (const cert of profile.certifications) {
    const certText = `${cert.name} ${cert.provider}`.toLowerCase();
    for (const keyword of requiredSkillNames) {
      if (keyword.length >= 3 && certText.includes(keyword)) {
        certMatches += 1;
        break;
      }
    }
  }

  const projectScore = Math.min(projectMatches * 0.35 + (profile.projects.length > 0 ? 0.15 : 0), 0.7);
  const certScore = Math.min(certMatches * 0.2 + (profile.certifications.length > 0 ? 0.1 : 0), 0.3);
  const projectsAndCerts = round1(
    clamp(projectScore + certScore, 0, 1) * SCORING_WEIGHTS.projectsAndCerts,
  );

  // 5. Aptitude & Work-Style Alignment (10 pts)
  const envMatch = career.preferredEnvironments.includes(
    profile.aptitude.preferredEnvironment,
  )
    ? 0.45
    : profile.aptitude.preferredEnvironment === "hybrid"
      ? 0.28
      : 0.12;
  const styleMatch = career.preferredStyles.includes(profile.aptitude.problemSolving)
    ? 0.4
    : 0.16;
  const branchBonus = career.branch === profile.branch ? 0.15 : 0.08;
  const aptitudeAlignment = round1(
    clamp(envMatch + styleMatch + branchBonus, 0, 1) * SCORING_WEIGHTS.aptitudeAlignment,
  );

  const total = Math.round(
    clamp(
      technicalSkills +
        academicAlignment +
        interestAlignment +
        projectsAndCerts +
        aptitudeAlignment,
      0,
      100,
    ),
  );

  const breakdown: ScoreBreakdown = {
    technicalSkills,
    academicAlignment,
    interestAlignment,
    projectsAndCerts,
    aptitudeAlignment,
    total,
  };

  const skillGaps = analyzeSkillGaps(profile, career);
  const recommendedNextSkills = skillGaps
    .filter((gap) => !gap.isPreferred && gap.status !== "Strong")
    .slice(0, 4)
    .map((gap) => SKILL_BY_ID.get(gap.skillId))
    .filter((def): def is SkillDefinition => Boolean(def));

  const academicStrengths = career.academicSubjects.filter((subj) =>
    profile.subjectStrengths.includes(subj),
  );

  const matchReasons: string[] = [];
  if (matchedSkills.length > 0) {
    matchReasons.push(
      `Matches ${matchedSkills.length} of ${career.requiredSkills.length} core skills (${matchedSkills
        .slice(0, 3)
        .map((s) => s.name)
        .join(", ")}).`,
    );
  }
  if (matchedInterests.length > 0) {
    matchReasons.push(
      `Aligns with your stated interests in ${matchedInterests.slice(0, 2).join(" and ")}.`,
    );
  }
  if (academicStrengths.length > 0) {
    matchReasons.push(
      `Backed by strong academic performance in ${academicStrengths.slice(0, 2).join(" and ")}.`,
    );
  }
  if (projectMatches > 0) {
    matchReasons.push(
      `${projectMatches} portfolio ${projectMatches === 1 ? "project directly demonstrates" : "projects directly demonstrate"} relevant tools or domains.`,
    );
  }
  if (matchReasons.length === 0) {
    matchReasons.push(
      `A promising growth pathway for ${profile.branch} students willing to build foundational ${career.category} skills.`,
    );
  }

  return {
    career,
    score: total,
    breakdown,
    suitability: getSuitabilityLabel(total),
    matchedSkills,
    missingSkills,
    recommendedNextSkills,
    academicStrengths,
    matchReasons,
    skillGaps,
  };
}

/**
 * Generates ranked career recommendations across the entire 22-role IT & ECE catalog.
 */
export function computeAllRecommendations(
  profile: StudentProfile,
): CareerRecommendation[] {
  return CAREERS_CATALOG.map((career) => evaluateCareerMatch(profile, career)).sort(
    (a, b) => b.score - a.score,
  );
}

/**
 * Computes an overall placement / career readiness score (0-100) from profile & top match.
 */
export function computeReadinessScore(
  profile: StudentProfile,
  recommendations: CareerRecommendation[],
  roadmapCompletionPct: number,
): number {
  const topMatch = recommendations[0]?.score ?? 0;
  const profilePct = calculateProfileCompletion(profile);
  return Math.round(
    clamp(topMatch * 0.55 + profilePct * 0.25 + roadmapCompletionPct * 0.2, 0, 100),
  );
}
