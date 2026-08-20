"use client";

import React, { useState } from "react";
import { LeaderboardEntry } from "@/types";
import { Card } from "../shared/Card";
import { Badge } from "../shared/Badge";
import {
  Trophy,
  Zap,
  Shield,
  Flame,
  Search,
  Crown,
  Medal,
  Target,
  FlaskConical,
  Users,
  Sparkles,
} from "lucide-react";

interface LeaderboardViewProps {
  entries: readonly LeaderboardEntry[];
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ entries }) => {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredEntries = entries.filter((entry) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      entry.username.toLowerCase().includes(q) ||
      entry.displayName.toLowerCase().includes(q) ||
      entry.currentRank.toLowerCase().includes(q)
    );
  });

  const topThree = entries.slice(0, 3);
  const currentOperative = entries.find((e) => e.userId === "usr_current");

  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-arena-border/60">
        <div>
          <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1.5">
            <Trophy className="w-3.5 h-3.5 text-arena-yellow" />
            COMPETITIVE STANDINGS
          </div>
          <h1 className="text-2xl font-mono font-extrabold text-arena-lime uppercase tracking-wider mt-0.5">
            GLOBAL LEADERBOARD
          </h1>
          <p className="text-xs font-mono text-zinc-400 mt-1">
            Top ethical hackers and security researchers ranked by verified XP, challenges solved, and lab completions.
          </p>
        </div>

        {/* Current User Quick Badge */}
        {currentOperative && (
          <div className="p-3.5 rounded-xl bg-arena-card border border-arena-lime/40 flex items-center gap-4 font-mono text-xs shadow-neon-lime-sm">
            <div className="w-10 h-10 rounded-lg bg-arena-bg border border-arena-lime flex items-center justify-center text-arena-lime font-bold text-base">
              #{currentOperative.rank}
            </div>
            <div>
              <div className="text-zinc-400 text-[10px] uppercase">YOUR RANKING</div>
              <div className="font-bold text-arena-text text-sm flex items-center gap-1.5">
                <span>@{currentOperative.username}</span>
                <Badge variant="lime" className="text-[9px] py-0 px-1">
                  YOU
                </Badge>
              </div>
              <div className="text-[11px] text-arena-yellow font-bold mt-0.5 flex items-center gap-1">
                <Zap className="w-3 h-3 fill-current" />
                {currentOperative.totalXP.toLocaleString()} XP
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Top 3 Podium Showcase */}
      {topThree.length >= 3 && topThree[0] && topThree[1] && topThree[2] && !searchQuery && (() => {
        const first = topThree[0];
        const second = topThree[1];
        const third = topThree[2];
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono">
            {/* #2 Silver Podium */}
            <div className="order-2 md:order-1 p-5 rounded-2xl bg-arena-card border border-zinc-500/40 relative overflow-hidden flex flex-col justify-between group hover:border-zinc-400 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-zinc-700/40 border border-zinc-500/50 text-zinc-300 text-xs font-bold">
                  <Medal className="w-3.5 h-3.5 text-zinc-300" />
                  RANK #2
                </div>
                <span className="text-[11px] text-zinc-400 font-bold">{second.countryCode || "GLOBAL"}</span>
              </div>

              <div className="my-4 text-center">
                <div className="w-16 h-16 rounded-2xl bg-arena-bg border-2 border-zinc-400/60 mx-auto flex items-center justify-center text-zinc-300 font-bold text-xl mb-2">
                  {second.displayName.slice(0, 2).toUpperCase()}
                </div>
                <h3 className="font-bold text-arena-text text-base truncate">{second.displayName}</h3>
                <p className="text-xs text-zinc-400">@{second.username}</p>
                <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-arena-bg border border-arena-border text-arena-yellow font-bold text-sm">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  {second.totalXP.toLocaleString()} XP
                </div>
              </div>

              <div className="pt-3 border-t border-arena-border/50 grid grid-cols-3 text-center text-[11px] text-zinc-400">
                <div>
                  <div className="font-bold text-arena-text">{second.solvedChallengesCount}</div>
                  <div className="text-[9px] text-zinc-500 uppercase">Solves</div>
                </div>
                <div>
                  <div className="font-bold text-arena-text">{second.completedLabsCount}</div>
                  <div className="text-[9px] text-zinc-500 uppercase">Labs</div>
                </div>
                <div>
                  <div className="font-bold text-arena-orange">{second.streakDays}d</div>
                  <div className="text-[9px] text-zinc-500 uppercase">Streak</div>
                </div>
              </div>
            </div>

            {/* #1 Gold Crown Podium */}
            <div className="order-1 md:order-2 p-5 rounded-2xl bg-gradient-to-b from-yellow-950/20 to-arena-card border-2 border-arena-yellow/60 relative overflow-hidden flex flex-col justify-between shadow-neon-yellow group hover:border-arena-yellow transition-all scale-100 md:-translate-y-2">
              <div className="absolute top-0 right-0 w-32 h-32 bg-arena-yellow/10 rounded-full blur-2xl -z-10" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-yellow-500/20 border border-yellow-500/60 text-yellow-400 text-xs font-extrabold shadow-neon-yellow-sm">
                  <Crown className="w-4 h-4 fill-current animate-pulse" />
                  LEADER #1
                </div>
                <span className="text-[11px] text-yellow-400 font-bold">{first.countryCode || "GLOBAL"}</span>
              </div>

              <div className="my-4 text-center">
                <div className="w-20 h-20 rounded-2xl bg-arena-bg border-2 border-arena-yellow mx-auto flex items-center justify-center text-arena-yellow font-extrabold text-2xl mb-2 shadow-neon-yellow-sm">
                  {first.displayName.slice(0, 2).toUpperCase()}
                </div>
                <h3 className="font-extrabold text-arena-text text-lg truncate flex items-center justify-center gap-1.5">
                  <span>{first.displayName}</span>
                  <Sparkles className="w-4 h-4 text-arena-yellow" />
                </h3>
                <p className="text-xs text-zinc-400">@{first.username}</p>
                <div className="mt-2 inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-arena-bg border border-arena-yellow/50 text-arena-yellow font-extrabold text-base shadow-neon-yellow-sm">
                  <Zap className="w-4 h-4 fill-current" />
                  {first.totalXP.toLocaleString()} XP
                </div>
              </div>

              <div className="pt-3 border-t border-arena-border/50 grid grid-cols-3 text-center text-[11px] text-zinc-400">
                <div>
                  <div className="font-bold text-arena-text">{first.solvedChallengesCount}</div>
                  <div className="text-[9px] text-zinc-500 uppercase">Solves</div>
                </div>
                <div>
                  <div className="font-bold text-arena-text">{first.completedLabsCount}</div>
                  <div className="text-[9px] text-zinc-500 uppercase">Labs</div>
                </div>
                <div>
                  <div className="font-bold text-arena-orange">{first.streakDays}d</div>
                  <div className="text-[9px] text-zinc-500 uppercase">Streak</div>
                </div>
              </div>
            </div>

            {/* #3 Bronze Podium */}
            <div className="order-3 p-5 rounded-2xl bg-arena-card border border-amber-700/40 relative overflow-hidden flex flex-col justify-between group hover:border-amber-600 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-900/30 border border-amber-600/50 text-amber-400 text-xs font-bold">
                  <Medal className="w-3.5 h-3.5 text-amber-400" />
                  RANK #3
                </div>
                <span className="text-[11px] text-zinc-400 font-bold">{third.countryCode || "GLOBAL"}</span>
              </div>

              <div className="my-4 text-center">
                <div className="w-16 h-16 rounded-2xl bg-arena-bg border-2 border-amber-600/60 mx-auto flex items-center justify-center text-amber-400 font-bold text-xl mb-2">
                  {third.displayName.slice(0, 2).toUpperCase()}
                </div>
                <h3 className="font-bold text-arena-text text-base truncate">{third.displayName}</h3>
                <p className="text-xs text-zinc-400">@{third.username}</p>
                <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-arena-bg border border-arena-border text-arena-yellow font-bold text-sm">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  {third.totalXP.toLocaleString()} XP
                </div>
              </div>

              <div className="pt-3 border-t border-arena-border/50 grid grid-cols-3 text-center text-[11px] text-zinc-400">
                <div>
                  <div className="font-bold text-arena-text">{third.solvedChallengesCount}</div>
                  <div className="text-[9px] text-zinc-500 uppercase">Solves</div>
                </div>
                <div>
                  <div className="font-bold text-arena-text">{third.completedLabsCount}</div>
                  <div className="text-[9px] text-zinc-500 uppercase">Labs</div>
                </div>
                <div>
                  <div className="font-bold text-arena-orange">{third.streakDays}d</div>
                  <div className="text-[9px] text-zinc-500 uppercase">Streak</div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Leaderboard Table Card */}
      <Card variant="panel" className="p-0 overflow-hidden" id="leaderboard-table-container">
        {/* Search Header */}
        <div className="p-4 border-b border-arena-border/60 bg-arena-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono">
          <div className="flex items-center gap-2 text-xs font-bold text-zinc-300">
            <Users className="w-4 h-4 text-arena-lime" />
            <span>OPERATIVE RANKINGS ({filteredEntries.length})</span>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search operative or rank..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-arena-bg border border-arena-border rounded-lg pl-9 pr-3 py-1.5 text-xs text-arena-text placeholder-zinc-500 focus:outline-none focus:border-arena-lime transition-colors"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs border-collapse" id="leaderboard-table">
            <thead>
              <tr className="border-b border-arena-border bg-arena-bg/80 text-zinc-400">
                <th className="py-3.5 px-4 font-semibold w-16 text-center">Rank</th>
                <th className="py-3.5 px-4 font-semibold">Operative</th>
                <th className="py-3.5 px-4 font-semibold">Rank Tier</th>
                <th className="py-3.5 px-4 font-semibold text-center">
                  <span className="flex items-center justify-center gap-1">
                    <Target className="w-3.5 h-3.5 text-arena-lime" />
                    Solved Count
                  </span>
                </th>
                <th className="py-3.5 px-4 font-semibold text-center">
                  <span className="flex items-center justify-center gap-1">
                    <FlaskConical className="w-3.5 h-3.5 text-arena-lime" />
                    Lab Count
                  </span>
                </th>
                <th className="py-3.5 px-4 font-semibold text-center">
                  <span className="flex items-center justify-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-arena-orange fill-current" />
                    Streak
                  </span>
                </th>
                <th className="py-3.5 px-4 font-semibold text-right">
                  <span className="flex items-center justify-end gap-1">
                    <Zap className="w-3.5 h-3.5 text-arena-yellow fill-current" />
                    Total XP
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-arena-border/60">
              {filteredEntries.map((entry) => {
                const isCurrent = entry.userId === "usr_current";
                return (
                  <tr
                    key={entry.userId}
                    id={`leaderboard-row-${entry.userId}`}
                    className={`transition-colors ${
                      isCurrent
                        ? "bg-arena-lime/10 border-l-4 border-l-arena-lime font-bold hover:bg-arena-lime/15"
                        : "hover:bg-arena-panel/80"
                    }`}
                  >
                    {/* Rank */}
                    <td className="py-4 px-4 text-center font-bold" id={`leaderboard-rank-${entry.rank}`}>
                      <span
                        className={`inline-flex items-center justify-center w-7 h-7 rounded-lg font-bold text-xs ${
                          entry.rank === 1
                            ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/50 shadow-neon-yellow-sm"
                            : entry.rank === 2
                            ? "bg-zinc-400/20 text-zinc-300 border border-zinc-400/50"
                            : entry.rank === 3
                            ? "bg-amber-600/20 text-amber-400 border border-amber-600/50"
                            : "text-zinc-500 bg-arena-bg border border-arena-border"
                        }`}
                      >
                        #{entry.rank}
                      </span>
                    </td>

                    {/* Operative */}
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-arena-bg border border-arena-border flex items-center justify-center font-bold text-arena-text text-xs shrink-0">
                          {entry.displayName.slice(0, 2).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-arena-text flex items-center gap-1.5 truncate">
                            <span className="truncate">{entry.displayName}</span>
                            {isCurrent && (
                              <Badge variant="lime" className="text-[9px] py-0 px-1 shrink-0">
                                YOU
                              </Badge>
                            )}
                          </div>
                          <div className="text-[11px] text-zinc-500" id={`leaderboard-user-${entry.username}`}>
                            @{entry.username}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Rank Tier */}
                    <td className="py-4 px-4 text-zinc-300">
                      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-arena-bg border border-arena-border text-[11px]">
                        <Shield className="w-3 h-3 text-arena-lime" />
                        {entry.currentRank}
                      </span>
                    </td>

                    {/* Solved Count */}
                    <td
                      className="py-4 px-4 text-center font-bold text-zinc-200"
                      id={`leaderboard-solves-${entry.username}`}
                    >
                      {entry.solvedChallengesCount}
                    </td>

                    {/* Lab Count */}
                    <td
                      className="py-4 px-4 text-center font-bold text-zinc-200"
                      id={`leaderboard-labs-${entry.username}`}
                    >
                      {entry.completedLabsCount}
                    </td>

                    {/* Streak */}
                    <td className="py-4 px-4 text-center">
                      <span className="inline-flex items-center gap-1 text-arena-orange font-bold">
                        <Flame className="w-3 h-3 fill-current" />
                        {entry.streakDays}d
                      </span>
                    </td>

                    {/* Total XP */}
                    <td className="py-4 px-4 text-right" id={`leaderboard-xp-${entry.username}`}>
                      <span className="inline-flex items-center gap-1 text-arena-yellow font-extrabold text-sm">
                        <Zap className="w-3.5 h-3.5 fill-current" />
                        {entry.totalXP.toLocaleString()}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
