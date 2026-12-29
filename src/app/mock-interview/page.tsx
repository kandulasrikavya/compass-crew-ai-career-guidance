"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";
import { DashboardLayout } from "@/components/layout";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Progress,
  SectionHeading,
} from "@/components/ui";
import {
  MOCK_INTERVIEW_ROLES,
  type InterviewQuestion,
  type MockInterviewRole,
} from "@/data/presentation-features";

interface BrowserSpeechRecognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<{
    0: { transcript: string };
    isFinal: boolean;
  }>;
}

interface EvaluationResult {
  score: number; // out of 10
  matchedKeywords: string[];
  missingKeywords: string[];
  tip: string;
  sampleAnswer: string;
}

function evaluateAnswer(answer: string, q: InterviewQuestion): EvaluationResult {
  const normalized = answer.toLowerCase().trim();
  const matched = q.keywords.filter((kw) => normalized.includes(kw.toLowerCase()));
  const missing = q.keywords.filter((kw) => !normalized.includes(kw.toLowerCase()));
  const wordCount = normalized.split(/\s+/).filter(Boolean).length;

  let score = 0;
  if (wordCount > 0) {
    const keywordRatio = matched.length / Math.max(1, Math.min(4, q.keywords.length));
    const lengthBonus = Math.min(2, wordCount >= 18 ? 2 : wordCount >= 8 ? 1 : 0);
    score = Math.min(10, Math.max(2, Math.round(keywordRatio * 8 + lengthBonus)));
  }

  const tip =
    score >= 8
      ? "Strong, confident answer! You covered the core technical ideas clearly."
      : score >= 5
        ? `Good start! To push to 9–10/10, include terms like: ${missing.slice(0, 3).join(", ")}. ${q.idealTip}`
        : `Try expanding your answer with concrete technical terms. ${q.idealTip}`;

  return {
    score,
    matchedKeywords: matched,
    missingKeywords: missing.slice(0, 4),
    tip,
    sampleAnswer: q.sampleAnswer,
  };
}

