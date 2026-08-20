"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lab, LabCategory } from "@/types";
import { Badge } from "../shared/Badge";
import { Card } from "../shared/Card";
import { FlaskConical, Clock, Layers, ArrowRight, Search, Shield, Target } from "lucide-react";

interface LabListProps {
  initialLabs: readonly Lab[];
}

export const LabList: React.FC<LabListProps> = ({ initialLabs }) => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<LabCategory | "all">("all");

  const filtered = initialLabs.filter((lab) => {
    if (selectedCategory !== "all" && lab.category !== selectedCategory) {
      return false;
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        lab.title.toLowerCase().includes(q) ||
        lab.vulnerability.toLowerCase().includes(q) ||
        lab.scenario.toLowerCase().includes(q) ||
        lab.objective.toLowerCase().includes(q) ||
        lab.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-mono font-bold text-arena-text flex items-center gap-2.5">
            <FlaskConical className="w-6 h-6 text-arena-orange" />
            WebSecLab Environments
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Controlled interactive laboratory sandboxes. Exploit real application vulnerabilities step-by-step.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search web laboratories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            id="lab-search-input"
            className="w-full bg-arena-panel border border-arena-border pl-9 pr-4 py-2 rounded text-sm text-arena-text placeholder:text-zinc-500 focus:outline-none focus:border-arena-orange font-mono"
          />
        </div>
      </div>

      {/* Categories Filter */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-b border-arena-border pb-4">
        <span className="text-xs font-mono text-zinc-400 mr-2">Vulnerability Track:</span>
        {(
          [
            "all",
            "sql_injection",
            "xss",
            "authentication",
            "access_control",
            "security_headers",
            "api_security",
          ] as const
        ).map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            id={`filter-lab-cat-${cat}`}
            className={`px-3 py-1 rounded text-xs font-mono transition-colors ${
              selectedCategory === cat
                ? "bg-arena-orange text-black font-semibold"
                : "bg-arena-panel text-zinc-400 hover:text-white border border-arena-border"
            }`}
          >
            {cat === "all" ? "ALL" : cat.replace(/_/g, " ").toUpperCase()}
          </button>
        ))}
      </div>

      {/* Labs List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5" id="labs-grid">
        {filtered.map((lab) => (
          <Link
            key={lab.id}
            href={`/labs/${lab.id}`}
            id={`lab-card-${lab.id}`}
            className="block group"
          >
            <Card variant="interactive" className="h-full flex flex-col justify-between hover:border-arena-orange/60">
              <div>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Badge variant="orange">
                      {lab.category.replace(/_/g, " ").toUpperCase()}
                    </Badge>
                    <Badge difficulty={lab.difficulty}>
                      {lab.difficulty.toUpperCase()}
                    </Badge>
                  </div>
                  <span className="font-mono text-xs font-semibold text-arena-yellow whitespace-nowrap">
                    +{lab.points} XP
                  </span>
                </div>

                <h3 className="text-base font-mono font-semibold text-arena-text group-hover:text-arena-orange transition-colors">
                  {lab.title}
                </h3>
                
                <div className="text-[11px] font-mono text-arena-yellow/90 mt-1 font-semibold">
                  Vuln: {lab.vulnerability}
                </div>

                <p className="text-xs text-zinc-400 mt-2 leading-relaxed font-mono line-clamp-2">
                  {lab.scenario}
                </p>

                {/* Target Objective */}
                <div className="mt-3 text-[11px] font-mono text-zinc-400 flex items-start gap-1.5 line-clamp-1">
                  <Target className="w-3.5 h-3.5 text-arena-orange shrink-0 mt-0.5" />
                  <span><strong>Objective:</strong> {lab.objective}</span>
                </div>

                {/* Simulated Target Details */}
                <div className="mt-3.5 p-2.5 rounded bg-arena-bg border border-arena-border text-[11px] font-mono text-zinc-400 space-y-1">
                  <div className="flex items-center gap-1.5 text-zinc-300">
                    <Shield className="w-3.5 h-3.5 text-arena-orange" />
                    <span>Target: {lab.labState.target.host}</span>
                  </div>
                  <div className="text-zinc-500">
                    Stack: {lab.labState.target.framework}
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-arena-border/60 flex items-center justify-between text-xs font-mono text-zinc-500">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Layers className="w-3.5 h-3.5 text-zinc-400" />
                    {lab.steps.length} Steps
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-zinc-400" />
                    ~{lab.estimatedMinutes}m
                  </span>
                </div>
                <div className="flex items-center gap-1 text-arena-orange group-hover:translate-x-1 transition-transform font-bold">
                  <span>Launch Lab</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Card>
          </Link>
        ))}

        {filtered.length === 0 && (
          <div className="col-span-full py-12 text-center text-zinc-500 font-mono text-sm border border-dashed border-arena-border rounded-lg">
            No WebSecLab environments match the active filter criteria.
          </div>
        )}
      </div>
    </div>
  );
};
