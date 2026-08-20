"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lab, LabResult, AIResponse } from "@/types";
import {
  ArrowLeft,
  Skull,
  RotateCw,
  Lock,
  CheckCircle2,
  Target,
  Lightbulb,
  Sparkles,
  Award,
  Terminal,
  Minus,
  X,
  Play,
  RotateCcw,
  BookOpen,
  FileCode,
} from "lucide-react";

interface LabSandboxProps {
  lab: Lab;
}

export const LabSandbox: React.FC<LabSandboxProps> = ({ lab }) => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const currentStep = lab.steps[activeStepIndex] ?? lab.steps[0]!;

  // Dynamic HTTP workbench state
  const [method, setMethod] = useState<"GET" | "POST" | "PUT" | "DELETE">("GET");
  const [endpoint, setEndpoint] = useState(lab.labState.initialUrl);
  const [requestBody, setRequestBody] = useState("");
  const [authHeader, setAuthHeader] = useState("");

  // Target interactive state
  const [searchQuery, setSearchQuery] = useState("");
  const [reflectionContent, setReflectionContent] = useState<string | null>(null);

  const [isExecuting, setIsExecuting] = useState(false);
  const [validationResult, setValidationResult] = useState<LabResult | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [capturedFlag, setCapturedFlag] = useState<string | null>(null);

  // AI Mentor State
  const [isAskingAI, setIsAskingAI] = useState(false);
  const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
  const [activeHintLevel, setActiveHintLevel] = useState<1 | 2 | 3>(1);
  const [mentorMode, setMentorMode] = useState<
    "lab_guidance" | "progressive_hint" | "concept_explanation" | "remediation_explanation"
  >("lab_guidance");

  const handleAskMentor = async (
    mode: "lab_guidance" | "progressive_hint" | "concept_explanation" | "remediation_explanation",
    level?: 1 | 2 | 3
  ) => {
    setMentorMode(mode);
    if (level) setActiveHintLevel(level);
    setIsAskingAI(true);
    setAiResponse(null);

    let promptText = `Provide interactive lab guidance for ${lab.title}, step ${activeStepIndex + 1}: ${currentStep.title}.`;
    if (mode === "progressive_hint") {
      promptText = `Provide level ${level || activeHintLevel} pedagogical hint for ${lab.title}, step: ${currentStep.title}.`;
    } else if (mode === "concept_explanation") {
      promptText = `Explain the theoretical vulnerability mechanics for ${lab.title}.`;
    } else if (mode === "remediation_explanation") {
      promptText = `Provide secure coding and defensive remediation advice for ${lab.title}.`;
    }

    try {
      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contextType: mode,
          labId: lab.id,
          stepId: currentStep.id,
          currentCodeOrPayload: requestBody || endpoint,
          prompt: promptText,
          requestedHintLevel: level || (mode === "progressive_hint" ? activeHintLevel : undefined),
          isSolved: Boolean(validationResult?.isLabCompleted),
        }),
      });

      const json = await res.json();
      if (json.data) {
        setAiResponse(json.data);
      }
    } catch {
      // AI Mentor fallback handled smoothly
    } finally {
      setIsAskingAI(false);
    }
  };

  // Terminal log lines
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "$ testcase initiated",
    `$ target loaded: ${lab.labState.target.host}`,
    `$ framework: ${lab.labState.target.framework}`,
    "$ try to inject your payload",
    "$ good luck, hacker!",
  ]);

  const handleExecuteWorkbench = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    setIsExecuting(true);
    const time = new Date().toLocaleTimeString();

    // Extract query parameters from endpoint URL
    const queryParams: Record<string, string> = {};
    const questionIndex = endpoint.indexOf("?");
    if (questionIndex !== -1) {
      const queryString = endpoint.slice(questionIndex + 1);
      const params = new URLSearchParams(queryString);
      params.forEach((val, key) => {
        queryParams[key] = val;
      });
    }

    const headers: Record<string, string> = {};
    if (authHeader.trim()) {
      headers["authorization"] = authHeader.trim();
    }

    setTerminalLogs((prev) => [
      ...prev,
      `[${time}] Dispatching ${method} ${endpoint}`,
      requestBody ? `[${time}] Body: ${requestBody}` : `[${time}] QueryParams: ${JSON.stringify(queryParams)}`,
    ]);

    setReflectionContent(queryParams["q"] || queryParams["category"] || requestBody || endpoint);

    try {
      const res = await fetch("/api/labs/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          labId: lab.id,
          stepId: currentStep.id,
          method,
          endpoint,
          queryParams,
          headers,
          body: requestBody || undefined,
          userId: "usr_current",
        }),
      });

      const json = await res.json();
      if (json.data) {
        setValidationResult(json.data);
        if (json.data.capturedEvidence) {
          setCapturedFlag(json.data.capturedEvidence);
        }

        setTerminalLogs((prev) => [
          ...prev,
          `[${time}] Response Status: HTTP ${json.data.simulatedResponse?.status || 200}`,
          `[${time}] Eval Result: ${json.data.correct ? "OBJECTIVE_SATISFIED" : "MISSED_TARGET"}`,
        ]);

        if (json.data.correct && json.data.nextStepId) {
          const nextIndex = lab.steps.findIndex((s) => s.id === json.data.nextStepId);
          if (nextIndex !== -1) {
            setTimeout(() => {
              setActiveStepIndex(nextIndex);
            }, 1200);
          }
        }
      }
    } catch {
      setTerminalLogs((prev) => [
        ...prev,
        `[${time}] Error: Network transmission failed.`,
      ]);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleSearchPortalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEndpoint = `${lab.labState.initialUrl}&q=${encodeURIComponent(searchQuery)}`;
    setEndpoint(newEndpoint);
    handleExecuteWorkbench();
  };

  const handleResetSandbox = () => {
    setEndpoint(lab.labState.initialUrl);
    setRequestBody("");
    setAuthHeader("");
    setSearchQuery("");
    setReflectionContent(null);
    setValidationResult(null);
    setShowHint(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Top Header matching reference image */}
      <div className="flex items-center justify-between pb-3 border-b border-arena-border">
        <div className="flex items-center gap-2.5">
          <Skull className="w-5 h-5 text-arena-orange" />
          <span className="font-mono font-extrabold text-lg text-arena-text tracking-wider">
            WEB<span className="text-arena-orange">SECLAB</span>
          </span>
        </div>

        <Link
          href="/labs"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-arena-orange transition-colors"
          id="btn-back-to-labs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Labs</span>
        </Link>
      </div>

      {/* Lab Title Banner */}
      <div className="space-y-2">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1 className="text-xl font-mono font-extrabold text-arena-text">
            {lab.title}
          </h1>
        </div>
        <p className="text-xs font-mono text-zinc-400">
          {lab.scenario}
        </p>
        <div className="flex items-center gap-2 pt-1">
          <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-orange-950/40 text-arena-orange border border-orange-800/60 uppercase">
            {lab.category.replace(/_/g, " ")}
          </span>
          <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-bold bg-yellow-950/40 text-arena-yellow border border-yellow-800/60 capitalize">
            {lab.difficulty}
          </span>
        </div>
      </div>

      {/* Simulated Browser Bar matching reference */}
      <div className="p-2 rounded-xl bg-arena-card border border-arena-border flex items-center gap-3 font-mono text-xs text-zinc-400">
        <div className="flex items-center gap-1.5 text-zinc-500 pl-1">
          <ArrowLeft className="w-3.5 h-3.5 cursor-pointer hover:text-white" />
          <RotateCw className="w-3.5 h-3.5 cursor-pointer hover:text-white ml-1" />
        </div>

        <div className="flex-1 bg-arena-bg border border-arena-border/80 px-3 py-1.5 rounded-lg flex items-center gap-2 text-zinc-300 text-xs">
          <Lock className="w-3 h-3 text-arena-lime" />
          <span className="text-zinc-500 select-none">https://{lab.labState.target.host}</span>
          <span className="text-arena-lime">{endpoint}</span>
        </div>
      </div>

      {/* Main 3-Column Grid matching reference image layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Column (3 Cols): Objective, Status, Difficulty, Points, Get Hint */}
        <div className="lg:col-span-3 space-y-4">
          <div className="p-4 rounded-xl bg-arena-card border border-arena-border space-y-4 font-mono text-xs">
            <div>
              <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">
                STEP {currentStep.stepNumber}: {currentStep.title}
              </div>
              <div className="text-zinc-300 leading-relaxed text-xs font-semibold">
                {currentStep.expectedOutcomeDescription || lab.objective}
              </div>
            </div>

            <div className="pt-2 border-t border-arena-border/60">
              <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">
                STATUS
              </div>
              <div className="text-arena-yellow font-bold flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-arena-yellow animate-ping" />
                <span>{validationResult?.isLabCompleted ? "COMPLETED" : "In Progress"}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-arena-border/60">
              <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">
                DIFFICULTY
              </div>
              <div className="text-zinc-300 font-bold capitalize">
                {lab.difficulty}
              </div>
            </div>

            <div className="pt-2 border-t border-arena-border/60">
              <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">
                REWARD
              </div>
              <div className="text-arena-yellow font-bold text-sm">
                {lab.points} XP
              </div>
            </div>

            {/* GET HINT Button */}
            <div className="pt-2 border-t border-arena-border/60">
              {showHint ? (
                <div className="p-2.5 rounded-lg bg-yellow-950/30 border border-yellow-800/60 text-[11px] text-yellow-300 space-y-1">
                  <div className="font-bold flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-arena-yellow" />
                    <span>Static Step Hint:</span>
                  </div>
                  <p>{currentStep.hint || "Analyze how parameters interact with backend evaluation."}</p>
                </div>
              ) : (
                <button
                  onClick={() => setShowHint(true)}
                  id="btn-get-hint"
                  className="w-full py-2.5 rounded-lg bg-arena-bg border border-arena-orange text-arena-orange font-bold text-xs hover:bg-arena-orange/10 shadow-neon-orange-sm transition-all flex items-center justify-center gap-1.5"
                >
                  <Lightbulb className="w-3.5 h-3.5 text-arena-orange" />
                  <span>STATIC HINT</span>
                </button>
              )}
            </div>
          </div>

          {/* AI Cyber Mentor Interactive Box */}
          <div className="p-4 rounded-xl bg-arena-card border border-arena-lime/30 space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-arena-border/60">
              <div className="flex items-center gap-1.5 text-arena-lime font-bold">
                <Sparkles className="w-4 h-4 animate-pulse" />
                <span>AI Cyber Mentor</span>
              </div>
              <span className="text-[10px] text-zinc-400 bg-arena-bg px-1.5 py-0.5 rounded border border-arena-border">
                Socratic
              </span>
            </div>

            {/* Mode Selectors */}
            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => handleAskMentor("lab_guidance")}
                disabled={isAskingAI}
                id="btn-lab-mentor-guidance"
                className={`p-1.5 rounded text-[11px] font-semibold transition-colors text-center ${
                  mentorMode === "lab_guidance" && aiResponse
                    ? "bg-arena-lime text-black"
                    : "bg-arena-bg text-zinc-300 hover:text-white border border-arena-border"
                }`}
              >
                Step Guidance
              </button>
              <button
                onClick={() => handleAskMentor("progressive_hint", 1)}
                disabled={isAskingAI}
                id="btn-lab-mentor-hint"
                className={`p-1.5 rounded text-[11px] font-semibold transition-colors text-center ${
                  mentorMode === "progressive_hint" && aiResponse
                    ? "bg-arena-lime text-black"
                    : "bg-arena-bg text-zinc-300 hover:text-white border border-arena-border"
                }`}
              >
                Socratic Hint
              </button>
              <button
                onClick={() => handleAskMentor("concept_explanation")}
                disabled={isAskingAI}
                id="btn-lab-mentor-concept"
                className={`p-1.5 rounded text-[11px] font-semibold transition-colors text-center ${
                  mentorMode === "concept_explanation" && aiResponse
                    ? "bg-arena-lime text-black"
                    : "bg-arena-bg text-zinc-300 hover:text-white border border-arena-border"
                }`}
              >
                Concept Flaw
              </button>
              <button
                onClick={() => handleAskMentor("remediation_explanation")}
                disabled={isAskingAI}
                id="btn-lab-mentor-remediation"
                className={`p-1.5 rounded text-[11px] font-semibold transition-colors text-center ${
                  mentorMode === "remediation_explanation" && aiResponse
                    ? "bg-arena-lime text-black"
                    : "bg-arena-bg text-zinc-300 hover:text-white border border-arena-border"
                }`}
              >
                Remediation
              </button>
            </div>

            {/* Hint Level Selection */}
            {mentorMode === "progressive_hint" && (
              <div className="flex items-center justify-between gap-1 pt-1">
                <span className="text-[10px] text-zinc-400">Level:</span>
                <div className="flex items-center gap-1">
                  {([1, 2, 3] as const).map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => handleAskMentor("progressive_hint", lvl)}
                      disabled={isAskingAI}
                      className={`px-2 py-0.5 rounded text-[10px] ${
                        activeHintLevel === lvl
                          ? "bg-arena-lime text-black font-bold"
                          : "bg-arena-bg text-zinc-400 border border-arena-border"
                      }`}
                    >
                      L{lvl}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Loading Indicator */}
            {isAskingAI && (
              <div className="p-3 rounded-lg bg-arena-bg border border-arena-border text-center text-arena-lime animate-pulse space-y-1">
                <Sparkles className="w-3.5 h-3.5 mx-auto animate-spin" />
                <div className="text-[10px]">Analyzing lab scenario...</div>
              </div>
            )}

            {/* Mentor Output */}
            {aiResponse && !isAskingAI && (
              <div className="p-2.5 rounded-lg bg-arena-bg border border-arena-border space-y-2 text-[11px]">
                <div className="flex items-center justify-between text-[10px] text-zinc-500 pb-1 border-b border-arena-border/50">
                  <span className="text-arena-lime font-bold">Mentor Advice</span>
                  <span>{aiResponse.isFallback ? "Offline Fallback" : aiResponse.model}</span>
                </div>
                <div className="text-zinc-300 whitespace-pre-wrap leading-relaxed text-[11px]">
                  {aiResponse.guidance}
                </div>
                {aiResponse.keyTakeaway && (
                  <div className="p-1.5 rounded bg-yellow-950/20 border border-yellow-800/40 text-[10px] text-arena-yellow">
                    💡 {aiResponse.keyTakeaway}
                  </div>
                )}
                {aiResponse.remediationCode && (
                  <pre className="p-2 rounded bg-black/70 border border-arena-border text-[10px] text-zinc-200 overflow-x-auto">
                    {aiResponse.remediationCode}
                  </pre>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Center Column (6 Cols): Target Simulation, Reflection, YOUR PAYLOAD & Live TERMINAL */}
        <div className="lg:col-span-6 space-y-4">
          {/* Target Interactive Simulator Card */}
          <div className="p-5 rounded-xl bg-arena-card border border-arena-border space-y-4">
            <h2 className="text-sm font-mono font-bold text-arena-text">
              Target Application Simulation
            </h2>

            <form onSubmit={handleSearchPortalSubmit} className="space-y-2">
              <label
                htmlFor="target-search-field"
                className="block text-xs font-mono text-zinc-400"
              >
                Search portal / parameter injection:
              </label>
              <div className="flex gap-2">
                <input
                  id="target-search-field"
                  type="text"
                  placeholder="Enter query or probe string..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-arena-bg border border-arena-border px-3 py-2 rounded-lg text-xs font-mono text-arena-text focus:outline-none focus:border-arena-orange"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-arena-orange text-black font-mono text-xs font-bold hover:bg-arena-orange-hover shadow-neon-orange transition-all"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Reflection / Output Area */}
            <div className="space-y-1.5 pt-2">
              <div className="text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider">
                REFLECTION AREA
              </div>
              <div
                className="p-3 rounded-lg bg-arena-bg border border-arena-border font-mono text-xs text-arena-orange min-h-[42px] flex items-center"
                id="reflection-output"
              >
                {reflectionContent ? (
                  <span>Hello, <code>{reflectionContent}</code></span>
                ) : (
                  <span className="text-zinc-600">Awaiting user input reflection...</span>
                )}
              </div>
            </div>
          </div>

          {/* YOUR PAYLOAD & HTTP Crafting Workbench */}
          <div className="p-4 rounded-xl bg-arena-card border border-arena-border space-y-3">
            <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400 uppercase font-bold tracking-wider">
              <span>YOUR PAYLOAD & WORKBENCH</span>
              <button
                type="button"
                onClick={handleResetSandbox}
                className="text-zinc-500 hover:text-white flex items-center gap-1"
                title="Reset Workbench"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            <form onSubmit={handleExecuteWorkbench} className="space-y-3">
              <div className="flex flex-col sm:flex-row gap-2">
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value as "GET" | "POST" | "PUT" | "DELETE")}
                  id="lab-method-select"
                  aria-label="HTTP Method"
                  className="bg-arena-bg border border-arena-border text-arena-text px-3 py-2 rounded-lg text-xs font-mono font-bold focus:outline-none focus:border-arena-orange"
                >
                  <option value="GET">GET</option>
                  <option value="POST">POST</option>
                  <option value="PUT">PUT</option>
                  <option value="DELETE">DELETE</option>
                </select>

                <input
                  type="text"
                  value={endpoint}
                  onChange={(e) => setEndpoint(e.target.value)}
                  placeholder="/api/endpoint?param=val"
                  id="lab-endpoint-input"
                  className="flex-1 bg-arena-bg border border-arena-border px-3.5 py-2 rounded-lg text-xs font-mono text-arena-text focus:outline-none focus:border-arena-orange"
                />

                <button
                  type="submit"
                  disabled={isExecuting}
                  id="btn-execute-payload"
                  className="px-5 py-2 rounded-lg bg-arena-orange text-black font-mono text-xs font-extrabold hover:bg-arena-orange-hover shadow-neon-orange transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>EXECUTE</span>
                </button>
              </div>

              {/* Optional Authorization Header */}
              <div>
                <label
                  htmlFor="lab-auth-header-input"
                  className="block text-[10px] font-mono text-zinc-500 mb-1"
                >
                  Authorization Header (e.g. Bearer JWT):
                </label>
                <input
                  id="lab-auth-header-input"
                  type="text"
                  value={authHeader}
                  onChange={(e) => setAuthHeader(e.target.value)}
                  placeholder="Bearer eyJhbGciOiJub25lIn0..."
                  className="w-full bg-arena-bg border border-arena-border px-3 py-1.5 rounded text-xs font-mono text-arena-text focus:outline-none focus:border-arena-orange"
                />
              </div>

              {/* Request Body for POST/PUT */}
              {method !== "GET" && (
                <div>
                  <label
                    htmlFor="lab-request-body-input"
                    className="block text-[10px] font-mono text-zinc-500 mb-1"
                  >
                    Request Body (JSON / Form Data):
                  </label>
                  <textarea
                    id="lab-request-body-input"
                    rows={2}
                    value={requestBody}
                    onChange={(e) => setRequestBody(e.target.value)}
                    placeholder='{"role": "admin"}'
                    className="w-full bg-arena-bg border border-arena-border p-2.5 rounded text-xs font-mono text-arena-text focus:outline-none focus:border-arena-orange"
                  />
                </div>
              )}
            </form>
          </div>

          {/* Embedded Terminal Window */}
          <div className="rounded-xl bg-arena-bg border border-arena-border overflow-hidden font-mono text-xs">
            {/* Terminal Header */}
            <div className="px-3.5 py-2 bg-arena-card border-b border-arena-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-arena-orange" />
                <span className="text-[11px] font-bold text-arena-text uppercase tracking-wider">
                  TERMINAL
                </span>
              </div>
              <div className="flex items-center gap-1 text-zinc-500">
                <Minus className="w-3 h-3 hover:text-white cursor-pointer" />
                <X className="w-3 h-3 hover:text-white cursor-pointer" />
              </div>
            </div>

            {/* Terminal Body */}
            <div className="p-3.5 max-h-48 overflow-y-auto space-y-1 text-zinc-400 text-[11px] leading-relaxed select-text" id="terminal-logs-window">
              {terminalLogs.map((line, idx) => (
                <div
                  key={idx}
                  className={
                    line.includes("OBJECTIVE_SATISFIED") || line.includes("good luck")
                      ? "text-arena-lime font-bold"
                      : line.includes("Error") || line.includes("MISSED_TARGET")
                      ? "text-red-400"
                      : "text-zinc-400"
                  }
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (3 Cols): LAB PROGRESS Checklist */}
        <div className="lg:col-span-3 space-y-4">
          <div className="p-4 rounded-xl bg-arena-card border border-arena-border space-y-4 font-mono text-xs">
            <div className="text-[11px] font-bold text-arena-orange uppercase tracking-wider">
              LAB PROGRESS
            </div>

            {/* Checklist Items */}
            <div className="space-y-3">
              {lab.steps.map((step, idx) => {
                const isPassed = idx < activeStepIndex || (validationResult?.isLabCompleted && idx === activeStepIndex);
                const isCurrent = idx === activeStepIndex && !validationResult?.isLabCompleted;

                return (
                  <button
                    key={step.id}
                    onClick={() => setActiveStepIndex(idx)}
                    className={`w-full text-left flex items-start gap-2.5 transition-colors ${
                      isPassed
                        ? "text-arena-lime font-semibold"
                        : isCurrent
                        ? "text-arena-orange font-bold"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {isPassed ? (
                      <CheckCircle2 className="w-4 h-4 text-arena-lime shrink-0 mt-0.5" />
                    ) : isCurrent ? (
                      <Target className="w-4 h-4 text-arena-orange shrink-0 mt-0.5 animate-pulse" />
                    ) : (
                      <Lock className="w-4 h-4 text-zinc-600 shrink-0 mt-0.5" />
                    )}
                    <span className="text-xs leading-relaxed">{step.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Reward Box */}
            <div className="pt-3 border-t border-arena-border/60">
              <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">
                REWARD
              </div>
              <div className="text-arena-yellow font-bold text-base flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span>{lab.points} XP</span>
              </div>
            </div>

            {/* Flag Reveal Box */}
            <div className="pt-3 border-t border-arena-border/60">
              <div className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider mb-1">
                FLAG
              </div>
              <div
                className={`p-2.5 rounded-lg border font-mono text-xs break-all font-bold ${
                  capturedFlag
                    ? "bg-orange-950/30 border-orange-800/80 text-arena-orange shadow-neon-orange-sm"
                    : "bg-arena-bg border-arena-border text-zinc-600"
                }`}
                id="captured-flag-box"
              >
                {capturedFlag || "HACKARENA{...}"}
              </div>
            </div>
          </div>

          {/* Post-Solve Educational Breakdown */}
          {validationResult?.isLabCompleted && validationResult.explanation && (
            <div className="p-4 rounded-xl bg-arena-card border border-arena-lime/50 space-y-3 font-mono text-xs">
              <div className="font-bold text-arena-lime flex items-center gap-1.5">
                <BookOpen className="w-4 h-4" />
                <span>Vulnerability Analysis</span>
              </div>
              <p className="text-[11px] text-zinc-300 leading-relaxed">
                {validationResult.explanation}
              </p>
              {validationResult.remediation && (
                <div className="pt-2 border-t border-arena-border/60 space-y-1">
                  <div className="font-bold text-arena-yellow flex items-center gap-1.5">
                    <FileCode className="w-3.5 h-3.5" />
                    <span>Defensive Remediation</span>
                  </div>
                  <pre className="text-[10px] text-zinc-300 whitespace-pre-wrap bg-arena-bg p-2 rounded border border-arena-border">
                    {validationResult.remediation}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
