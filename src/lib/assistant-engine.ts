import {
  type CareerRecommendation,
  type RoadmapMilestone,
  type StudentProfile,
} from "@/types";
import { CAREERS_CATALOG } from "@/data";
import { ASSISTANT_SUGGESTIONS } from "@/lib/constants";

export interface AssistantContext {
  profile: StudentProfile;
  recommendations: CareerRecommendation[];
  selectedRecommendation: CareerRecommendation;
  roadmap: RoadmapMilestone[];
  completedMilestoneIds: string[];
}

export interface AssistantReply {
  content: string;
  intent: string;
  suggestions: string[];
}

/**
 * Deterministic, rule-based local career guidance assistant.
 * Uses zero external APIs — derives every response directly from live client-side state.
 */
export function generateLocalAssistantReply(
  query: string,
  ctx: AssistantContext,
): AssistantReply {
  const q = query.trim().toLowerCase();
  const { profile, recommendations, selectedRecommendation, roadmap, completedMilestoneIds } = ctx;
  const top3 = recommendations.slice(0, 3);
  const topCareer = top3[0];
  const coreGaps = selectedRecommendation.skillGaps.filter(
    (gap) => !gap.isPreferred && gap.status !== "Strong",
  );

  // 1. Greeting
  if (/^(hi|hello|hey|good morning|good evening|help)\b/.test(q)) {
    return {
      intent: "greeting",
      content: `Hi **${profile.fullName}**! I'm your simulated local Career Guidance Assistant analyzing your **${profile.branch} (Semester ${profile.semester})** profile.\n\nRight now your top match is **${topCareer?.career.title ?? "Software Engineer"} (${topCareer?.score ?? 0}% fit)**. What would you like to explore?`,
      suggestions: [...ASSISTANT_SUGGESTIONS.slice(0, 3)],
    };
  }

  // 2. Specific career lookup (e.g., "How can I become an AI Engineer?" or "tell me about VLSI")
  const matchedCareer = CAREERS_CATALOG.find(
    (c) =>
      q.includes(c.title.toLowerCase()) ||
      (c.id === "ai-engineer" && /\bai engineer\b/.test(q)) ||
      (c.id === "ml-engineer" && /\bml engineer\b/.test(q)) ||
      (c.id === "vlsi-design-engineer" && /\bvlsi\b/.test(q)) ||
      (c.id === "embedded-systems-engineer" && /\bembedded\b/.test(q)) ||
      (c.id === "iot-engineer" && /\biot\b/.test(q)) ||
      (c.id === "full-stack-developer" && /\bfull[- ]?stack\b/.test(q)) ||
      (c.id === "cybersecurity-analyst" && /\bcyber/.test(q)) ||
      (c.id === "devops-engineer" && /\bdevops\b/.test(q)) ||
      (c.id === "fpga-engineer" && /\bfpga\b/.test(q)) ||
      (c.id === "robotics-engineer" && /\brobot/.test(q)),
  );

  if (
    matchedCareer &&
    (q.includes("become") ||
      q.includes("how") ||
      q.includes("about") ||
      q.includes("prepare") ||
      q.includes("tell me"))
  ) {
    const rec = recommendations.find((r) => r.career.id === matchedCareer.id);
    const missingNames = rec?.missingSkills.slice(0, 3).map((s) => s.name) ?? [];
    const matchedNames = rec?.matchedSkills.slice(0, 3).map((s) => s.name) ?? [];
    const certs = matchedCareer.recommendedCertifications.slice(0, 2);
    return {
      intent: `career_guide:${matchedCareer.id}`,
      content: `### Roadmap to **${matchedCareer.title}** (${rec?.score ?? 0}% current fit)\n\n${matchedCareer.description}\n\n- **Already matched:** ${matchedNames.length > 0 ? matchedNames.join(", ") : "Start building core skills"}\n- **Priority gaps to close:** ${missingNames.length > 0 ? missingNames.join(", ") : "No missing core skills — focus on projects & depth"}\n- **Starter projects:** ${matchedCareer.suggestedProjects.map((p) => p.title).join(", ")}\n- **Suggested certifications:** ${certs.join(" · ")}\n\nVisit **Learning Roadmap** or **Skill Gap Analyzer** and select **${matchedCareer.title}** for your full step-by-step plan.`,
      suggestions: [
        "What skills should I learn next?",
        "What projects should I build?",
        "Which certifications should I pursue?",
      ],
    };
  }

  // 3. Best career / recommendation match
  if (
    q.includes("best") ||
    q.includes("suited") ||
    q.includes("recommend") ||
    q.includes("which career") ||
    q.includes("top match")
  ) {
    const lines = top3.map(
      (r, idx) =>
        `${idx + 1}. **${r.career.title}** (${r.career.branch}) — **${r.score}% fit** (${r.suitability})\n   _${r.matchReasons[0] ?? r.career.description}_`,
    );
    return {
      intent: "top_recommendations",
      content: `Based on our weighted 40/20/20/10/10 scoring engine for **${profile.fullName}**, here are your top 3 matches:\n\n${lines.join("\n\n")}\n\nYour strongest driver for **${topCareer?.career.title}** is **${topCareer?.breakdown.technicalSkills}/40** from technical skills and **${topCareer?.breakdown.academicAlignment}/20** from academic alignment.`,
      suggestions: [
        "What skills should I learn next?",
        "Which ECE careers match my profile?",
        "How can I improve my placement readiness?",
      ],
    };
  }

  // 4. ECE careers specifically
  if (q.includes("ece") || q.includes("hardware") || q.includes("semiconductor") || q.includes("core")) {
    const eceTop = recommendations.filter((r) => r.career.branch === "ECE").slice(0, 3);
    const lines = eceTop.map(
      (r, idx) => `${idx + 1}. **${r.career.title}** — **${r.score}% fit** (${r.career.category})`,
    );
    return {
      intent: "ece_recommendations",
      content: `Here are your top **ECE & Hardware** career matches calculated from your current profile:\n\n${lines.join("\n")}\n\nTo boost your ECE core score further, strengthen **${eceTop[0]?.missingSkills[0]?.name ?? "Verilog & VLSI"}** and showcase a hardware bring-up or firmware project.`,
      suggestions: [
        "What projects should I build?",
        "Which certifications should I pursue?",
        "How can I become an AI Engineer?",
      ],
    };
  }

  // 5. Missing skills / what to learn next
  if (
    q.includes("skill") ||
    q.includes("learn next") ||
    q.includes("gap") ||
    q.includes("missing") ||
    q.includes("improve") && !q.includes("placement")
  ) {
    if (coreGaps.length === 0) {
      return {
        intent: "skill_gaps",
        content: `Great work! For **${selectedRecommendation.career.title}**, you currently meet or exceed every core required skill benchmark.\n\nFocus next on preferred differentiators (${selectedRecommendation.career.preferredSkillIds.slice(0, 3).join(", ")}) and shipping an end-to-end portfolio project.`,
        suggestions: [
          "What projects should I build?",
          "How can I improve my placement readiness?",
        ],
      };
    }

    const gapLines = coreGaps
      .slice(0, 4)
      .map(
        (g, idx) =>
          `${idx + 1}. **${g.skillName}** — ${g.currentScore}% → **${g.requiredScore}%** (${g.priority} priority)\n   _${g.recommendedAction}_`,
      );
    return {
      intent: "skill_gaps",
      content: `For your selected target role **${selectedRecommendation.career.title}**, these are your highest-priority skill gaps:\n\n${gapLines.join("\n\n")}\n\nTip: Mark these as **Improving** inside the **Skill Gap Analyzer** to track progress locally.`,
      suggestions: [
        "Show my learning roadmap progress",
        "What projects should I build?",
        "Which certifications should I pursue?",
      ],
    };
  }

  // 6. Learning roadmap progress
  if (q.includes("roadmap") || q.includes("milestone") || q.includes("plan") || q.includes("progress")) {
    const done = roadmap.filter((m) => completedMilestoneIds.includes(m.id)).length;
    const nextMilestone = roadmap.find((m) => !completedMilestoneIds.includes(m.id));
    const pct = roadmap.length > 0 ? Math.round((done / roadmap.length) * 100) : 0;

    return {
      intent: "roadmap_status",
      content: `Your **${selectedRecommendation.career.title}** roadmap is **${pct}% complete** (${done}/${roadmap.length} milestones finished).\n\n${
        nextMilestone
          ? `**Recommended Next Milestone (${nextMilestone.stage}):** ${nextMilestone.title} (~${nextMilestone.estimatedWeeks} weeks)\n${nextMilestone.description}`
          : "You've completed every milestone for this role! Consider exporting your PDF report or exploring a secondary career path."
      }`,
      suggestions: [
        "What skills should I learn next?",
        "What projects should I build?",
        "How can I improve my placement readiness?",
      ],
    };
  }

  // 7. Projects
  if (q.includes("project") || q.includes("portfolio") || q.includes("build")) {
    const projects = selectedRecommendation.career.suggestedProjects;
    const lines = projects.map(
      (p, idx) =>
        `${idx + 1}. **${p.title}** (${p.difficulty})\n   ${p.description}\n   _Skills: ${p.skills.join(", ")}_`,
    );
    return {
      intent: "project_suggestions",
      content: `Recommended portfolio projects tailored for **${selectedRecommendation.career.title}**:\n\n${lines.join("\n\n")}\n\nYou currently have **${profile.projects.length}** project(s) recorded on your profile. Adding one directly aligned with your target role improves the Project & Certification component (10%) of your career fit score.`,
      suggestions: [
        "Which certifications should I pursue?",
        "How can I improve my placement readiness?",
        "Show my learning roadmap progress",
      ],
    };
  }

  // 8. Certifications
  if (q.includes("certif") || q.includes("course") || q.includes("credential")) {
    const certs = selectedRecommendation.career.recommendedCertifications;
    return {
      intent: "certifications",
      content: `Top recommended certifications for **${selectedRecommendation.career.title}** (curated static references):\n\n${certs.map((c, idx) => `${idx + 1}. **${c}**`).join("\n")}\n\nYou currently list **${profile.certifications.length}** certification(s). Pair any credential with a hands-on GitHub project so interviewers see applied depth.`,
      suggestions: [
        "What projects should I build?",
        "How can I improve my placement readiness?",
      ],
    };
  }

  // 9. Placement readiness
  if (q.includes("placement") || q.includes("interview") || q.includes("resume") || q.includes("readiness") || q.includes("job")) {
    const done = roadmap.filter((m) => completedMilestoneIds.includes(m.id)).length;
    const pct = roadmap.length > 0 ? Math.round((done / roadmap.length) * 100) : 0;
    const topGap = coreGaps[0]?.skillName ?? "advanced system design";
    return {
      intent: "placement_readiness",
      content: `Here is your personalized **Placement Readiness Action Plan** for **${selectedRecommendation.career.title}** (${selectedRecommendation.score}% match):\n\n1. **Close your top skill gap:** Prioritize **${topGap}** this month.\n2. **Advance your roadmap:** Currently at **${pct}%** (${done}/${roadmap.length} milestones).\n3. **Strengthen academic storytelling:** Highlight your strengths in **${profile.subjectStrengths.slice(0, 2).join(" & ") || "core subjects"}** (CGPA: **${profile.cgpa}**).\n4. **Export your summary:** Generate your PDF report in **Career Report** before mock interviews.`,
      suggestions: [
        "What skills should I learn next?",
        "What projects should I build?",
        "Which career is best suited to my skills?",
      ],
    };
  }

  // 10. IT careers specifically
  if (q.includes("it ") || q.includes("software") || q.includes("coding")) {
    const itTop = recommendations.filter((r) => r.career.branch === "IT").slice(0, 3);
    const lines = itTop.map(
      (r, idx) => `${idx + 1}. **${r.career.title}** — **${r.score}% fit** (${r.career.category})`,
    );
    return {
      intent: "it_recommendations",
      content: `Here are your top **IT & Software** career matches:\n\n${lines.join("\n")}\n\nOpen **Career Recommendations** to compare these side-by-side against your ECE options.`,
      suggestions: [
        "Which ECE careers match my profile?",
        "What skills should I learn next?",
      ],
    };
  }

  // Fallback
  return {
    intent: "fallback",
    content: `I'm a **local rule-based career assistant**, so I answer best when asked about your profile, matches, skill gaps, roadmap, projects, certifications, or specific IT/ECE roles.\n\nRight now your top match is **${topCareer?.career.title ?? "Software Engineer"} (${topCareer?.score ?? 0}%)** and your active target role is **${selectedRecommendation.career.title}**. Try one of the prompts below:`,
    suggestions: [...ASSISTANT_SUGGESTIONS.slice(0, 4)],
  };
}
