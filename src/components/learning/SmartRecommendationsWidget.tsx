"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { SmartLearningRecommendations } from "@/types";
import {
  Sparkles,
  FlaskConical,
  Flag,
  ArrowRight,
  CheckCircle2,
  Brain,
  ShieldAlert,
  Zap,
} from "lucide-react";

interface SmartRecommendationsWidgetProps {
  initialRecommendations?: SmartLearningRecommendations | null;
  compact?: boolean;
}

export const SmartRecommendationsWidget: React.FC<SmartRecommendationsWidgetProps> = ({
  initialRecommendations,
  compact = false,
}) => {
  const [data, setData] = useState<SmartLearningRecommendations | null>(
    initialRecommendations || null
  );
  const [isLoading, setIsLoading] = useState(!initialRecommendations);

  useEffect(() => {
    if (!initialRecommendations) {
      fetch("/api/learning/recommendations")
        .then((res) => res.json())
        .then((json) => {
          if (json.data) {
            setData(json.data);
          }
        })
        .catch(() => {})
        .finally(() => setIsLoading(false));
    }
  }, [initialRecommendations]);

  if (isLoading) {
    return (
      <div
        id="smart-recommendations-loading"
        className="p-6 rounded-2xl bg-arena-card border border-arena-border animate-pulse font-mono text-xs text-zinc-400 flex items-center justify-center gap-2"
      >
        <Sparkles className="w-4 h-4 text-arena-lime animate-spin" />
        <span>Synthesizing smart learning recommendations from performance telemetry...</span>
      </div>
    );
  }

  if (!data) return null;

  const primaryWeak = data.primaryWeakArea;

  return (
    <div
      id="smart-learning-path-container"
      className="rounded-2xl bg-arena-card border border-arena-lime/40 p-5 sm:p-6 space-y-6 font-mono relative overflow-hidden shadow-neon-lime-sm"
    >
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-arena-lime/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-arena-border/60 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-arena-lime/10 border border-arena-lime/40 flex items-center justify-center text-arena-lime">
            <Brain className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-arena-text flex items-center gap-2">
              <span>SMART LEARNING ENGINE</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950/60 text-arena-lime border border-emerald-800">
                AI + Deterministic
              </span>
            </div>
            <p className="text-[11px] text-zinc-400">
              Personalized skill progression driven by real submission telemetry
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-lg bg-arena-bg border border-arena-border text-right">
            <div className="text-[9px] text-zinc-500 uppercase font-bold">Accuracy</div>
            <div className="text-xs font-bold text-arena-yellow" id="smart-overall-accuracy">
              {data.overallAccuracy}%
            </div>
          </div>
          <div className="px-3 py-1 rounded-lg bg-arena-bg border border-arena-border text-right">
            <div className="text-[9px] text-zinc-500 uppercase font-bold">Total Solves</div>
            <div className="text-xs font-bold text-arena-lime" id="smart-total-solves">
              {data.totalSolvesCount}
            </div>
          </div>
        </div>
      </div>

      {/* Weak Area Detection Alert (if any weak area found) */}
      {primaryWeak && (
        <div
          id="weak-area-alert-box"
          className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            primaryWeak.severity === "high"
              ? "bg-red-950/20 border-red-800/60 text-red-300"
              : primaryWeak.severity === "medium"
              ? "bg-amber-950/20 border-amber-800/60 text-amber-300"
              : "bg-blue-950/20 border-blue-800/60 text-blue-300"
          }`}
        >
          <div className="flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5 text-arena-orange" />
            <div className="space-y-1">
              <div className="text-xs font-bold flex items-center gap-2">
                <span>WEAK AREA DETECTED:</span>
                <span className="px-2 py-0.5 rounded text-[10px] uppercase font-mono font-bold bg-black/40 border border-current">
                  {primaryWeak.categoryDisplayName}
                </span>
                <span className="text-[10px] font-mono text-zinc-400">
                  ({primaryWeak.accuracy}% accuracy)
                </span>
              </div>
              <p className="text-[11px] text-zinc-300 leading-relaxed font-mono">
                {primaryWeak.diagnosis}
              </p>
            </div>
          </div>

          <div className="shrink-0 text-right">
            <span
              className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${
                primaryWeak.severity === "high"
                  ? "bg-red-900/60 text-red-200 border border-red-700"
                  : "bg-amber-900/60 text-amber-200 border border-amber-700"
              }`}
            >
              Priority {primaryWeak.severity}
            </span>
          </div>
        </div>
      )}

      {/* 3-Step Sequential Mastery Learning Path */}
      <div className="space-y-3" id="smart-learning-path">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold text-arena-lime uppercase tracking-wider flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" />
            <span>Targeted 3-Step Mastery Sequence</span>
          </div>
          <span className="text-[10px] text-zinc-500">
            Lab → Easy Challenge → Progression Challenge
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {data.learningPathSequence.map((step) => {
            const isLab = step.stepType === "foundation_lab";
            return (
              <div
                key={step.id}
                id={`learning-step-${step.stepOrder}`}
                className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 transition-all ${
                  step.isCompleted
                    ? "bg-lime-950/10 border-lime-800/60"
                    : isLab
                    ? "bg-arena-bg/80 border-orange-800/60 hover:border-arena-orange"
                    : "bg-arena-bg/80 border-arena-border hover:border-arena-lime/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-bold mb-1.5">
                    <span
                      className={`px-2 py-0.5 rounded uppercase ${
                        step.stepOrder === 1
                          ? "bg-orange-950/60 text-arena-orange border border-orange-800"
                          : step.stepOrder === 2
                          ? "bg-lime-950/60 text-arena-lime border border-lime-800"
                          : "bg-yellow-950/60 text-arena-yellow border border-yellow-800"
                      }`}
                    >
                      Step {step.stepOrder}: {isLab ? "Foundation Lab" : step.difficulty + " chal"}
                    </span>
                    {step.isCompleted ? (
                      <span className="text-arena-lime flex items-center gap-1 text-[10px]">
                        <CheckCircle2 className="w-3 h-3" /> Solved
                      </span>
                    ) : (
                      <span className="text-arena-yellow">+{step.points} XP</span>
                    )}
                  </div>

                  <h3 className="text-xs font-bold text-arena-text line-clamp-1">
                    {step.title}
                  </h3>
                  <p className="text-[10px] text-zinc-400 mt-1 leading-relaxed line-clamp-2">
                    {step.rationale}
                  </p>
                </div>

                <Link
                  href={step.url}
                  id={`btn-step-${step.stepOrder}-${step.id}`}
                  className={`w-full py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                    isLab
                      ? "bg-arena-orange text-black hover:bg-arena-orange-hover shadow-neon-orange-sm"
                      : "bg-arena-lime text-black hover:bg-arena-lime-hover shadow-neon-lime-sm"
                  }`}
                >
                  {isLab ? (
                    <FlaskConical className="w-3.5 h-3.5" />
                  ) : (
                    <Flag className="w-3.5 h-3.5" />
                  )}
                  <span>{step.isCompleted ? "Replay Step" : "Launch " + (isLab ? "Lab" : "Challenge")}</span>
                  <ArrowRight className="w-3 h-3 ml-0.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Coaching Note Callout */}
      {!compact && data.aiCoachingNote && (
        <div
          id="ai-coaching-note-box"
          className="p-3.5 rounded-xl bg-arena-bg/90 border border-arena-border/80 text-[11px] text-zinc-300 space-y-1 leading-relaxed"
        >
          <div className="text-arena-lime font-bold flex items-center gap-1.5 text-xs">
            <Sparkles className="w-3.5 h-3.5 text-arena-lime" />
            <span>AI Mentor Guidance Rationale:</span>
          </div>
          <p className="text-zinc-400 whitespace-pre-line text-[11px]">
            {data.aiCoachingNote}
          </p>
        </div>
      )}
    </div>
  );
};
