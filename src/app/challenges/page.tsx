import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { ChallengeList } from "@/components/challenges/ChallengeList";
import { ChallengeEngine } from "@/lib/challenges/challenge-engine";

export default function ChallengesPage() {
  const challenges = ChallengeEngine.getChallenges();

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* App Sidebar on Left */}
      <Sidebar className="hidden md:flex" />

      {/* Main Challenges Workspace */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl overflow-x-hidden">
        <ChallengeList initialChallenges={challenges} />
      </main>
    </div>
  );
}
