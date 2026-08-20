"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Challenge, ValidationResult, AIResponse } from "@/types";
import { Badge } from "../shared/Badge";
import { Button } from "../shared/Button";
import { Card } from "../shared/Card";
import {
  ArrowLeft,
  Flag,
  Lightbulb,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Clock,
  BookOpen,
  Terminal,
  ShieldCheck,
  FileCode,
  RotateCcw,
  ArrowRight,
} from "lucide-react";

interface ChallengeWorkspaceProps {
  challenge: Challenge;
}

export const ChallengeWorkspace: React.FC<ChallengeWorkspaceProps> = ({
  challenge,
}) => {
  const [flagInput, setFlagInput] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationResult, setValidationResult] = useState<ValidationResult | null>(
    null
  );

  // AI Mentor State
  const [isAskingAI, setIsAskingAI] = useState(false);
  const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
  const [activeHintLevel, setActiveHintLevel] = useState<1 | 2 | 3>(1);
  const [mentorMode, setMentorMode] = useState<
    "progressive_hint" | "concept_explanation" | "remediation_explanation" | "post_solve_explanation"
  >("progressive_hint");

  const handleSubmitFlag = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!flagInput.trim()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/challenges/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          challengeId: challenge.id,
          submission: flagInput.trim(),
          userId: "usr_current",
        }),
      });

      const json = await res.json();
      if (json.data) {
        setValidationResult(json.data);
      } else if (json.error) {
        setValidationResult({
          challengeId: challenge.id,
          isValid: false,
          correct: false,
          message: json.error.message || "Invalid submission format.",
          xpEarned: 0,
          attempts: 1,
          completionState: {
            isCompleted: false,
            isAlreadySolved: false,
            currentSolvesCount: challenge.solvesCount,
          },
          nextAction: {
            type: "retry_with_hint",
            label: "Retry with Socratic Hint",
          },
        });
      }
    } catch {
      setValidationResult({
        challengeId: challenge.id,
        isValid: false,
        correct: false,
        message: "Network error occurred while verifying flag.",
        xpEarned: 0,
        attempts: 1,
        completionState: {
          isCompleted: false,
          isAlreadySolved: false,
          currentSolvesCount: challenge.solvesCount,
        },
        nextAction: {
          type: "retry_with_hint",
          label: "Retry with Socratic Hint",
        },
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetry = () => {
    setFlagInput("");
    setValidationResult(null);
    const inputEl = document.getElementById("flag-input");
    if (inputEl) {
      inputEl.focus();
    }
  };

  const handleAskMentor = async (
    mode: "progressive_hint" | "concept_explanation" | "remediation_explanation" | "post_solve_explanation",
    level?: 1 | 2 | 3
  ) => {
    setMentorMode(mode);
    if (level) setActiveHintLevel(level);
    setIsAskingAI(true);
    setAiResponse(null);

    let promptText = `Provide pedagogical cybersecurity mentoring for ${challenge.title}.`;
    if (mode === "progressive_hint") {
      promptText = `Provide level ${level || activeHintLevel} pedagogical hint for ${challenge.title}.`;
    } else if (mode === "concept_explanation") {
      promptText = `Explain the theoretical vulnerability mechanics and attack vectors for ${challenge.title}.`;
    } else if (mode === "remediation_explanation") {
      promptText = `Provide secure coding and architectural defensive remediation advice for ${challenge.title}.`;
    } else if (mode === "post_solve_explanation") {
      promptText = `Provide a post-solve educational debrief and real-world CVE context for ${challenge.title}.`;
    }

    try {
      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contextType: mode,
          challengeId: challenge.id,
          prompt: promptText,
          requestedHintLevel: level || (mode === "progressive_hint" ? activeHintLevel : undefined),
          isSolved: Boolean(validationResult?.correct || validationResult?.isValid),
        }),
      });

      const json = await res.json();
      if (json.data) {
        setAiResponse(json.data);
      }
    } catch {
      // AI Mentor error fallback handled smoothly
    } finally {
      setIsAskingAI(false);
    }
  };

  const isSolved = validationResult?.correct || validationResult?.isValid;

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Link
        href="/challenges"
        className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-arena-lime transition-colors"
        id="btn-back-challenges"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Challenges</span>
      </Link>

      {/* Challenge Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-arena-border pb-5">
        <div>
          <div className="flex items-center gap-2.5 mb-2 flex-wrap">
            <Badge difficulty={challenge.difficulty}>
              {challenge.difficulty.toUpperCase()}
            </Badge>
            <Badge variant="muted">
              {challenge.category.replace(/_/g, " ").toUpperCase()}
            </Badge>
            <span className="text-xs font-mono text-zinc-500 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              ~{challenge.estimatedMinutes} mins
            </span>
            <span className="text-xs font-mono text-zinc-500">
              Author: {challenge.author}
            </span>
            {isSolved && (
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-lime-950/50 text-lime-400 border border-lime-800 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-arena-lime" />
                <span>SOLVED</span>
              </span>
            )}
          </div>
          <h1 className="text-2xl font-mono font-bold text-arena-text">
            {challenge.title}
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded bg-arena-panel border border-arena-border font-mono text-xs text-right">
            <div className="text-zinc-500 text-[10px] uppercase">Reward</div>
            <div className="text-arena-yellow font-bold">+{challenge.points} XP</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Challenge Prompt & Submission */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Description, Objectives & Instructions */}
        <div className="lg:col-span-2 space-y-6">
          <Card variant="panel">
            <h2 className="text-sm font-mono font-bold text-arena-lime uppercase tracking-wider mb-2">
              Scenario Description
            </h2>
            <p className="text-xs text-zinc-300 leading-relaxed font-mono">
              {challenge.description}
            </p>

            {/* Target Objective */}
            <div className="mt-4 p-3 rounded bg-arena-bg border border-arena-border font-mono text-xs space-y-1">
              <div className="text-arena-yellow font-semibold flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" />
                Target Objective:
              </div>
              <p className="text-zinc-300 leading-relaxed">{challenge.objective}</p>
            </div>

            {/* Step-by-step Instructions */}
            {challenge.instructions && (
              <div className="mt-4 p-3 rounded bg-arena-bg/80 border border-arena-border font-mono text-xs space-y-1.5">
                <div className="text-zinc-400 font-semibold flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-arena-lime" />
                  Execution Instructions:
                </div>
                <pre className="text-zinc-300 whitespace-pre-wrap leading-relaxed text-[11px]">
                  {challenge.instructions}
                </pre>
              </div>
            )}

            {/* Static Hints */}
            {challenge.hints.length > 0 && (
              <div className="mt-6 pt-4 border-t border-arena-border">
                <h3 className="text-xs font-mono font-semibold text-zinc-400 flex items-center gap-1.5 mb-2">
                  <Lightbulb className="w-3.5 h-3.5 text-arena-yellow" />
                  Standard Hints:
                </h3>
                <div className="space-y-2">
                  {challenge.hints.map((hint) => (
                    <div
                      key={hint.id}
                      className="p-3 rounded bg-arena-bg/60 border border-arena-border text-xs text-zinc-300 font-mono"
                    >
                      <span className="text-arena-yellow font-semibold mr-2">
                        [Hint #{hint.order}]:
                      </span>
                      {hint.content}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>

          {/* AI Cyber Mentor Socratic Box */}
          <Card variant="default" className="border-arena-lime/30 bg-arena-panel/40 space-y-4">
            {/* Header with Title and Mode Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-arena-border/60">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-arena-lime animate-pulse" />
                <h3 className="text-sm font-mono font-bold text-arena-text">
                  AI Cyber Mentor
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-arena-bg border border-arena-border text-zinc-400">
                  Socratic Mode
                </span>
              </div>

              {/* Capability Mode Buttons */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <button
                  onClick={() => handleAskMentor("progressive_hint", 1)}
                  disabled={isAskingAI}
                  id="btn-mentor-hints"
                  className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                    mentorMode === "progressive_hint"
                      ? "bg-arena-lime text-black font-bold"
                      : "bg-arena-panel text-zinc-400 hover:text-white border border-arena-border"
                  }`}
                >
                  Hints
                </button>
                <button
                  onClick={() => handleAskMentor("concept_explanation")}
                  disabled={isAskingAI}
                  id="btn-mentor-concept"
                  className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                    mentorMode === "concept_explanation"
                      ? "bg-arena-lime text-black font-bold"
                      : "bg-arena-panel text-zinc-400 hover:text-white border border-arena-border"
                  }`}
                >
                  Concept
                </button>
                <button
                  onClick={() => handleAskMentor("remediation_explanation")}
                  disabled={isAskingAI}
                  id="btn-mentor-remediation"
                  className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                    mentorMode === "remediation_explanation"
                      ? "bg-arena-lime text-black font-bold"
                      : "bg-arena-panel text-zinc-400 hover:text-white border border-arena-border"
                  }`}
                >
                  Remediation
                </button>
                {isSolved && (
                  <button
                    onClick={() => handleAskMentor("post_solve_explanation")}
                    disabled={isAskingAI}
                    id="btn-mentor-postsolve"
                    className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                      mentorMode === "post_solve_explanation"
                        ? "bg-arena-lime text-black font-bold"
                        : "bg-arena-panel text-zinc-400 hover:text-white border border-arena-border"
                    }`}
                  >
                    Post-Solve
                  </button>
                )}
              </div>
            </div>

            {/* Progressive Hint Sub-levels (when in hints mode) */}
            {mentorMode === "progressive_hint" && (
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono text-zinc-400">
                  Select hint intensity:
                </span>
                <div className="flex items-center gap-1.5">
                  {([1, 2, 3] as const).map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => handleAskMentor("progressive_hint", lvl)}
                      disabled={isAskingAI}
                      id={`btn-mentor-lvl-${lvl}`}
                      className={`px-2 py-0.5 rounded text-[11px] font-mono transition-colors ${
                        activeHintLevel === lvl && aiResponse
                          ? "bg-arena-lime text-black font-bold"
                          : "bg-arena-bg text-zinc-400 hover:text-white border border-arena-border"
                      }`}
                    >
                      Level {lvl} {lvl === 1 ? "(Nudge)" : lvl === 2 ? "(Method)" : "(Deep)"}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <p className="text-xs text-zinc-400 font-mono">
              The AI Cyber Mentor guides your understanding using ethical Socratic reasoning. It never evaluates flags, executes commands, or gives away direct answers.
            </p>

            {/* Loading Indicator */}
            {isAskingAI && (
              <div className="p-4 rounded-xl bg-arena-bg border border-arena-border/80 text-center font-mono text-xs text-zinc-400 space-y-2 animate-pulse">
                <div className="flex items-center justify-center gap-2 text-arena-lime">
                  <Sparkles className="w-4 h-4 animate-spin" />
                  <span className="font-semibold">Synthesizing Pedagogical Cybersecurity Guidance...</span>
                </div>
              </div>
            )}

            {/* AI Response Display */}
            {aiResponse && !isAskingAI && (
              <div className="p-4 rounded-xl bg-arena-bg border border-arena-border space-y-3 font-mono text-xs">
                {/* Header with Provider Badge */}
                <div className="flex items-center justify-between pb-2 border-b border-arena-border/60">
                  <div className="text-arena-lime font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Mentor Guidance</span>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase font-semibold ${
                      aiResponse.isFallback
                        ? "bg-zinc-800 text-zinc-400 border border-zinc-700"
                        : "bg-emerald-950/60 text-emerald-400 border border-emerald-800"
                    }`}
                  >
                    {aiResponse.isFallback ? "🛡️ Socratic Offline Mode" : `✨ ${aiResponse.model}`}
                  </span>
                </div>

                {/* Main Guidance Text */}
                <div className="text-zinc-300 whitespace-pre-wrap leading-relaxed text-xs">
                  {aiResponse.guidance}
                </div>

                {/* Remediation Code Block if present */}
                {aiResponse.remediationCode && (
                  <div className="pt-2">
                    <div className="text-[11px] font-bold text-arena-yellow mb-1 flex items-center gap-1">
                      <FileCode className="w-3.5 h-3.5" />
                      <span>Secure Remediation Code:</span>
                    </div>
                    <pre className="p-2.5 rounded bg-black/60 border border-arena-border text-[11px] text-zinc-200 overflow-x-auto">
                      {aiResponse.remediationCode}
                    </pre>
                  </div>
                )}

                {/* Key Takeaway */}
                {aiResponse.keyTakeaway && (
                  <div className="p-2 rounded bg-yellow-950/20 border border-yellow-800/40 text-[11px] text-arena-yellow">
                    <span className="font-bold">💡 Key Principle: </span>
                    {aiResponse.keyTakeaway}
                  </div>
                )}

                {/* Recommended Concepts Tags */}
                {aiResponse.recommendedConcepts && aiResponse.recommendedConcepts.length > 0 && (
                  <div className="pt-2 border-t border-arena-border/60 flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] text-zinc-500 uppercase font-bold">
                      Key Concepts:
                    </span>
                    {aiResponse.recommendedConcepts.map((concept, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded text-[10px] bg-arena-panel border border-arena-border text-zinc-300"
                      >
                        {concept}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}

            {!aiResponse && !isAskingAI && (
              <div className="pt-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleAskMentor("progressive_hint", 1)}
                  isLoading={isAskingAI}
                  id="btn-request-ai-hint"
                >
                  <Sparkles className="w-3.5 h-3.5 mr-1 text-arena-lime" />
                  Request Socratic Guidance
                </Button>
              </div>
            )}
          </Card>
        </div>

        {/* Right Col: Submission Terminal Form & Post-Solve Breakdown */}
        <div className="space-y-6">
          <Card variant="panel" className="sticky top-24">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-sm font-mono font-bold text-arena-text">
                <Flag className="w-4 h-4 text-arena-orange" />
                <span>Flag Verification</span>
              </div>
              {validationResult?.attempts !== undefined && (
                <span className="text-[10px] font-mono text-zinc-500">
                  Attempt #{validationResult.attempts}
                </span>
              )}
            </div>

            <form onSubmit={handleSubmitFlag} className="space-y-4">
              <div>
                <label
                  htmlFor="flag-input"
                  className="block text-xs font-mono text-zinc-400 mb-1.5"
                >
                  Enter Captured Flag:
                </label>
                <input
                  id="flag-input"
                  type="text"
                  placeholder="HACKARENA{...}"
                  value={flagInput}
                  onChange={(e) => setFlagInput(e.target.value)}
                  className="w-full bg-arena-bg border border-arena-border px-3.5 py-2.5 rounded font-mono text-sm text-arena-text placeholder:text-zinc-600 focus:outline-none focus:border-arena-lime"
                  autoComplete="off"
                  spellCheck="false"
                />
              </div>

              <div className="flex gap-2">
                <Button
                  type="submit"
                  variant="primary"
                  className="flex-1"
                  isLoading={isSubmitting}
                  id="btn-submit-flag"
                >
                  Submit Solution
                </Button>

                {validationResult && !isSolved && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleRetry}
                    id="btn-retry-flag"
                    title="Clear and retry"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </Button>
                )}
              </div>
            </form>

            {/* Verification Result Feedback */}
            {validationResult && (
              <div
                className={`mt-4 p-4 rounded border text-xs font-mono space-y-3 ${
                  isSolved
                    ? "bg-lime-950/30 border-lime-800/80 text-lime-300"
                    : "bg-red-950/30 border-red-800/80 text-red-300"
                }`}
                id="validation-result-box"
              >
                <div className="flex items-center gap-2 font-bold">
                  {isSolved ? (
                    <CheckCircle2 className="w-4 h-4 text-arena-lime" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-red-400" />
                  )}
                  <span>
                    {isSolved ? "CHALLENGE SOLVED!" : "SUBMISSION REJECTED"}
                  </span>
                </div>
                <p className="leading-relaxed">{validationResult.message}</p>
                {isSolved && (
                  <div className="pt-2 border-t border-lime-800/40 text-arena-yellow font-bold">
                    +{validationResult.xpEarned} XP Credited to Profile
                  </div>
                )}
                {validationResult.executionTimeMs !== undefined && (
                  <div className="text-[10px] text-zinc-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    Verified in {validationResult.executionTimeMs}ms
                  </div>
                )}

                {/* Next Action Button */}
                {isSolved && validationResult.nextAction && (
                  <div className="pt-2">
                    {validationResult.nextAction.targetUrl ? (
                      <Link href={validationResult.nextAction.targetUrl} id="btn-next-action">
                        <button className="w-full py-2 px-3 rounded bg-arena-lime text-black font-mono text-xs font-bold hover:bg-arena-lime-hover shadow-neon-lime transition-all flex items-center justify-center gap-1.5">
                          <span>{validationResult.nextAction.label}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </Link>
                    ) : (
                      <div className="text-[11px] text-arena-lime font-bold">
                        ✓ {validationResult.nextAction.label}
                      </div>
                    )}
                  </div>
                )}

                {/* Post-Solve Explanation & Remediation */}
                {isSolved && validationResult.explanation && (
                  <div className="mt-3 pt-3 border-t border-lime-800/60 space-y-2 text-zinc-300">
                    <div className="font-bold text-arena-lime flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Technical Vulnerability Breakdown:</span>
                    </div>
                    <p className="text-[11px] leading-relaxed">
                      {validationResult.explanation}
                    </p>

                    {validationResult.remediation && (
                      <div className="mt-2 pt-2 border-t border-lime-800/40">
                        <div className="font-bold text-arena-yellow flex items-center gap-1.5 mb-1">
                          <FileCode className="w-3.5 h-3.5" />
                          <span>Remediation & Defense:</span>
                        </div>
                        <pre className="text-[11px] text-zinc-300 whitespace-pre-wrap bg-arena-bg/60 p-2 rounded border border-arena-border">
                          {validationResult.remediation}
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Reference Resources */}
            {challenge.resources && challenge.resources.length > 0 && (
              <div className="mt-6 pt-4 border-t border-arena-border">
                <div className="text-xs font-mono text-zinc-400 mb-2 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Curated Resources:</span>
                </div>
                <ul className="space-y-1 text-xs font-mono">
                  {challenge.resources.map((res, i) => (
                    <li key={i}>
                      <a
                        href={res.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-arena-lime hover:underline flex items-center justify-between"
                      >
                        <span>{res.title}</span>
                        <span className="text-[10px] text-zinc-500">[{res.type}]</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
