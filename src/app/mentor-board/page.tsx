"use client";

import { useEffect, useMemo, useState } from "react";
import { MessageSquarePlus, MessagesSquare, ThumbsUp, UserCheck } from "lucide-react";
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
import {
  INITIAL_MENTOR_THREADS,
  MENTOR_SIMULATED_REPLIES,
  type MentorThread,
} from "@/data/presentation-features";
import { useCareerApp } from "@/context/career-context";
import { safeStorage } from "@/lib/utils";

const BOARD_STORAGE_KEY = "compass-crew:mentor-board:v1";

export default function MentorBoardPage() {
  const { profile } = useCareerApp();
  const [threads, setThreads] = useState<MentorThread[]>([...INITIAL_MENTOR_THREADS]);
  const [topicFilter, setTopicFilter] = useState<"ALL" | MentorThread["topic"]>("ALL");
  const [upvotedIds, setUpvotedIds] = useState<string[]>([]);

  const [newTitle, setNewTitle] = useState("");
  const [newBody, setNewBody] = useState("");
  const [newTopic, setNewTopic] = useState<MentorThread["topic"]>("Placements");
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const saved = safeStorage.get<MentorThread[] | null>(BOARD_STORAGE_KEY, null);
    if (Array.isArray(saved) && saved.length > 0) {
      setThreads(saved);
    }
  }, []);

  const persist = (next: MentorThread[]) => {
    setThreads(next);
    safeStorage.set(BOARD_STORAGE_KEY, next);
  };

  const filtered = useMemo(() => {
    return threads.filter((t) => topicFilter === "ALL" || t.topic === topicFilter);
  }, [threads, topicFilter]);

  const handleUpvote = (id: string) => {
    const already = upvotedIds.includes(id);
    setUpvotedIds((prev) =>
      already ? prev.filter((x) => x !== id) : [...prev, id],
    );
    persist(
      threads.map((t) =>
        t.id === id ? { ...t, upvotes: t.upvotes + (already ? -1 : 1) } : t,
      ),
    );
  };

  const handlePostQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    const thread: MentorThread = {
      id: `m-${Date.now()}`,
      title: newTitle.trim(),
      question: newBody.trim(),
      topic: newTopic,
      askedBy: `${profile.fullName}, ${profile.branch} Sem ${profile.semester}`,
      upvotes: 1,
      timestamp: "Just now",
      replies: [
        {
          id: `r-${Date.now()}`,
          author: "Alumni Mentor Bot (Simulated)",
          role: `${newTopic} Senior Advisor`,
          batch: "Compass Crew Network",
          body: MENTOR_SIMULATED_REPLIES[newTopic],
          timestamp: "Just now",
        },
      ],
    };
    persist([thread, ...threads]);
    setNewTitle("");
    setNewBody("");
    setShowForm(false);
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="Feature 6 of 6 · Learn from seniors and alumni"
          title="Ask a Mentor Board"
          description="Post career, project, resume, or placement questions. Read senior alumni answers and share wisdom with every student."
          actions={
            <Button
              variant="primary"
              leftIcon={<MessageSquarePlus className="h-4 w-4" />}
              onClick={() => setShowForm((v) => !v)}
            >
              {showForm ? "Cancel" : "Ask a Question"}
            </Button>
          }
        />

        {showForm && (
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>Post Your Question</CardTitle>
              <CardDescription>
                Everyone on the board can learn from the mentor response (simulated senior advice included immediately).
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handlePostQuestion} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="sm:col-span-2">
                    <Input
                      label="Question Title"
                      placeholder="e.g., How should I start my first VLSI project?"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      required
                    />
                  </div>
                  <Select
                    label="Topic"
                    value={newTopic}
                    onChange={(e) => setNewTopic(e.target.value as MentorThread["topic"])}
                    options={[
                      { value: "IT", label: "IT & Software" },
                      { value: "ECE", label: "ECE & Hardware" },
                      { value: "Placements", label: "Placements" },
                      { value: "Projects", label: "Projects & GitHub" },
                      { value: "Resume", label: "Resume & Interviews" },
                    ]}
                  />
                </div>
                <textarea
                  rows={3}
                  required
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  placeholder="Share context about your branch, semester, or goal..."
                  className="w-full rounded-[var(--radius-lg)] border border-[var(--border-control)] bg-[var(--surface-subtle)] p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:border-[var(--border-brand)] focus-visible:outline-none"
                />
                <div className="flex justify-end">
                  <Button type="submit" variant="primary" leftIcon={<MessagesSquare className="h-4 w-4" />}>
                    Post to Board
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <div className="flex flex-wrap gap-2">
          {(["ALL", "IT", "ECE", "Placements", "Projects", "Resume"] as const).map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setTopicFilter(topic)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                topicFilter === topic
                  ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-white"
                  : "border-[var(--border-subtle)] bg-[var(--surface-default)] text-[var(--text-secondary)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              {topic === "ALL" ? "All Topics" : topic}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filtered.map((thread) => {
            const liked = upvotedIds.includes(thread.id);
            return (
              <Card key={thread.id}>
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge
                          tone={thread.topic === "ECE" ? "cyan" : thread.topic === "IT" ? "primary" : "violet"}
                          size="sm"
                        >
                          {thread.topic}
                        </Badge>
                        <span className="text-xs text-[var(--text-muted)]">
                          {thread.askedBy} · {thread.timestamp}
                        </span>
                      </div>
                      <CardTitle className="mt-2 text-lg">{thread.title}</CardTitle>
                      <CardDescription className="mt-1">{thread.question}</CardDescription>
                    </div>
                    <Button
                      size="sm"
                      variant={liked ? "subtle" : "secondary"}
                      leftIcon={<ThumbsUp className="h-3.5 w-3.5" />}
                      onClick={() => handleUpvote(thread.id)}
                    >
                      {thread.upvotes}
                    </Button>
                  </div>
                </CardHeader>

                <CardContent className="space-y-2.5 border-t border-[var(--border-subtle)] pt-4">
                  {thread.replies.map((reply) => (
                    <div
                      key={reply.id}
                      className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-4"
                    >
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <UserCheck className="h-4 w-4 text-[var(--accent-cyan)]" />
                        <span className="font-semibold text-[var(--text-primary)]">{reply.author}</span>
                        <span className="text-[var(--text-muted)]">
                          {reply.role} · {reply.batch}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {reply.body}
                      </p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
