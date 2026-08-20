"use client";

import React, { useState } from "react";
import { UserProgress, SmartLearningRecommendations } from "@/types";
import { Card } from "../shared/Card";
import { Badge } from "../shared/Badge";
import { SmartRecommendationsWidget } from "../learning/SmartRecommendationsWidget";
import {
  User,
  Shield,
  Zap,
  Flame,
  Award,
  CheckCircle2,
  Calendar,
  Layers,
  Lock,
  Globe,
  Compass,
  KeyRound,
  Search,
  Cpu,
  Database,
  Crown,
  Target,
  FlaskConical,
  Clock,
  Sparkles,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

interface ProfileStatsProps {
  progress: UserProgress;
  recommendations?: SmartLearningRecommendations | null;
}

const getBadgeIcon = (iconName: string, isUnlocked: boolean) => {
  const className = `w-5 h-5 ${isUnlocked ? "text-arena-yellow" : "text-zinc-600"}`;
  switch (iconName) {
    case "Flame":
      return <Flame className={className} />;
    case "Globe":
      return <Globe className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "KeyRound":
      return <KeyRound className={className} />;
    case "Search":
      return <Search className={className} />;
    case "Cpu":
      return <Cpu className={className} />;
    case "Database":
      return <Database className={className} />;
    case "Zap":
      return <Zap className={className} />;
    case "Crown":
      return <Crown className={className} />;
    default:
      return <Award className={className} />;
  }
};

export const ProfileStats: React.FC<ProfileStatsProps> = ({
  progress,
  recommendations,
}) => {
  const { rankInfo } = progress;
  const [badgeFilter, setBadgeFilter] = useState<"all" | "unlocked" | "locked">("all");
  const [activeTab, setActiveTab] = useState<"overview" | "categories" | "badges" | "history">("overview");

  const unlockedBadgesCount = progress.badges.filter((b) => b.isUnlocked).length;
  const filteredBadges = progress.badges.filter((b) => {
    if (badgeFilter === "unlocked") return b.isUnlocked;
    if (badgeFilter === "locked") return !b.isUnlocked;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Hero Card */}
      <Card variant="panel" className="border-arena-border relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-arena-lime/5 rounded-full blur-3xl -z-10 pointer-events-none" />
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-arena-bg border-2 border-arena-lime/60 flex items-center justify-center text-arena-lime font-mono text-2xl font-bold shadow-neon-lime-sm">
                <User className="w-10 h-10 text-arena-lime" />
              </div>
              <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded bg-arena-bg border border-arena-border text-[10px] font-mono text-arena-lime font-bold">
                PRO
              </div>
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-mono font-bold text-arena-text" id="profile-display-name">
                  {progress.displayName}
                </h1>
                <Badge variant="lime" id="profile-level">
                  LEVEL {rankInfo.level}
                </Badge>
                <span
                  className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-arena-lime/10 text-arena-lime border border-arena-lime/30"
                  id="profile-rank"
                >
                  {rankInfo.currentRank}
                </span>
              </div>
              <p className="text-sm font-mono text-zinc-400 mt-1">
                <span className="text-arena-lime font-semibold" id="profile-username">
                  @{progress.username}
                </span>{" "}
                • {progress.bio || "Ethical Hacker & WebSecLab Explorer."}
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-2.5 text-xs font-mono text-zinc-500">
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                  Joined Feb 2026
                </span>
                <span className="flex items-center gap-1.5 text-arena-yellow">
                  <Sparkles className="w-3.5 h-3.5" />
                  Top 5% Global Operative
                </span>
              </div>
            </div>
          </div>

          {/* Quick Rank Status Badge */}
          <div className="p-4 rounded-xl bg-arena-bg border border-arena-border font-mono text-xs w-full md:w-auto min-w-[200px]">
            <div className="text-zinc-500 uppercase tracking-wider text-[10px]">CURRENT STANDING</div>
            <div className="text-base font-bold text-arena-text mt-0.5 flex items-center justify-between">
              <span className="text-arena-lime">{rankInfo.currentRank}</span>
              <Shield className="w-4 h-4 text-arena-lime" />
            </div>
            <div className="mt-2 text-[11px] text-zinc-400">
              {rankInfo.nextRank ? (
                <>
                  Next: <span className="text-arena-yellow">{rankInfo.nextRank}</span> ({rankInfo.xpToNextRank} XP)
                </>
              ) : (
                <span className="text-arena-lime">Apex Grandmaster Tier Reached</span>
              )}
            </div>
          </div>
        </div>

        {/* Rank Progression Bar */}
        <div className="mt-6 pt-5 border-t border-arena-border/60">
          <div className="flex items-center justify-between text-xs font-mono mb-2">
            <span className="text-zinc-400">
              Rank Tier Progression: <strong className="text-arena-lime">{rankInfo.currentRank}</strong>
            </span>
            <span className="text-zinc-400 font-bold">
              {rankInfo.progressPercentage}% to next tier
            </span>
          </div>
          <div className="w-full h-3 bg-arena-bg border border-arena-border rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-gradient-to-r from-arena-lime via-arena-yellow to-arena-orange rounded-full shadow-neon-lime-sm transition-all duration-500"
              style={{ width: `${rankInfo.progressPercentage}%` }}
            />
          </div>
        </div>
      </Card>

      {/* 6 Key Metrics Grid matching all requirements */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 font-mono">
        {/* 1. Total XP */}
        <div className="p-4 rounded-xl bg-arena-card border border-arena-border relative group hover:border-arena-yellow/50 transition-colors">
          <div className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-arena-yellow fill-current" />
            Total XP
          </div>
          <div className="text-2xl font-extrabold text-arena-yellow mt-1" id="profile-total-xp">
            {progress.totalXP.toLocaleString()}
          </div>
          <div className="text-[10px] text-zinc-500 mt-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-arena-yellow" />
            Lifetime XP
          </div>
        </div>

        {/* 2. Level */}
        <div className="p-4 rounded-xl bg-arena-card border border-arena-border relative group hover:border-arena-lime/50 transition-colors">
          <div className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-arena-lime" />
            Level
          </div>
          <div className="text-2xl font-extrabold text-arena-lime mt-1" id="profile-level-stat">
            {rankInfo.level}
          </div>
          <div className="text-[10px] text-zinc-500 mt-1">
            Tier {rankInfo.level} Operative
          </div>
        </div>

        {/* 3. Streak */}
        <div className="p-4 rounded-xl bg-arena-card border border-arena-border relative group hover:border-arena-orange/50 transition-colors">
          <div className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-arena-orange fill-current" />
            Streak
          </div>
          <div className="text-2xl font-extrabold text-arena-orange mt-1" id="profile-streak">
            {progress.currentStreakDays}d
          </div>
          <div className="text-[10px] text-zinc-500 mt-1">
            Best: {progress.longestStreakDays || progress.currentStreakDays}d
          </div>
        </div>

        {/* 4. Challenges Solved */}
        <div className="p-4 rounded-xl bg-arena-card border border-arena-border relative group hover:border-arena-lime/50 transition-colors">
          <div className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
            <Target className="w-3.5 h-3.5 text-arena-lime" />
            Challenges Solved
          </div>
          <div className="text-2xl font-extrabold text-arena-text mt-1" id="profile-challenges-solved">
            {progress.solvedChallenges.length}
          </div>
          <div className="text-[10px] text-zinc-500 mt-1">
            CTF & Flag Targets
          </div>
        </div>

        {/* 5. Labs Completed */}
        <div className="p-4 rounded-xl bg-arena-card border border-arena-border relative group hover:border-arena-lime/50 transition-colors">
          <div className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
            <FlaskConical className="w-3.5 h-3.5 text-arena-lime" />
            Labs Completed
          </div>
          <div className="text-2xl font-extrabold text-arena-text mt-1" id="profile-labs-completed">
            {progress.completedLabs.length}
          </div>
          <div className="text-[10px] text-zinc-500 mt-1">
            WebSecLab Sandboxes
          </div>
        </div>

        {/* 6. Accuracy */}
        <div className="p-4 rounded-xl bg-arena-card border border-arena-border relative group hover:border-arena-lime/50 transition-colors">
          <div className="text-zinc-500 text-[10px] uppercase font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-arena-lime" />
            Accuracy
          </div>
          <div className="text-2xl font-extrabold text-arena-lime mt-1" id="profile-accuracy">
            {progress.accuracy}%
          </div>
          <div className="text-[10px] text-zinc-500 mt-1">
            Solve vs Attempts
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-arena-border pb-2 font-mono text-xs">
        <button
          onClick={() => setActiveTab("overview")}
          className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
            activeTab === "overview"
              ? "bg-arena-lime text-black shadow-neon-lime-sm"
              : "text-zinc-400 hover:text-white hover:bg-arena-card"
          }`}
        >
          Overview & Mastery
        </button>
        <button
          onClick={() => setActiveTab("badges")}
          className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
            activeTab === "badges"
              ? "bg-arena-lime text-black shadow-neon-lime-sm"
              : "text-zinc-400 hover:text-white hover:bg-arena-card"
          }`}
        >
          Badges ({unlockedBadgesCount}/{progress.badges.length})
        </button>
        <button
          onClick={() => setActiveTab("categories")}
          className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
            activeTab === "categories"
              ? "bg-arena-lime text-black shadow-neon-lime-sm"
              : "text-zinc-400 hover:text-white hover:bg-arena-card"
          }`}
        >
          All Categories ({progress.categoryProgress.length})
        </button>
        <button
          onClick={() => setActiveTab("history")}
          className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
            activeTab === "history"
              ? "bg-arena-lime text-black shadow-neon-lime-sm"
              : "text-zinc-400 hover:text-white hover:bg-arena-card"
          }`}
        >
          Activity Log ({progress.solvedChallenges.length + progress.completedLabs.length})
        </button>
      </div>

      {/* Tab: Overview (Category Mastery + Badges Showcase) */}
      {activeTab === "overview" && (
        <div className="space-y-6">
          {/* Smart Learning Engine Recommendations & Weak Area Alert */}
          <SmartRecommendationsWidget initialRecommendations={recommendations} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Category Mastery (7 Cols) */}
          <div className="lg:col-span-7">
            <Card variant="panel">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-mono font-bold text-arena-text flex items-center gap-2">
                  <Layers className="w-4 h-4 text-arena-lime" />
                  Category Progress & Domain Mastery
                </h2>
                <button
                  onClick={() => setActiveTab("categories")}
                  className="text-xs font-mono text-arena-lime hover:underline flex items-center gap-1"
                >
                  View All <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-3 font-mono" id="category-progress-list">
                {progress.categoryProgress.slice(0, 7).map((cat) => (
                  <div
                    key={cat.category}
                    id={`category-${cat.category}`}
                    className="p-3 rounded-lg bg-arena-bg border border-arena-border/70 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="capitalize font-bold text-zinc-200">
                        {cat.category.replace(/_/g, " ")}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-arena-yellow font-semibold">+{cat.totalXPEarned} XP</span>
                        <span className="text-zinc-400">
                          {cat.solvedCount}/{cat.totalCount} ({cat.percentage}%)
                        </span>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-arena-card rounded-full overflow-hidden border border-arena-border/40">
                      <div
                        className="h-full bg-gradient-to-r from-arena-lime to-arena-yellow rounded-full transition-all duration-500"
                        style={{ width: `${cat.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Badges Preview (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            <Card variant="panel">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-mono font-bold text-arena-text flex items-center gap-2">
                  <Award className="w-4 h-4 text-arena-yellow" />
                  Recent Badges & Trophies
                </h2>
                <span className="text-xs font-mono text-arena-yellow font-bold">
                  {unlockedBadgesCount} / {progress.badges.length}
                </span>
              </div>

              <div className="space-y-2.5 font-mono">
                {progress.badges.slice(0, 4).map((badge) => (
                  <div
                    key={badge.id}
                    className={`p-3 rounded-xl border flex items-start gap-3 transition-colors ${
                      badge.isUnlocked
                        ? "bg-arena-bg border-arena-yellow/40"
                        : "bg-arena-bg/40 border-arena-border/50 opacity-60"
                    }`}
                  >
                    <div
                      className={`p-2 rounded-lg border shrink-0 ${
                        badge.isUnlocked
                          ? "bg-yellow-950/30 border-yellow-800/60"
                          : "bg-arena-card border-arena-border"
                      }`}
                    >
                      {badge.isUnlocked ? getBadgeIcon(badge.iconName, true) : <Lock className="w-5 h-5 text-zinc-600" />}
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-arena-text truncate">{badge.title}</span>
                        <span
                          className={`text-[9px] px-1.5 py-0.2 rounded border font-bold ${
                            badge.isUnlocked
                              ? "bg-lime-950/40 text-lime-400 border-lime-800/60"
                              : "bg-zinc-800/50 text-zinc-500 border-zinc-700"
                          }`}
                        >
                          {badge.isUnlocked ? "UNLOCKED" : "LOCKED"}
                        </span>
                      </div>
                      <p className="text-[11px] text-zinc-400 line-clamp-1">{badge.description}</p>
                    </div>
                  </div>
                ))}

                <button
                  onClick={() => setActiveTab("badges")}
                  className="w-full py-2 rounded-lg bg-arena-bg border border-arena-border text-zinc-300 font-mono text-xs font-bold hover:border-arena-lime/50 hover:text-white transition-all text-center mt-2"
                >
                  View All {progress.badges.length} Badges
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>
      )}

      {/* Tab: Badges */}
      {activeTab === "badges" && (
        <Card variant="panel">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-base font-mono font-bold text-arena-text flex items-center gap-2">
                <Award className="w-5 h-5 text-arena-yellow" />
                Operative Achievements & Badge Matrix
              </h2>
              <p className="text-xs font-mono text-zinc-400 mt-0.5">
                Rule-evaluated badges earned by conquering challenges, labs, and hacking streaks.
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex items-center gap-2 font-mono text-xs">
              <button
                onClick={() => setBadgeFilter("all")}
                className={`px-3 py-1 rounded-lg border transition-all ${
                  badgeFilter === "all"
                    ? "bg-arena-lime text-black border-arena-lime font-bold"
                    : "bg-arena-bg border-arena-border text-zinc-400 hover:text-white"
                }`}
              >
                All ({progress.badges.length})
              </button>
              <button
                onClick={() => setBadgeFilter("unlocked")}
                className={`px-3 py-1 rounded-lg border transition-all ${
                  badgeFilter === "unlocked"
                    ? "bg-arena-lime text-black border-arena-lime font-bold"
                    : "bg-arena-bg border-arena-border text-zinc-400 hover:text-white"
                }`}
              >
                Unlocked ({unlockedBadgesCount})
              </button>
              <button
                onClick={() => setBadgeFilter("locked")}
                className={`px-3 py-1 rounded-lg border transition-all ${
                  badgeFilter === "locked"
                    ? "bg-arena-lime text-black border-arena-lime font-bold"
                    : "bg-arena-bg border-arena-border text-zinc-400 hover:text-white"
                }`}
              >
                Locked ({progress.badges.length - unlockedBadgesCount})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="badges-grid">
            {filteredBadges.map((badge) => (
              <div
                key={badge.id}
                id={`badge-${badge.code.toLowerCase()}`}
                className={`p-4 rounded-xl border flex items-start gap-3.5 transition-all ${
                  badge.isUnlocked
                    ? "bg-arena-card border-arena-yellow/50 shadow-neon-yellow-sm hover:border-arena-yellow"
                    : "bg-arena-bg/50 border-arena-border/60 opacity-65"
                }`}
              >
                <div
                  className={`p-3 rounded-xl border shrink-0 ${
                    badge.isUnlocked
                      ? "bg-yellow-950/30 border-yellow-800/60"
                      : "bg-arena-card border-arena-border"
                  }`}
                >
                  {badge.isUnlocked ? getBadgeIcon(badge.iconName, true) : <Lock className="w-6 h-6 text-zinc-600" />}
                </div>

                <div className="space-y-1 font-mono min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-arena-text truncate">{badge.title}</span>
                    <span
                      className={`text-[9px] font-bold px-1.5 py-0.2 rounded border uppercase ${
                        badge.isUnlocked
                          ? "bg-lime-950/40 text-lime-400 border-lime-800/60"
                          : "bg-zinc-800/50 text-zinc-500 border-zinc-700"
                      }`}
                    >
                      {badge.isUnlocked ? "UNLOCKED" : "LOCKED"}
                    </span>
                  </div>

                  <p className="text-[11px] text-zinc-400 line-clamp-2">{badge.description}</p>

                  <div className="pt-2 border-t border-arena-border/50 text-[10px] space-y-1 text-zinc-500">
                    <div>
                      <strong className="text-zinc-400">Rule:</strong> {badge.unlockCondition || badge.criteria}
                    </div>
                    <div className="flex items-center justify-between text-arena-yellow font-semibold">
                      <span>Tier: {badge.tier.toUpperCase()}</span>
                      <span>+{badge.xpReward} XP</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Tab: Categories */}
      {activeTab === "categories" && (
        <Card variant="panel">
          <div className="mb-6">
            <h2 className="text-base font-mono font-bold text-arena-text flex items-center gap-2">
              <Layers className="w-5 h-5 text-arena-lime" />
              Full Category Progress & Competency Matrix
            </h2>
            <p className="text-xs font-mono text-zinc-400 mt-0.5">
              Comprehensive completion status across all interactive domains, challenge categories, and sandbox tracks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono">
            {progress.categoryProgress.map((cat) => (
              <div
                key={cat.category}
                id={`category-${cat.category}`}
                className="p-4 rounded-xl bg-arena-bg border border-arena-border space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-arena-lime" />
                    <span className="capitalize font-bold text-arena-text text-sm">
                      {cat.category.replace(/_/g, " ")}
                    </span>
                  </div>
                  <span className="text-arena-yellow font-bold">+{cat.totalXPEarned} XP</span>
                </div>

                <div className="flex items-center justify-between text-xs text-zinc-400">
                  <span>Solved Targets</span>
                  <span className="font-bold text-zinc-200">
                    {cat.solvedCount} / {cat.totalCount} completed
                  </span>
                </div>

                <div className="w-full h-2.5 bg-arena-card rounded-full overflow-hidden border border-arena-border/50">
                  <div
                    className="h-full bg-gradient-to-r from-arena-lime to-arena-yellow rounded-full transition-all duration-500"
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>

                <div className="text-right text-[11px] text-zinc-500 font-semibold">
                  {cat.percentage}% Mastery
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Tab: History */}
      {activeTab === "history" && (
        <Card variant="panel">
          <div className="mb-6">
            <h2 className="text-base font-mono font-bold text-arena-text flex items-center gap-2">
              <Clock className="w-5 h-5 text-arena-lime" />
              Verified Solve & Completion History
            </h2>
            <p className="text-xs font-mono text-zinc-400 mt-0.5">
              Chronological log of verified flags captured and sandbox environments completed.
            </p>
          </div>

          <div className="space-y-3 font-mono text-xs" id="solved-history-list">
            {/* Solved Challenges */}
            {progress.solvedChallenges.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-arena-bg border border-arena-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div className="p-2 rounded-lg bg-arena-card border border-arena-lime/40 text-arena-lime shrink-0">
                    <Target className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-arena-text flex items-center gap-2">
                      <span>{item.title}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-arena-lime/10 text-arena-lime border border-arena-lime/30 uppercase">
                        CHALLENGE
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-500 mt-0.5">
                      Category: <span className="capitalize">{item.category.replace(/_/g, " ")}</span> • {item.attemptsCount || 1} attempt(s)
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-4 text-right">
                  <span className="text-zinc-500 text-[11px]">
                    {new Date(item.solvedAt).toLocaleDateString()}
                  </span>
                  <span className="text-arena-yellow font-bold text-sm">+{item.xpEarned} XP</span>
                </div>
              </div>
            ))}

            {/* Completed Labs */}
            {progress.completedLabs.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl bg-arena-bg border border-arena-border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div className="p-2 rounded-lg bg-arena-card border border-arena-yellow/40 text-arena-yellow shrink-0">
                    <FlaskConical className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-arena-text flex items-center gap-2">
                      <span>{item.title}</span>
                      <span className="text-[10px] px-1.5 py-0.2 rounded bg-arena-yellow/10 text-arena-yellow border border-arena-yellow/30 uppercase">
                        LAB
                      </span>
                    </div>
                    <div className="text-[11px] text-zinc-500 mt-0.5">
                      Category: <span className="capitalize">{item.category.replace(/_/g, " ")}</span> • {item.attemptsCount || 1} attempt(s)
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between sm:justify-end gap-4 text-right">
                  <span className="text-zinc-500 text-[11px]">
                    {new Date(item.solvedAt).toLocaleDateString()}
                  </span>
                  <span className="text-arena-yellow font-bold text-sm">+{item.xpEarned} XP</span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
