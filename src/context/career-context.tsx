"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  type AppNotification,
  type CareerAppState,
  type CareerRecommendation,
  type ChatMessage,
  type RoadmapMilestone,
  type StudentProfile,
  type ThemeMode,
} from "@/types";
import {
  DEMO_STUDENT_PROFILE,
  INITIAL_CHAT_HISTORY,
  INITIAL_NOTIFICATIONS,
} from "@/data";
import { APP_CONFIG } from "@/lib/constants";
import { safeStorage } from "@/lib/utils";
import {
  calculateProfileCompletion,
  computeAllRecommendations,
  computeReadinessScore,
} from "@/lib/recommendation-engine";
import { generatePersonalizedRoadmap } from "@/lib/roadmap-generator";
import { generateLocalAssistantReply } from "@/lib/assistant-engine";

function createDefaultState(): CareerAppState {
  return {
    profile: DEMO_STUDENT_PROFILE,
    selectedCareerId: "ai-engineer",
    comparedCareerIds: ["ai-engineer", "embedded-systems-engineer"],
    improvingSkillIds: ["sql", "verilog"],
    completedMilestoneIds: [],
    chatHistory: INITIAL_CHAT_HISTORY,
    notifications: INITIAL_NOTIFICATIONS,
    theme: "light",
  };
}

function isValidProfile(value: unknown): value is StudentProfile {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Partial<StudentProfile>;
  return (
    typeof candidate.fullName === "string" &&
    (candidate.branch === "IT" || candidate.branch === "ECE") &&
    Array.isArray(candidate.skills) &&
    Array.isArray(candidate.interests) &&
    Array.isArray(candidate.projects) &&
    Array.isArray(candidate.certifications) &&
    typeof candidate.aptitude === "object" &&
    candidate.aptitude !== null
  );
}

function sanitizeStoredState(raw: unknown): CareerAppState {
  const defaults = createDefaultState();
  if (!raw || typeof raw !== "object") return defaults;
  const parsed = raw as Partial<CareerAppState>;

  return {
    profile: isValidProfile(parsed.profile) ? parsed.profile : defaults.profile,
    selectedCareerId:
      typeof parsed.selectedCareerId === "string" && parsed.selectedCareerId.length > 0
        ? parsed.selectedCareerId
        : defaults.selectedCareerId,
    comparedCareerIds: Array.isArray(parsed.comparedCareerIds)
      ? parsed.comparedCareerIds.filter((id): id is string => typeof id === "string").slice(0, 3)
      : defaults.comparedCareerIds,
    improvingSkillIds: Array.isArray(parsed.improvingSkillIds)
      ? parsed.improvingSkillIds.filter((id): id is string => typeof id === "string")
      : defaults.improvingSkillIds,
    completedMilestoneIds: Array.isArray(parsed.completedMilestoneIds)
      ? parsed.completedMilestoneIds.filter((id): id is string => typeof id === "string")
      : defaults.completedMilestoneIds,
    chatHistory:
      Array.isArray(parsed.chatHistory) && parsed.chatHistory.length > 0
        ? (parsed.chatHistory as ChatMessage[])
        : defaults.chatHistory,
    notifications:
      Array.isArray(parsed.notifications) && parsed.notifications.length > 0
        ? (parsed.notifications as AppNotification[])
        : defaults.notifications,
    theme: parsed.theme === "dark" ? "dark" : "light",
  };
}

export interface CareerContextValue {
  hydrated: boolean;
  state: CareerAppState;
  profile: StudentProfile;
  recommendations: CareerRecommendation[];
  selectedRecommendation: CareerRecommendation;
  roadmap: RoadmapMilestone[];
  profileCompletion: number;
  roadmapCompletion: number;
  readinessScore: number;
  unreadNotificationsCount: number;
  updateProfile: (next: StudentProfile) => void;
  setSelectedCareer: (careerId: string) => void;
  toggleComparedCareer: (careerId: string) => void;
  clearComparedCareers: () => void;
  toggleImprovingSkill: (skillId: string) => void;
  toggleMilestoneComplete: (milestoneId: string) => void;
  sendAssistantMessage: (text: string) => void;
  clearChatHistory: () => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  resetDemoData: () => void;
  exportStateJson: () => string;
  importStateJson: (jsonText: string) => { ok: boolean; message: string };
}

