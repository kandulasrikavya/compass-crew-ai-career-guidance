"use client";

import { useState } from "react";
import { Bot, RotateCcw, Send, Sparkles, User } from "lucide-react";
import { DashboardLayout } from "@/components/layout";
import {
  Badge,
  Button,
  Card,
  SectionHeading,
} from "@/components/ui";
import { useCareerApp } from "@/context/career-context";
import { ASSISTANT_SUGGESTIONS } from "@/lib/constants";

export default function AssistantPage() {
  const { state, sendAssistantMessage, clearChatHistory } = useCareerApp();
  const [input, setInput] = useState("");

  const handleSend = (text?: string) => {
    const payload = (text ?? input).trim();
    if (!payload) return;
    sendAssistantMessage(payload);
    setInput("");
  };

  return (
    <DashboardLayout>
      <div className="mx-auto flex max-w-[var(--container-max)] flex-col gap-5 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="100% Local Rule-Based Engine"
          title="Career Guidance Assistant"
          description="Ask questions about your top IT & ECE matches, skill gaps, projects, certifications, or placement roadmap."
          actions={
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={clearChatHistory}
            >
              Reset Chat
            </Button>
          }
        />

        <div className="flex flex-wrap gap-2">
          {ASSISTANT_SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => handleSend(s)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-default)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-brand)] hover:text-[var(--text-brand)]"
            >
              <Sparkles className="h-3 w-3 text-[var(--accent-violet)]" />
              {s}
            </button>
          ))}
        </div>

        <Card padded={false} className="flex flex-col overflow-hidden">
          <div className="max-h-[58vh] space-y-4 overflow-y-auto p-4 sm:p-6">
            {state.chatHistory.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${isUser ? "justify-end" : "justify-start"}`}
                >
                  {!isUser && (
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-primary-soft)] text-[var(--text-brand)]">
                      <Bot className="h-4 w-4" />
                    </span>
                  )}
                  <div
                    className={`max-w-[82%] rounded-[var(--radius-xl)] px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                      isUser
                        ? "bg-[var(--accent-primary)] text-white"
                        : "border border-[var(--border-subtle)] bg-[var(--surface-subtle)] text-[var(--text-primary)]"
                    }`}
                  >
                    {msg.content.replaceAll("**", "")}
                    {msg.intent && !isUser && (
                      <div className="mt-2">
                        <Badge tone="neutral" size="sm">
                          Intent: {msg.intent}
                        </Badge>
                      </div>
                    )}
                  </div>
                  {isUser && (
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent-navy)] text-white">
                      <User className="h-4 w-4" />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex gap-2 border-t border-[var(--border-subtle)] bg-[var(--surface-default)] p-3 sm:p-4"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask e.g. 'What skills should I learn next?'"
              aria-label="Ask a career question"
              className="flex-1 rounded-[var(--radius-lg)] border border-[var(--border-control)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:border-[var(--border-brand)] focus-visible:outline-none"
            />
            <Button type="submit" variant="primary" leftIcon={<Send className="h-4 w-4" />}>
              Send
            </Button>
          </form>
        </Card>
      </div>
    </DashboardLayout>
  );
}
