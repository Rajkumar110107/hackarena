"use client";

import React, { useState } from "react";
import Link from "next/link";
import { RoadmapTopic, SmartLearningRecommendations } from "@/types";
import { SmartRecommendationsWidget } from "./SmartRecommendationsWidget";
import {
  Compass,
  CheckCircle2,
  ArrowRight,
  Clock,
  Layers,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Terminal,
  BookOpen,
} from "lucide-react";

interface RoadmapDirectoryProps {
  topics: readonly RoadmapTopic[];
  recommendations?: SmartLearningRecommendations | null;
}

export const RoadmapDirectory: React.FC<RoadmapDirectoryProps> = ({
  topics,
  recommendations,
}) => {
  const [expandedTopicId, setExpandedTopicId] = useState<string>(
    topics[0]?.id || "cybersecurity_fundamentals"
  );

  const toggleExpand = (id: string) => {
    setExpandedTopicId((prev) => (prev === id ? "" : id));
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-arena-border pb-6">
        <div>
          <div className="text-xs font-mono text-arena-lime font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1">
            <Compass className="w-4 h-4 text-arena-lime" />
            <span>Structured Cybersecurity Roadmap</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-mono font-extrabold text-arena-text">
            Offensive & Defensive Mastery Track
          </h1>
          <p className="text-xs sm:text-sm font-mono text-zinc-400 mt-1 max-w-2xl leading-relaxed">
            Follow the sequential curriculum from fundamentals to advanced CTF binary exploitation. Progress is dynamically calculated based on your real lab and challenge solves.
          </p>
        </div>

        {/* Global Progress Snapshot */}
        <div className="p-3.5 rounded-xl bg-arena-card border border-arena-border font-mono text-xs text-right min-w-[140px]">
          <div className="text-zinc-500 text-[10px] uppercase font-bold">Roadmap Total</div>
          <div className="text-arena-lime font-extrabold text-base mt-0.5">
            8 Sequential Tracks
          </div>
        </div>
      </div>

      {/* Smart Learning Engine Personalized Focus */}
      <SmartRecommendationsWidget initialRecommendations={recommendations} />

      {/* Sequential Roadmap Path (8 Stages) */}
      <div className="space-y-5" id="roadmap-timeline">
        {topics.map((topic) => {
          const isExpanded = expandedTopicId === topic.id;
          const isCompleted = topic.completionPercentage === 100;

          return (
            <div
              key={topic.id}
              id={`roadmap-stage-${topic.stageNumber}`}
              className={`rounded-2xl bg-arena-card border transition-all duration-200 overflow-hidden ${
                isCompleted
                  ? "border-lime-800/80 bg-lime-950/10"
                  : isExpanded
                  ? "border-arena-lime/60 shadow-neon-lime-sm"
                  : "border-arena-border hover:border-arena-borderLight"
              }`}
            >
              {/* Card Summary Header */}
              <div
                onClick={() => toggleExpand(topic.id)}
                className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none"
              >
                <div className="flex items-start gap-4">
                  {/* Stage Number Badge */}
                  <div
                    className={`w-12 h-12 rounded-xl border flex flex-col items-center justify-center font-mono shrink-0 transition-colors ${
                      isCompleted
                        ? "bg-lime-950/60 border-lime-800 text-lime-400"
                        : isExpanded
                        ? "bg-arena-bg border-arena-lime text-arena-lime shadow-neon-lime-sm"
                        : "bg-arena-bg border-arena-border text-zinc-400"
                    }`}
                  >
                    <span className="text-[9px] uppercase font-bold text-zinc-500">Stage</span>
                    <span className="text-sm font-extrabold">{String(topic.stageNumber).padStart(2, "0")}</span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <h2 className="text-base sm:text-lg font-mono font-bold text-arena-text group-hover:text-arena-lime">
                        {topic.title}
                      </h2>
                      {isCompleted && (
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-lime-950/50 text-lime-400 border border-lime-800 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-arena-lime" />
                          <span>COMPLETED</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-mono text-zinc-400 line-clamp-2">
                      {topic.summary}
                    </p>
                  </div>
                </div>

                {/* Progress & Expand Toggle */}
                <div className="flex items-center justify-between sm:justify-end gap-5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-arena-border/50">
                  <div className="text-left sm:text-right font-mono">
                    <div className="text-[11px] text-zinc-400 font-semibold">
                      {topic.completedItemsCount} / {topic.totalItemsCount} Tasks ({topic.completionPercentage}%)
                    </div>
                    <div className="w-32 h-1.5 bg-arena-bg rounded-full overflow-hidden border border-arena-border mt-1">
                      <div
                        className="h-full bg-gradient-to-r from-arena-lime to-arena-yellow rounded-full transition-all duration-500"
                        style={{ width: `${topic.completionPercentage}%` }}
                      />
                    </div>
                  </div>

                  <button
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-white bg-arena-bg border border-arena-border"
                    aria-label="Toggle details"
                  >
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Expanded Detailed Section */}
              {isExpanded && (
                <div className="px-5 pb-5 pt-2 border-t border-arena-border/60 space-y-5 font-mono text-xs">
                  {/* Topic Technical Explanation */}
                  <div className="p-4 rounded-xl bg-arena-bg/80 border border-arena-border space-y-2">
                    <div className="font-bold text-arena-lime flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4" />
                      <span>Curriculum Breakdown & Concepts:</span>
                    </div>
                    <p className="text-zinc-300 leading-relaxed text-xs">
                      {topic.explanation}
                    </p>
                  </div>

                  {/* Prerequisites & Estimated Time */}
                  <div className="flex flex-wrap items-center justify-between gap-3 text-zinc-400 pt-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-zinc-500 flex items-center gap-1">
                        <Layers className="w-3.5 h-3.5" />
                        Prerequisites:
                      </span>
                      {topic.prerequisites.map((prereq, i) => (
                        <span
                          key={i}
                          className="px-2 py-0.5 rounded bg-arena-bg border border-arena-border text-zinc-300 text-[11px]"
                        >
                          {prereq}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-1 text-zinc-500 text-[11px]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>~{topic.estimatedHours} Hours Required</span>
                    </div>
                  </div>

                  {/* Related Labs & Related Challenges Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                    {/* Related Labs */}
                    <div className="p-4 rounded-xl bg-arena-bg border border-arena-border space-y-3">
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-arena-orange flex items-center gap-1.5">
                          <FlaskConical className="w-4 h-4" />
                          <span>Interactive WebSecLabs ({topic.relatedLabs.length})</span>
                        </span>
                      </div>

                      <div className="space-y-2">
                        {topic.relatedLabs.map((lab) => (
                          <div
                            key={lab.id}
                            className="p-2.5 rounded-lg bg-arena-card border border-arena-border flex items-center justify-between gap-3 group hover:border-arena-orange/50 transition-colors"
                          >
                            <div className="space-y-0.5">
                              <div className="font-bold text-arena-text group-hover:text-arena-orange text-xs">
                                {lab.title}
                              </div>
                              <div className="text-[10px] text-zinc-500 flex items-center gap-2">
                                <span className="capitalize">{lab.difficulty}</span>
                                <span>+{lab.points} XP</span>
                              </div>
                            </div>

                            <Link href={lab.url} id={`btn-roadmap-lab-${lab.id}`}>
                              <button
                                className={`px-3 py-1 rounded text-[11px] font-bold transition-all flex items-center gap-1 ${
                                  lab.isCompleted
                                    ? "bg-lime-950/40 text-lime-400 border border-lime-800/60"
                                    : "bg-arena-orange text-black hover:bg-arena-orange-hover shadow-neon-orange-sm"
                                }`}
                              >
                                {lab.isCompleted ? (
                                  <>
                                    <CheckCircle2 className="w-3 h-3 text-arena-lime" />
                                    <span>Solved</span>
                                  </>
                                ) : (
                                  <>
                                    <span>Launch</span>
                                    <ArrowRight className="w-3 h-3" />
                                  </>
                                )}
                              </button>
                            </Link>
                          </div>
                        ))}

                        {topic.relatedLabs.length === 0 && (
                          <div className="text-[11px] text-zinc-500 py-3 text-center border border-dashed border-arena-border rounded-lg">
                            Self-contained module. Proceed directly to challenge assessments.
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Related Challenges */}
                    <div className="p-4 rounded-xl bg-arena-bg border border-arena-border space-y-3">
                      <div className="flex items-center justify-between font-bold">
                        <span className="text-arena-lime flex items-center gap-1.5">
                          <Terminal className="w-4 h-4" />
                          <span>Challenge Targets ({topic.relatedChallenges.length})</span>
                        </span>
                      </div>

                      <div className="space-y-2">
                        {topic.relatedChallenges.map((chal) => (
                          <div
                            key={chal.id}
                            className="p-2.5 rounded-lg bg-arena-card border border-arena-border flex items-center justify-between gap-3 group hover:border-arena-lime/50 transition-colors"
                          >
                            <div className="space-y-0.5">
                              <div className="font-bold text-arena-text group-hover:text-arena-lime text-xs">
                                {chal.title}
                              </div>
                              <div className="text-[10px] text-zinc-500 flex items-center gap-2">
                                <span className="capitalize">{chal.difficulty}</span>
                                <span>+{chal.points} XP</span>
                              </div>
                            </div>

                            <Link href={chal.url} id={`btn-roadmap-chal-${chal.id}`}>
                              <button
                                className={`px-3 py-1 rounded text-[11px] font-bold transition-all flex items-center gap-1 ${
                                  chal.isCompleted
                                    ? "bg-lime-950/40 text-lime-400 border border-lime-800/60"
                                    : "bg-arena-lime text-black hover:bg-arena-lime-hover shadow-neon-lime-sm"
                                }`}
                              >
                                {chal.isCompleted ? (
                                  <>
                                    <CheckCircle2 className="w-3 h-3 text-arena-lime" />
                                    <span>Solved</span>
                                  </>
                                ) : (
                                  <>
                                    <span>Solve</span>
                                    <ArrowRight className="w-3 h-3" />
                                  </>
                                )}
                              </button>
                            </Link>
                          </div>
                        ))}

                        {topic.relatedChallenges.length === 0 && (
                          <div className="text-[11px] text-zinc-500 py-3 text-center border border-dashed border-arena-border rounded-lg">
                            No standalone challenges required for this stage.
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