const CareerContext = createContext<CareerContextValue | null>(null);

export function CareerProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CareerAppState>(createDefaultState);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted state safely on the client only to avoid SSR mismatches
  useEffect(() => {
    const stored = safeStorage.get<unknown>(APP_CONFIG.storageKey, null);
    if (stored) {
      setState(sanitizeStoredState(stored));
    }
    setHydrated(true);
  }, []);

  // Persist changes back to localStorage
  useEffect(() => {
    if (!hydrated) return;
    safeStorage.set(APP_CONFIG.storageKey, state);
  }, [state, hydrated]);

  // Apply theme attribute to root <html> element
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", state.theme);
    document.documentElement.style.colorScheme = state.theme;
  }, [state.theme]);

  const recommendations = useMemo(
    () => computeAllRecommendations(state.profile),
    [state.profile],
  );

  const selectedRecommendation = useMemo(() => {
    const found = recommendations.find((r) => r.career.id === state.selectedCareerId);
    return found ?? recommendations[0]!;
  }, [recommendations, state.selectedCareerId]);

  const roadmap = useMemo(
    () => generatePersonalizedRoadmap(selectedRecommendation),
    [selectedRecommendation],
  );

  const profileCompletion = useMemo(
    () => calculateProfileCompletion(state.profile),
    [state.profile],
  );

  const roadmapCompletion = useMemo(() => {
    if (roadmap.length === 0) return 0;
    const completed = roadmap.filter((m) =>
      state.completedMilestoneIds.includes(m.id),
    ).length;
    return Math.round((completed / roadmap.length) * 100);
  }, [roadmap, state.completedMilestoneIds]);

  const readinessScore = useMemo(
    () => computeReadinessScore(state.profile, recommendations, roadmapCompletion),
    [state.profile, recommendations, roadmapCompletion],
  );

  const unreadNotificationsCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications],
  );

  const updateProfile = useCallback((next: StudentProfile) => {
    const nextRecs = computeAllRecommendations(next);
    const bestId = nextRecs[0]?.career.id ?? "ai-engineer";
    setState((prev) => ({
      ...prev,
      profile: {
        ...next,
        completedOnboarding: true,
        isDemoProfile: false,
        updatedAt: new Date().toISOString(),
      },
      selectedCareerId: bestId,
      notifications: [
        {
          id: `notif-${Date.now()}`,
          title: "Profile updated",
          description: `Recommendations recalculated for ${next.fullName} (${next.branch}). Top match: ${nextRecs[0]?.career.title ?? "Updated"}.`,
          timestamp: "Just now",
          read: false,
          href: "/career-recommendations",
        },
        ...prev.notifications.slice(0, 7),
      ],
    }));
  }, []);

  const setSelectedCareer = useCallback((careerId: string) => {
    setState((prev) => ({ ...prev, selectedCareerId: careerId }));
  }, []);

  const toggleComparedCareer = useCallback((careerId: string) => {
    setState((prev) => {
      const exists = prev.comparedCareerIds.includes(careerId);
      if (exists) {
        return {
          ...prev,
          comparedCareerIds: prev.comparedCareerIds.filter((id) => id !== careerId),
        };
      }
      if (prev.comparedCareerIds.length >= 3) {
        return {
          ...prev,
          comparedCareerIds: [...prev.comparedCareerIds.slice(1), careerId],
        };
      }
      return {
        ...prev,
        comparedCareerIds: [...prev.comparedCareerIds, careerId],
      };
    });
  }, []);

  const clearComparedCareers = useCallback(() => {
    setState((prev) => ({ ...prev, comparedCareerIds: [] }));
  }, []);

  const toggleImprovingSkill = useCallback((skillId: string) => {
    setState((prev) => {
      const exists = prev.improvingSkillIds.includes(skillId);
      return {
        ...prev,
        improvingSkillIds: exists
          ? prev.improvingSkillIds.filter((id) => id !== skillId)
          : [...prev.improvingSkillIds, skillId],
      };
    });
  }, []);

  const toggleMilestoneComplete = useCallback((milestoneId: string) => {
    setState((prev) => {
      const exists = prev.completedMilestoneIds.includes(milestoneId);
      return {
        ...prev,
        completedMilestoneIds: exists
          ? prev.completedMilestoneIds.filter((id) => id !== milestoneId)
          : [...prev.completedMilestoneIds, milestoneId],
      };
    });
  }, []);

  const sendAssistantMessage = useCallback(
    (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      const userMessage: ChatMessage = {
        id: `msg-u-${Date.now()}`,
        role: "user",
        content: trimmed,
        timestamp: new Date().toISOString(),
      };

      const reply = generateLocalAssistantReply(trimmed, {
        profile: state.profile,
        recommendations,
        selectedRecommendation,
        roadmap,
        completedMilestoneIds: state.completedMilestoneIds,
      });

      const assistantMessage: ChatMessage = {
        id: `msg-a-${Date.now() + 1}`,
        role: "assistant",
        content: reply.content,
        timestamp: new Date().toISOString(),
        intent: reply.intent,
        suggestions: reply.suggestions,
      };

      setState((prev) => ({
        ...prev,
        chatHistory: [...prev.chatHistory, userMessage, assistantMessage],
      }));
    },
    [
      state.profile,
      state.completedMilestoneIds,
      recommendations,
      selectedRecommendation,
      roadmap,
    ],
  );

  const clearChatHistory = useCallback(() => {
    setState((prev) => ({
      ...prev,
      chatHistory: INITIAL_CHAT_HISTORY,
    }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n,
      ),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((prev) => ({ ...prev, theme }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, theme: prev.theme === "light" ? "dark" : "light" }));
  }, []);

  const resetDemoData = useCallback(() => {
    const fresh = createDefaultState();
    setState(fresh);
    safeStorage.set(APP_CONFIG.storageKey, fresh);
  }, []);

  const exportStateJson = useCallback(() => {
    return JSON.stringify(state, null, 2);
  }, [state]);

  const importStateJson = useCallback((jsonText: string) => {
    try {
      const parsed: unknown = JSON.parse(jsonText);
      const next = sanitizeStoredState(parsed);
      setState(next);
      return { ok: true, message: "Backup imported successfully." };
    } catch {
      return { ok: false, message: "Invalid JSON file. Please select a valid backup." };
    }
  }, []);

  const value = useMemo<CareerContextValue>(
    () => ({
      hydrated,
      state,
      profile: state.profile,
      recommendations,
      selectedRecommendation,
      roadmap,
      profileCompletion,
      roadmapCompletion,
      readinessScore,
      unreadNotificationsCount,
      updateProfile,
      setSelectedCareer,
      toggleComparedCareer,
      clearComparedCareers,
      toggleImprovingSkill,
      toggleMilestoneComplete,
      sendAssistantMessage,
      clearChatHistory,
      markNotificationRead,
      markAllNotificationsRead,
      setTheme,
      toggleTheme,
      resetDemoData,
      exportStateJson,
      importStateJson,
    }),
    [
      hydrated,
      state,
      recommendations,
      selectedRecommendation,
      roadmap,
      profileCompletion,
      roadmapCompletion,
      readinessScore,
      unreadNotificationsCount,
      updateProfile,
      setSelectedCareer,
      toggleComparedCareer,
      clearComparedCareers,
      toggleImprovingSkill,
      toggleMilestoneComplete,
      sendAssistantMessage,
      clearChatHistory,
      markNotificationRead,
      markAllNotificationsRead,
      setTheme,
      toggleTheme,
      resetDemoData,
      exportStateJson,
      importStateJson,
    ],
  );

  return <CareerContext.Provider value={value}>{children}</CareerContext.Provider>;
}

export function useCareerApp(): CareerContextValue {
  const ctx = useContext(CareerContext);
  if (!ctx) {
    throw new Error("useCareerApp must be used inside <CareerProvider>.");
  }
  return ctx;
}
