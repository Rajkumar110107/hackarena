"use client";

import React, { useEffect, useState } from "react";
import { Shell } from "@/components/layout/Shell";
import { LeaderboardView } from "@/components/leaderboard/LeaderboardView";
import { GamificationEngine } from "@/lib/gamification/gamification-engine";
import { LeaderboardEntry } from "@/types";

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<readonly LeaderboardEntry[]>(() => {
    return GamificationEngine.getSeedLeaderboard();
  });

  useEffect(() => {
    fetch("/api/leaderboard")
      .then((res) => res.json())
      .then((json) => {
        if (json.data) {
          setEntries(json.data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <Shell>
      <div id="leaderboard-page-root" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <LeaderboardView entries={entries} />
      </div>
    </Shell>
  );
}
