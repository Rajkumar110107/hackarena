"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AIResponse } from "@/types";
import {
  Sparkles,
  X,
  Send,
  BookOpen,
  Shield,
  FileCode,
  Compass,
  ArrowRight,
  Bot,
} from "lucide-react";

export const MentorChatDrawer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<AIResponse | null>(null);

  const handleAsk = async (
    contextType:
      | "next_topic_recommendation"
      | "concept_explanation"
      | "remediation_explanation"
      | "methodology_guide",
    customPrompt?: string
  ) => {
    const query = customPrompt || prompt;
    if (!query.trim()) return;

    setIsLoading(true);
    setResponse(null);

    try {
      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contextType,
          prompt: query.trim(),
          userId: "usr_current",
        }),
      });

      const json = await res.json();
      if (json.data) {
        setResponse(json.data);
      }
    } catch {
      // Handled smoothly
    } finally {
      setIsLoading(false);
    }
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    handleAsk("concept_explanation", prompt);
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        id="btn-open-ai-mentor"
        className="fixed bottom-6 right-6 z-40 px-3.5 py-2.5 rounded-full bg-arena-panel border border-arena-lime/50 text-arena-lime hover:bg-arena-lime hover:text-black font-mono text-xs font-bold shadow-neon-lime-sm hover:shadow-neon-lime transition-all flex items-center gap-2"
      >
        <Sparkles className="w-4 h-4 animate-pulse" />
        <span className="hidden sm:inline">AI Cyber Mentor</span>
      </button>

      {/* Slide-over Drawer Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Slide-over Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[480px] bg-arena-bg border-l border-arena-border z-50 flex flex-col shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-arena-border flex items-center justify-between bg-arena-card">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-arena-lime/10 border border-arena-lime/30 flex items-center justify-center text-arena-lime">
              <Bot className="w-4 h-4" />
            </div>
            <div>
              <div className="font-mono font-bold text-sm text-arena-text flex items-center gap-2">
                <span>AI Cyber Mentor</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-950/60 text-arena-lime border border-emerald-800 font-mono">
                  Socratic
                </span>
              </div>
              <p className="text-[11px] font-mono text-zinc-400">
                Ethical Socratic tutor for cyber defense
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            id="btn-close-ai-mentor"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-arena-panel transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Capabilities Menu */}
        <div className="p-3 bg-arena-panel/40 border-b border-arena-border/60">
          <div className="text-[10px] font-mono uppercase text-zinc-500 font-bold mb-2">
            Quick Inquiries:
          </div>
          <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
            <button
              onClick={() =>
                handleAsk(
                  "next_topic_recommendation",
                  "Analyze my current level and recommend the next cybersecurity topic on my roadmap."
                )
              }
              disabled={isLoading}
              id="btn-quick-next-topic"
              className="p-2 rounded-lg bg-arena-bg border border-arena-border text-zinc-300 hover:text-arena-lime hover:border-arena-lime/40 transition-colors flex items-center gap-1.5 text-left"
            >
              <Compass className="w-3.5 h-3.5 text-arena-lime shrink-0" />
              <span>Next Topic</span>
            </button>
            <button
              onClick={() =>
                handleAsk(
                  "concept_explanation",
                  "Explain how Broken Object Level Authorization (BOLA/IDOR) occurs and how it is exploited."
                )
              }
              disabled={isLoading}
              id="btn-quick-concept-bola"
              className="p-2 rounded-lg bg-arena-bg border border-arena-border text-zinc-300 hover:text-arena-lime hover:border-arena-lime/40 transition-colors flex items-center gap-1.5 text-left"
            >
              <BookOpen className="w-3.5 h-3.5 text-arena-yellow shrink-0" />
              <span>Explain BOLA</span>
            </button>
            <button
              onClick={() =>
                handleAsk(
                  "concept_explanation",
                  "Explain JWT Algorithm Confusion and the 'none' algorithm flaw."
                )
              }
              disabled={isLoading}
              id="btn-quick-concept-jwt"
              className="p-2 rounded-lg bg-arena-bg border border-arena-border text-zinc-300 hover:text-arena-lime hover:border-arena-lime/40 transition-colors flex items-center gap-1.5 text-left"
            >
              <Shield className="w-3.5 h-3.5 text-arena-orange shrink-0" />
              <span>Explain JWT None</span>
            </button>
            <button
              onClick={() =>
                handleAsk(
                  "remediation_explanation",
                  "What are the secure coding best practices to prevent SQL injection in web applications?"
                )
              }
              disabled={isLoading}
              id="btn-quick-remediation-sqli"
              className="p-2 rounded-lg bg-arena-bg border border-arena-border text-zinc-300 hover:text-arena-lime hover:border-arena-lime/40 transition-colors flex items-center gap-1.5 text-left"
            >
              <FileCode className="w-3.5 h-3.5 text-arena-lime shrink-0" />
              <span>Remediate SQLi</span>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-xs">
          {/* Active Guidance / Response */}
          {isLoading && (
            <div className="p-6 rounded-xl bg-arena-card border border-arena-border text-center space-y-2 animate-pulse">
              <Sparkles className="w-5 h-5 text-arena-lime mx-auto animate-spin" />
              <div className="text-zinc-300 font-semibold">
                Synthesizing Socratic Mentoring Guidance...
              </div>
              <div className="text-[10px] text-zinc-500">
                Applying OWASP, NIST & Ethical Defense Standards
              </div>
            </div>
          )}

          {response && !isLoading && (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-arena-card border border-arena-border space-y-3">
                {/* Provider Indicator */}
                <div className="flex items-center justify-between pb-2 border-b border-arena-border/60">
                  <span className="text-arena-lime font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Cyber Mentor Analysis</span>
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-zinc-800 text-zinc-400 border border-zinc-700">
                    {response.isFallback ? "🛡️ Socratic Fallback" : `✨ ${response.model}`}
                  </span>
                </div>

                {/* Body Text */}
                <div className="text-zinc-300 whitespace-pre-wrap leading-relaxed text-xs">
                  {response.guidance}
                </div>

                {/* Remediation Code Block */}
                {response.remediationCode && (
                  <div className="pt-2">
                    <div className="text-[11px] font-bold text-arena-yellow mb-1 flex items-center gap-1">
                      <FileCode className="w-3.5 h-3.5" />
                      <span>Defensive Code Pattern:</span>
                    </div>
                    <pre className="p-2.5 rounded bg-black/70 border border-arena-border text-[11px] text-zinc-200 overflow-x-auto">
                      {response.remediationCode}
                    </pre>
                  </div>
                )}

                {/* Suggested Topics Cards */}
                {response.suggestedTopics && response.suggestedTopics.length > 0 && (
                  <div className="pt-3 border-t border-arena-border/60 space-y-2">
                    <div className="text-[10px] text-zinc-500 uppercase font-bold">
                      Recommended Modules:
                    </div>
                    <div className="space-y-2">
                      {response.suggestedTopics.map((topic) => (
                        <Link
                          key={topic.id}
                          href="/learn"
                          onClick={() => setIsOpen(false)}
                          className="p-2.5 rounded-lg bg-arena-bg border border-arena-border/80 hover:border-arena-lime/50 block group transition-all"
                        >
                          <div className="flex items-center justify-between text-xs font-bold text-zinc-200 group-hover:text-arena-lime">
                            <span>{topic.title}</span>
                            <ArrowRight className="w-3 h-3 text-zinc-500 group-hover:text-arena-lime" />
                          </div>
                          <p className="text-[10px] text-zinc-400 mt-0.5 leading-relaxed">
                            {topic.reason}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Key Principle */}
                {response.keyTakeaway && (
                  <div className="p-2.5 rounded-lg bg-yellow-950/20 border border-yellow-800/40 text-[11px] text-arena-yellow">
                    <span className="font-bold">💡 Core Security Principle: </span>
                    {response.keyTakeaway}
                  </div>
                )}

                {/* Concepts */}
                {response.recommendedConcepts && response.recommendedConcepts.length > 0 && (
                  <div className="pt-2 border-t border-arena-border/60 flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] text-zinc-500 uppercase font-bold">
                      Concepts:
                    </span>
                    {response.recommendedConcepts.map((concept, idx) => (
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
            </div>
          )}

          {!response && !isLoading && (
            <div className="p-6 rounded-xl bg-arena-card border border-arena-border text-center space-y-2 text-zinc-400">
              <Compass className="w-8 h-8 text-arena-lime/50 mx-auto" />
              <div className="font-bold text-arena-text text-sm">
                Ready to Mentor
              </div>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                Ask any cybersecurity question, explore defensive remediation patterns, or ask for your personalized learning roadmap.
              </p>
            </div>
          )}
        </div>

        {/* Custom Prompt Input Footer */}
        <div className="p-4 border-t border-arena-border bg-arena-card">
          <form onSubmit={handleCustomSubmit} className="flex gap-2">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask mentor a concept or remediation question..."
              id="mentor-chat-input"
              className="flex-1 bg-arena-bg border border-arena-border px-3 py-2 rounded-lg text-xs font-mono text-arena-text focus:outline-none focus:border-arena-lime"
            />
            <button
              type="submit"
              disabled={isLoading || !prompt.trim()}
              id="btn-send-mentor-chat"
              className="px-3.5 py-2 rounded-lg bg-arena-lime text-black font-mono text-xs font-bold hover:bg-arena-lime-hover disabled:opacity-50 transition-all flex items-center justify-center"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
          <div className="text-[10px] text-zinc-500 font-mono mt-2 text-center">
            AI is a mentor, not a judge • Never reveals flags or executes exploits
          </div>
        </div>
      </div>
    </>
  );
};