export default function MockInterviewPage() {
  const [role, setRole] = useState<MockInterviewRole>(MOCK_INTERVIEW_ROLES[0]!);
  const [qIndex, setQIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [voiceNote, setVoiceNote] = useState<string>("");

  const recognitionRef = useRef<BrowserSpeechRecognition | null>(null);
  const currentQ = role.questions[qIndex]!;
  const isComplete = scores.length === role.questions.length && evaluation === null;

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      recognitionRef.current?.stop();
    };
  }, []);

  const averageScore = useMemo(() => {
    if (scores.length === 0) return 0;
    return Number((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1));
  }, [scores]);

  const handleSelectRole = (nextRole: MockInterviewRole) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    recognitionRef.current?.stop();
    setListening(false);
    setSpeaking(false);
    setRole(nextRole);
    setQIndex(0);
    setAnswer("");
    setEvaluation(null);
    setScores([]);
    setVoiceNote("");
  };

  const handleSpeakQuestion = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setVoiceNote("Your browser does not support text-to-speech. Please read the question above.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(currentQ.question);
    utterance.rate = 0.96;
    utterance.pitch = 1;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleToggleMic = () => {
    if (typeof window === "undefined") return;

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const w = window as unknown as {
      SpeechRecognition?: new () => BrowserSpeechRecognition;
      webkitSpeechRecognition?: new () => BrowserSpeechRecognition;
    };
    const SpeechRec = w.SpeechRecognition ?? w.webkitSpeechRecognition;

    if (!SpeechRec) {
      setVoiceNote(
        "Voice recognition works best in Chrome or Edge. You can type your answer below anytime!",
      );
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = "en-US";
      rec.continuous = true;
      rec.interimResults = true;
      rec.onresult = (event) => {
        let transcript = "";
        for (let i = 0; i < event.results.length; i += 1) {
          transcript += `${event.results[i]?.[0]?.transcript ?? ""} `;
        }
        setAnswer(transcript.trim());
      };
      rec.onerror = () => {
        setListening(false);
        setVoiceNote("Microphone stopped or permission denied. You can also type your answer.");
      };
      rec.onend = () => {
        setListening(false);
      };
      recognitionRef.current = rec;
      rec.start();
      setListening(true);
      setVoiceNote("Listening… speak your answer clearly, then click Stop & Score.");
    } catch {
      setListening(false);
      setVoiceNote("Could not start microphone. Please type your answer below.");
    }
  };

  const handleScoreAnswer = () => {
    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
    }
    const result = evaluateAnswer(answer, currentQ);
    setEvaluation(result);
    setVoiceNote("");
  };

  const handleNextQuestion = () => {
    if (!evaluation) return;
    setScores((prev) => [...prev, evaluation.score]);
    setEvaluation(null);
    setAnswer("");
    if (qIndex + 1 < role.questions.length) {
      setQIndex((i) => i + 1);
    }
  };

  return (
    <DashboardLayout>
      <div className="mx-auto max-w-[var(--container-max)] space-y-6 p-4 sm:p-6 lg:p-8">
        <SectionHeading
          eyebrow="LIVE DEMO FEATURE · Slides 5 & 6"
          title="Voice-Based AI Mock Interview"
          description="Practise aloud using browser speech features (with typing fallback) and get an instant score out of 10 and coaching tip for every answer."
          actions={
            <Badge tone="cyan" size="md" dot>
              Browser Speech + Keyword Scoring
            </Badge>
          }
        />

        {/* 4-Step Banner matching Slide 6 */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { n: "01", t: "Choose a role", d: "AI/ML, Cloud, VLSI, or Embedded / IoT" },
            { n: "02", t: "Listen", d: "The page reads each question aloud" },
            { n: "03", t: "Answer", d: "Speak or type your response" },
            { n: "04", t: "Get feedback", d: "Score out of 10 and a tip" },
          ].map((step) => (
            <Card key={step.n} padded={false} className="p-4">
              <p className="text-xs font-bold text-[var(--accent-violet)]">{step.n}</p>
              <p className="mt-1 text-sm font-semibold">{step.t}</p>
              <p className="mt-0.5 text-xs text-[var(--text-muted)]">{step.d}</p>
            </Card>
          ))}
        </div>

        {/* Role Picker */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MOCK_INTERVIEW_ROLES.map((r) => {
            const active = r.id === role.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSelectRole(r)}
                className={`rounded-[var(--radius-xl)] border p-4 text-left transition-all ${
                  active
                    ? "border-[var(--border-brand)] bg-[var(--accent-primary-soft)] shadow-[var(--shadow-sm)]"
                    : "border-[var(--border-subtle)] bg-[var(--surface-default)] hover:bg-[var(--surface-subtle)]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {r.label}
                  </span>
                  <Badge tone={r.branch === "IT" ? "primary" : "cyan"} size="sm">
                    {r.branch}
                  </Badge>
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{r.description}</p>
              </button>
            );
          })}
        </div>

        {/* Main Interview Stage */}
        {!isComplete ? (
          <Card variant="elevated" className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <Badge tone="violet" size="sm">
                  {role.label} · Question {qIndex + 1} of {role.questions.length}
                </Badge>
              </div>
              <Progress
                value={((qIndex + (evaluation ? 1 : 0)) / role.questions.length) * 100}
                tone="violet"
                size="sm"
                className="w-40"
              />
            </div>

            <div className="rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--surface-navy)] p-5 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--palette-cyan-200)]">
                Interviewer Question
              </p>
              <p className="mt-2 text-lg font-medium leading-relaxed sm:text-xl">
                &ldquo;{currentQ.question}&rdquo;
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Button
                  size="sm"
                  variant="primary"
                  leftIcon={<Volume2 className="h-4 w-4" />}
                  onClick={handleSpeakQuestion}
                >
                  {speaking ? "Reading Aloud…" : "Read Question Aloud"}
                </Button>
                <Button
                  size="sm"
                  variant={listening ? "danger" : "secondary"}
                  leftIcon={listening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  onClick={handleToggleMic}
                >
                  {listening ? "Stop Microphone" : "Speak Answer (Mic)"}
                </Button>
              </div>
            </div>

            {voiceNote && (
              <p className="rounded-[var(--radius-md)] bg-[var(--accent-cyan-soft)] px-3 py-2 text-xs text-[var(--text-accent-cyan)]">
                {voiceNote}
              </p>
            )}

            <div className="space-y-2">
              <label
                htmlFor="mock-interview-answer"
                className="text-sm font-medium text-[var(--text-primary)]"
              >
                Your Answer (speak via microphone or type here)
              </label>
              <textarea
                id="mock-interview-answer"
                rows={4}
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Example: Overfitting happens when a model memorizes training data and fails to generalize..."
                className="w-full rounded-[var(--radius-lg)] border border-[var(--border-control)] bg-[var(--surface-default)] p-3.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus-visible:border-[var(--border-brand)] focus-visible:outline-none"
              />
            </div>

            {!evaluation ? (
              <div className="flex flex-wrap justify-between gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setAnswer(currentQ.sampleAnswer)}
                >
                  Fill Sample Answer (Demo)
                </Button>
                <Button
                  variant="primary"
                  disabled={!answer.trim()}
                  leftIcon={<Sparkles className="h-4 w-4" />}
                  onClick={handleScoreAnswer}
                >
                  Evaluate My Answer
                </Button>
              </div>
            ) : (
              <div className="space-y-4 rounded-[var(--radius-xl)] border border-[var(--border-subtle)] bg-[var(--surface-subtle)] p-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <Badge
                      tone={evaluation.score >= 8 ? "success" : evaluation.score >= 5 ? "primary" : "warning"}
                      size="sm"
                    >
                      Feedback Ready
                    </Badge>
                    <h3 className="mt-1 text-lg font-semibold">
                      Score: {evaluation.score} / 10
                    </h3>
                  </div>
                  <div className="w-40">
                    <Progress
                      value={evaluation.score * 10}
                      tone={evaluation.score >= 8 ? "success" : "primary"}
                      showValue
                    />
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-default)] p-3.5 text-sm">
                  <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-primary)]" />
                  <p className="text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Tip:</strong> {evaluation.tip}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  <div>
                    <p className="font-semibold text-[var(--status-success)]">Keywords Hit</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {evaluation.matchedKeywords.length > 0 ? (
                        evaluation.matchedKeywords.map((kw) => (
                          <Badge key={kw} tone="success" size="sm">
                            {kw}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-[var(--text-muted)]">None detected yet</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--status-warning)]">Concepts to Add</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {evaluation.missingKeywords.map((kw) => (
                        <Badge key={kw} tone="warning" size="sm">
                          {kw}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[var(--text-muted)]">
                  <strong>Model Answer:</strong> {evaluation.sampleAnswer}
                </p>

                <div className="flex justify-end">
                  <Button
                    variant="primary"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                    onClick={handleNextQuestion}
                  >
                    {qIndex + 1 < role.questions.length ? "Next Question" : "Finish Session"}
                  </Button>
                </div>
              </div>
            )}
          </Card>
        ) : (
          <Card variant="elevated" className="space-y-4">
            <CardHeader>
              <Badge tone="success" size="sm" icon={<CheckCircle2 className="h-3.5 w-3.5" />}>
                Interview Complete
              </Badge>
              <CardTitle className="mt-2 text-2xl">
                Average Score: {averageScore} / 10
              </CardTitle>
              <CardDescription>
                Role: {role.label} · Next step in roadmap: plug in an LLM API for dynamic follow-up questions.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {scores.map((s, idx) => (
                <Badge key={idx} tone={s >= 8 ? "success" : "primary"} size="md">
                  Q{idx + 1}: {s}/10
                </Badge>
              ))}
            </CardContent>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="primary"
                leftIcon={<RotateCcw className="h-4 w-4" />}
                onClick={() => handleSelectRole(role)}
              >
                Practice {role.label} Again
              </Button>
              <Button
                variant="secondary"
                onClick={() =>
                  handleSelectRole(
                    MOCK_INTERVIEW_ROLES[
                      (MOCK_INTERVIEW_ROLES.findIndex((r) => r.id === role.id) + 1) %
                        MOCK_INTERVIEW_ROLES.length
                    ]!,
                  )
                }
              >
                Try Next Role
              </Button>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
