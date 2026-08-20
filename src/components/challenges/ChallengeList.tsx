"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Challenge, Category, Difficulty } from "@/types";
import {
  Database,
  Shield,
  Lock,
  Eye,
  Globe,
  Terminal,
  Cpu,
  Search,
  ChevronDown,
} from "lucide-react";

interface ChallengeListProps {
  initialChallenges: readonly Challenge[];
}

export const ChallengeList: React.FC<ChallengeListProps> = ({ initialChallenges }) => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | "all">("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "solved" | "unsolved">("all");

  const getChallengeIcon = (category: Category) => {
    switch (category) {
      case "web_security":
        return Database;
      case "reconnaissance":
        return Shield;
      case "cryptography":
        return Lock;
      case "digital_forensics":
        return Eye;
      case "network_security":
        return Globe;
      case "linux_security":
        return Terminal;
      case "ctf":
      default:
        return Cpu;
    }
  };

  const filtered = initialChallenges.filter((chal) => {
    if (selectedCategory !== "all" && chal.category !== selectedCategory) {
      return false;
    }
    if (selectedDifficulty !== "all" && chal.difficulty !== selectedDifficulty) {
      return false;
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        chal.title.toLowerCase().includes(q) ||
        chal.description.toLowerCase().includes(q) ||
        chal.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl sm:text-2xl font-mono font-extrabold text-arena-lime uppercase tracking-wider">
          CHALLENGES
        </h1>
      </div>

      {/* Filter Bar matching reference image bottom-left panel */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 pb-2">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Category Dropdown */}
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as Category | "all")}
              id="challenge-cat-select"
              aria-label="Filter by Category"
              className="appearance-none bg-arena-card border border-arena-border text-arena-text text-xs font-mono pl-3.5 pr-8 py-2 rounded-lg focus:outline-none focus:border-arena-lime cursor-pointer"
            >
              <option value="all">All Categories</option>
              <option value="web_security">Web Security</option>
              <option value="reconnaissance">Reconnaissance</option>
              <option value="cryptography">Cryptography</option>
              <option value="network_security">Network Security</option>
              <option value="digital_forensics">Digital Forensics</option>
              <option value="linux_security">Linux Security</option>
              <option value="ctf">CTF</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Difficulty Dropdown */}
          <div className="relative">
            <select
              value={selectedDifficulty}
              onChange={(e) => setSelectedDifficulty(e.target.value as Difficulty | "all")}
              id="challenge-diff-select"
              aria-label="Filter by Difficulty"
              className="appearance-none bg-arena-card border border-arena-border text-arena-text text-xs font-mono pl-3.5 pr-8 py-2 rounded-lg focus:outline-none focus:border-arena-lime cursor-pointer"
            >
              <option value="all">All Difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
              <option value="expert">Expert</option>
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-zinc-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Status Filter Pills matching reference: All, Solved, Unsolved */}
          <div className="flex items-center gap-1 bg-arena-card p-1 rounded-lg border border-arena-border">
            {(["all", "solved", "unsolved"] as const).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                id={`filter-status-${status}`}
                className={`px-3 py-1 rounded text-xs font-mono font-semibold transition-all ${
                  statusFilter === status
                    ? "bg-arena-lime text-black shadow-neon-lime-sm"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Search Input matching reference */}
        <div className="relative w-full md:w-64">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search challenges..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            id="challenge-search-input"
            className="w-full bg-arena-card border border-arena-border pl-9 pr-4 py-2 rounded-lg text-xs text-arena-text placeholder:text-zinc-600 focus:outline-none focus:border-arena-lime font-mono"
          />
        </div>
      </div>

      {/* Challenges List Items matching reference image list styling */}
      <div className="space-y-3" id="challenges-list">
        {filtered.map((chal) => {
          const Icon = getChallengeIcon(chal.category);

          return (
            <div
              key={chal.id}
              id={`challenge-item-${chal.id}`}
              className="p-4 rounded-xl bg-arena-card border border-arena-border flex flex-col md:flex-row md:items-center justify-between gap-4 group hover:border-arena-lime/60 transition-all duration-150"
            >
              {/* Left Side: Neon Icon + Title + Category + Difficulty + Description */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-arena-bg border border-arena-border flex items-center justify-center text-arena-lime shadow-neon-lime-sm group-hover:scale-105 transition-transform shrink-0">
                  <Icon className="w-6 h-6" />
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="text-base font-mono font-bold text-arena-text group-hover:text-arena-lime transition-colors">
                      {chal.title}
                    </h2>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-lime-950/40 text-lime-400 border border-lime-800/60">
                      {chal.category.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-yellow-950/40 text-yellow-400 border border-yellow-800/60 capitalize">
                      {chal.difficulty}
                    </span>
                  </div>

                  <p className="text-xs font-mono text-zinc-400 line-clamp-1 max-w-xl">
                    {chal.description}
                  </p>
                </div>
              </div>

              {/* Right Side: XP Badge + Bright Lime SOLVE Button */}
              <div className="flex items-center justify-between md:justify-end gap-5 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-arena-border/50">
                <span className="font-mono text-xs font-bold text-arena-lime">
                  +{chal.points} XP
                </span>

                <Link href={`/challenges/${chal.id}`} id={`btn-solve-${chal.id}`}>
                  <button className="px-5 py-2 rounded-lg bg-arena-lime text-black font-mono text-xs font-extrabold hover:bg-arena-lime-hover shadow-neon-lime transition-all active:scale-95">
                    SOLVE
                  </button>
                </Link>
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="py-12 text-center text-zinc-500 font-mono text-xs border border-dashed border-arena-border rounded-xl">
            No challenges match the active filter criteria.
          </div>
        )}
      </div>
    </div>
  );
};
