import {
  type CareerRecommendation,
  type CareerResource,
  type RoadmapMilestone,
} from "@/types";
import { SKILL_BY_ID } from "@/data";

function buildResourcesForSkill(skillName: string, domain: string): CareerResource[] {
  return [
    {
      title: `${skillName} Foundations Course`,
      type: "Course",
      provider: "Curated MOOC / NPTEL",
      duration: "2–3 weeks",
    },
    {
      title: `${skillName} Official Documentation & Guide`,
      type: "Documentation",
      provider: "Reference Docs",
      duration: "Self-paced",
    },
    {
      title: `Hands-on ${domain} Mini-Lab`,
      type: "Tutorial",
      provider: "Practice Sandbox",
      duration: "1 week",
    },
  ];
}

/**
 * Generates a tailored 5-stage learning roadmap from a target career recommendation
 * and the student's actual skill gaps.
 */
export function generatePersonalizedRoadmap(
  recommendation: CareerRecommendation,
): RoadmapMilestone[] {
  const { career, skillGaps } = recommendation;
  const coreGaps = skillGaps.filter((g) => !g.isPreferred && g.status !== "Strong");
  const primaryGap = coreGaps[0];
  const secondaryGap = coreGaps[1];
  const advancedGap = coreGaps[2] ?? coreGaps[0];

  const firstPrereq = career.learningPrerequisites[0] ?? "Engineering fundamentals";
  const secondPrereq = career.learningPrerequisites[1] ?? "Problem solving workflows";
  const firstCert = career.recommendedCertifications[0] ?? `${career.category} Foundational Certificate`;
  const primaryProject = career.suggestedProjects[0];
  const secondaryProject = career.suggestedProjects[1] ?? career.suggestedProjects[0];

  const foundationSkills = career.learningPrerequisites.slice(0, 3);
  const intermediateSkills = [primaryGap?.skillName, secondaryGap?.skillName]
    .filter((x): x is string => Boolean(x));
  const advancedSkills = [
    advancedGap?.skillName,
    career.relevantTools[0],
    career.relevantTools[1],
  ].filter((x): x is string => Boolean(x));

  const stage1: RoadmapMilestone = {
    id: `${career.id}-m1-foundation`,
    stage: "Foundation",
    title: `Strengthen ${career.category} Prerequisites`,
    description: `Establish rock-solid fundamentals in ${firstPrereq.toLowerCase()} and ${secondPrereq.toLowerCase()} tailored to ${career.title}.`,
    requiredSkills:
      foundationSkills.length > 0 ? foundationSkills : [career.branch, career.category],
    estimatedWeeks: 3,
    objectives: [
      `Review core concepts: ${career.academicSubjects.slice(0, 2).join(" & ")}`,
      `Set up essential tooling (${career.relevantTools.slice(0, 3).join(", ")})`,
      "Complete 10 foundational practice problems or lab simulations",
    ],
    resources: [
      {
        title: `${career.category} Primer & Prerequisite Checklist`,
        type: "Tutorial",
        provider: "Curated Static Guide",
        duration: "1 week",
      },
      {
        title: `${career.academicSubjects[0] ?? career.category} Lecture Series`,
        type: "Course",
        provider: "NPTEL / OpenCourseWare",
        duration: "2 weeks",
      },
    ],
    assignment: `Create a concise technical notes repository summarizing ${career.title} fundamentals and setup steps.`,
    completionCriteria: "Can explain core concepts and run local environment tooling without guidance.",
  };

  const stage2Title = primaryGap
    ? `Close Priority Gap: ${primaryGap.skillName}`
    : `Deepen Core ${career.title} Skills`;

  const stage2: RoadmapMilestone = {
    id: `${career.id}-m2-intermediate`,
    stage: "Intermediate",
    title: stage2Title,
    description: primaryGap
      ? `Target your highest-priority gap (${primaryGap.skillName}, currently ${primaryGap.currentScore}% vs ${primaryGap.requiredScore}% benchmark).`
      : `Solidify your core toolkit to move cleanly from academic theory into applied ${career.domain} engineering.`,
    requiredSkills:
      intermediateSkills.length > 0
        ? intermediateSkills
        : career.requiredSkills.slice(0, 2).map((r) => SKILL_BY_ID.get(r.skillId)?.name ?? r.skillId),
    estimatedWeeks: 4,
    objectives: [
      primaryGap
        ? `Raise ${primaryGap.skillName} proficiency toward ${primaryGap.targetLevel} level`
        : "Complete applied exercises across required core skills",
      secondaryGap
        ? `Build working fluency in ${secondaryGap.skillName}`
        : `Practice integrating ${career.relevantTools[0] ?? "core tools"} in workflows`,
      "Document common pitfalls, debugging techniques, and edge cases",
    ],
    resources: buildResourcesForSkill(
      primaryGap?.skillName ?? career.category,
      career.domain,
    ),
    assignment: `Build a focused mini-lab applying ${primaryGap?.skillName ?? career.category} to solve a realistic engineering scenario.`,
    completionCriteria: "Completed working mini-lab and verified understanding with benchmark test cases.",
  };

  const stage3: RoadmapMilestone = {
    id: `${career.id}-m3-advanced`,
    stage: "Advanced",
    title: `Master Production ${career.domain} Workflows`,
    description: `Level up architecture, performance optimization, and industry toolchains used by working ${career.title}s.`,
    requiredSkills:
      advancedSkills.length > 0 ? advancedSkills : career.relevantTools.slice(0, 3),
    estimatedWeeks: 4,
    objectives: [
      `Learn industry workflows using ${career.relevantTools.slice(0, 3).join(", ")}`,
      "Understand testing, validation, and reliability trade-offs",
      `Prepare for recognized certification: ${firstCert}`,
    ],
    resources: [
      {
        title: firstCert,
        type: "Certification",
        provider: "Industry Track (Static Reference)",
        duration: "3–4 weeks",
      },
      {
        title: `${career.relevantTools[0] ?? career.category} Best Practices Guide`,
        type: "Documentation",
        provider: "Engineering Reference",
        duration: "1 week",
      },
    ],
    assignment: `Refactor a prior exercise with automated tests, clear documentation, and measurable performance benchmarks.`,
    completionCriteria: "End-to-end workflow handles edge cases cleanly and follows best practices.",
  };

  const stage4: RoadmapMilestone = {
    id: `${career.id}-m4-projects`,
    stage: "Practical Projects",
    title: primaryProject
      ? `Build Portfolio Project: ${primaryProject.title}`
      : `Ship a Capstone ${career.title} Project`,
    description: primaryProject
      ? primaryProject.description
      : `Create a demonstrable project showcasing core ${career.title} capabilities for recruiters and hackathon judges.`,
    requiredSkills: primaryProject?.skills ?? [career.category],
    estimatedWeeks: 4,
    objectives: [
      `Complete architecture and MVP for "${primaryProject?.title ?? career.title + " Capstone"}"`,
      secondaryProject && secondaryProject.title !== primaryProject?.title
        ? `Outline stretch milestone: "${secondaryProject.title}"`
        : "Add benchmark charts, test results, and clean README walkthrough",
      "Publish demo screenshots and articulate technical trade-offs clearly",
    ],
    resources: [
      {
        title: primaryProject?.title ?? `${career.title} Capstone Project`,
        type: "Project",
        provider: "Portfolio Milestone",
        duration: "3 weeks",
      },
      ...(secondaryProject && secondaryProject.title !== primaryProject?.title
        ? [
            {
              title: secondaryProject.title,
              type: "Project" as const,
              provider: "Stretch Portfolio Build",
              duration: "2 weeks",
            },
          ]
        : []),
    ],
    assignment: `Deliver a complete GitHub-ready project with architecture diagram, setup instructions, and recorded 2-minute walkthrough.`,
    completionCriteria: "Project runs reliably, covers core skills, and is presentation-ready.",
  };

  const stage5: RoadmapMilestone = {
    id: `${career.id}-m5-career-prep`,
    stage: "Career Preparation",
    title: `Placement & Interview Readiness for ${career.title}`,
    description: `Convert your skills and projects into strong internship and placement outcomes with targeted interview preparation.`,
    requiredSkills: ["Resume Storytelling", "Technical Interviews", "System/Design Defense"],
    estimatedWeeks: 3,
    objectives: [
      "Tailor resume bullet points with quantified project outcomes",
      `Practice mock technical interviews covering ${career.academicSubjects.slice(0, 2).join(" & ")}`,
      "Prepare crisp walkthroughs explaining why you chose key trade-offs",
    ],
    resources: [
      {
        title: `${career.title} Interview Prep Checklist`,
        type: "Tutorial",
        provider: "Static Guidance Playbook",
        duration: "2 weeks",
      },
      {
        title: firstCert,
        type: "Certification",
        provider: "Optional Credential",
        duration: "Self-paced",
      },
    ],
    assignment: "Export your personalized PDF Career Report and rehearse a 90-second career pitch backed by your top project.",
    completionCriteria: "Resume updated, 3 mock sessions completed, and target role applications ready.",
  };

  return [stage1, stage2, stage3, stage4, stage5];
}
