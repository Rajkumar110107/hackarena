"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { UserProgress } from "@/types";
import { SmartRecommendationsWidget } from "@/components/learning/SmartRecommendationsWidget";
import {
  Flame,
  Shield,
  Globe,
  Lock,
  Skull,
  FlaskConical,
  Play,
  TrendingUp,
} from "lucide-react";

export default function DashboardPage() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    fetch("/api/progress")
      .then((res) => res.json())
      .then((json) => {
        if (json.data) {
          setProgress(json.data);
        }
      })
      .catch(() => {});
  }, []);

  const totalXP = progress?.totalXP ?? 1475;
  const level = progress?.rankInfo.level ?? 6;
  const levelProgress = progress?.rankInfo.progressPercentage ?? 21;
  const streakDays = progress?.currentStreakDays ?? 7;
  const solvedCount = progress?.solvedChallenges.length ?? 4;
  const labsCount = progress?.completedLabs.length ?? 3;
  const accuracy = progress?.accuracy ?? 58;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Dashboard Top Header matching reference */}
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
            OPERATIVE OVERVIEW
          </div>
          <h1 className="text-2xl font-mono font-extrabold text-arena-lime uppercase tracking-wider">
            DASHBOARD
          </h1>
        </div>
      </div>

      {/* Welcome Banner matching reference */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-arena-border/60">
        <div>
          <div className="text-xs font-mono text-zinc-400">Welcome back,</div>
          <div className="flex items-center gap-3">
            <span className="text-2xl font-mono font-extrabold text-arena-text uppercase tracking-wide">
              {progress?.displayName || "RAJKUMAR"}
            </span>
            <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-arena-yellow/10 text-arena-yellow border border-arena-yellow/40">
              Rank #142
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Left Main Widgets / Right Badges Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Level, Streak, Stats & Continue Learning */}
        <div className="lg:col-span-8 space-y-6">
          {/* Level & Streak Twin Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            {/* Level Card */}
            <div className="sm:col-span-7 p-5 rounded-2xl bg-arena-card border border-arena-border relative overflow-hidden group hover:border-arena-lime/50 transition-colors">
              <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider font-bold">
                OPERATIVE LEVEL
              </div>
              <div className="text-4xl font-mono font-extrabold text-arena-lime mt-1 text-glow-lime" id="operative-level-badge">
                {level}
              </div>

              {/* Progress Bar */}
              <div className="mt-5 space-y-1.5">
                <div className="w-full h-2.5 bg-arena-bg rounded-full overflow-hidden border border-arena-border">
                  <div
                    className="h-full bg-gradient-to-r from-arena-yellow to-arena-lime rounded-full shadow-neon-lime-sm transition-all duration-500"
                    style={{ width: `${levelProgress}%` }}
                  />
                </div>
                <div className="text-right text-[11px] font-mono text-zinc-400 font-semibold">
                  <span className="text-arena-yellow" id="operative-total-xp">{totalXP.toLocaleString()}</span> / {((level * 250) + 500).toLocaleString()} XP
                </div>
              </div>
            </div>

            {/* Streak Card */}
            <div className="sm:col-span-5 p-5 rounded-2xl bg-arena-card border border-arena-border relative overflow-hidden group hover:border-arena-orange/50 transition-colors flex flex-col justify-between">
              <div>
                <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider font-bold">
                  STREAK
                </div>
                <div className="flex items-center gap-2 mt-1">
                  <Flame className="w-6 h-6 text-arena-orange fill-arena-orange animate-pulse" />
                  <span className="text-2xl font-mono font-extrabold text-arena-text" id="operative-streak-badge">
                    {streakDays} DAYS
                  </span>
                </div>
              </div>

              <div className="text-[11px] font-mono text-zinc-500 flex items-center gap-1 mt-4">
                <TrendingUp className="w-3.5 h-3.5 text-arena-orange" />
                <span>Active Streak Bonus +15%</span>
              </div>
            </div>
          </div>

          {/* 4 Stat Metrics Row matching reference */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-arena-card border border-arena-border text-center">
              <div className="text-2xl font-mono font-bold text-arena-text" id="stat-solved-count">{solvedCount}</div>
              <div className="text-[10px] font-mono text-zinc-500 uppercase mt-0.5">
                Challenges Solved
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-arena-card border border-arena-border text-center">
              <div className="text-2xl font-mono font-bold text-arena-text" id="stat-labs-count">{labsCount}</div>
              <div className="text-[10px] font-mono text-zinc-500 uppercase mt-0.5">
                Labs Completed
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-arena-card border border-arena-border text-center">
              <div className="text-2xl font-mono font-bold text-arena-lime" id="stat-accuracy">{accuracy}%</div>
              <div className="text-[10px] font-mono text-zinc-500 uppercase mt-0.5">
                Accuracy
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-arena-card border border-arena-border text-center">
              <div className="text-2xl font-mono font-bold text-arena-yellow" id="stat-total-xp">{totalXP.toLocaleString()}</div>
              <div className="text-[10px] font-mono text-zinc-500 uppercase mt-0.5">
                Total XP
              </div>
            </div>
          </div>

          {/* Smart AI Learning Engine Recommendations */}
          <SmartRecommendationsWidget />

          {/* Continue Learning Widget matching reference */}
          <div className="space-y-3">
            <div className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider">
              CONTINUE LEARNING
            </div>

            <div className="p-5 rounded-2xl bg-arena-card border border-arena-border flex flex-col sm:flex-row sm:items-center justify-between gap-4 group hover:border-arena-lime/50 transition-colors">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-arena-bg border border-arena-border flex items-center justify-center text-arena-lime shadow-neon-lime-sm shrink-0">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs font-mono text-zinc-500">Web Security</div>
                  <div className="text-base font-mono font-bold text-arena-text group-hover:text-arena-lime transition-colors">
                    SQL Injection Basics
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="w-36 h-2 bg-arena-bg rounded-full overflow-hidden border border-arena-border">
                      <div
                        className="h-full bg-arena-lime rounded-full"
                        style={{ width: "70%" }}
                      />
                    </div>
                    <span className="text-[11px] font-mono text-zinc-400">
                      Progress 70%
                    </span>
                  </div>
                </div>
              </div>

              <Link href="/labs/lab_sqli_union_auth">
                <button className="px-5 py-2.5 rounded-xl bg-arena-lime text-black font-mono text-xs font-extrabold hover:bg-arena-lime-hover shadow-neon-lime transition-all active:scale-95 flex items-center gap-1.5">
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>RESUME</span>
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Right 4 Cols: Recent Badges matching reference */}
        <div className="lg:col-span-4 space-y-4">
          <div className="p-5 rounded-2xl bg-arena-card border border-arena-border space-y-4">
            <div className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-wider">
              RECENT BADGES
            </div>

            <div className="space-y-3 font-mono">
              <div className="p-3 rounded-xl bg-arena-bg border border-arena-border flex items-center gap-3 group hover:border-arena-lime/40 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-arena-card border border-arena-lime/40 flex items-center justify-center text-arena-lime shadow-neon-lime-sm">
                  <Globe className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-arena-text group-hover:text-arena-lime transition-colors">
                    Web Hunter
                  </div>
                  <div className="text-[10px] text-zinc-500">
                    Solved 3+ Web Security flaws
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-arena-bg border border-arena-border flex items-center gap-3 group hover:border-arena-yellow/40 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-arena-card border border-arena-yellow/40 flex items-center justify-center text-arena-yellow">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-arena-text group-hover:text-arena-yellow transition-colors">
                    Crypto Cracker
                  </div>
                  <div className="text-[10px] text-zinc-500">
                    Broken XOR key entropy
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-arena-bg border border-arena-border flex items-center gap-3 group hover:border-arena-orange/40 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-arena-card border border-arena-orange/40 flex items-center justify-center text-arena-orange shadow-neon-orange-sm">
                  <Skull className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-arena-text group-hover:text-arena-orange transition-colors">
                    First Blood
                  </div>
                  <div className="text-[10px] text-zinc-500">
                    First to submit valid flag
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-arena-bg border border-arena-border flex items-center gap-3 group hover:border-arena-lime/40 transition-colors">
                <div className="w-10 h-10 rounded-lg bg-arena-card border border-arena-lime/40 flex items-center justify-center text-arena-lime">
                  <FlaskConical className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-arena-text group-hover:text-arena-lime transition-colors">
                    Lab Explorer
                  </div>
                  <div className="text-[10px] text-zinc-500">
                    Completed live WebSecLab
                  </div>
                </div>
              </div>
            </div>

            <Link href="/profile" className="block pt-2">
              <button className="w-full py-2.5 rounded-xl bg-arena-bg border border-arena-border text-zinc-300 font-mono text-xs font-bold hover:border-arena-lime/50 hover:text-white transition-all text-center">
                View All Badges
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
