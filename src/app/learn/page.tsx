import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { RoadmapDirectory } from "@/components/learning/RoadmapDirectory";
import { RoadmapEngine } from "@/lib/roadmap/roadmap-engine";
import { SmartLearningEngine } from "@/lib/learning/smart-learning-engine";

export default async function LearnPage() {
  const topics = RoadmapEngine.getRoadmap();
  const recommendations = await SmartLearningEngine.getRecommendations("usr_current");

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* App Sidebar on Left */}
      <Sidebar className="hidden md:flex" />

      {/* Main Roadmap Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl overflow-x-hidden">
        <RoadmapDirectory topics={topics} recommendations={recommendations} />
      </main>
    </div>
  );
}
