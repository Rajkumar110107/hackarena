import React from "react";
import { notFound } from "next/navigation";
import { Shell } from "@/components/layout/Shell";
import { ChallengeWorkspace } from "@/components/challenges/ChallengeWorkspace";
import { ChallengeEngine } from "@/lib/challenges/challenge-engine";

interface ChallengeDetailPageProps {
  params: {
    id: string;
  };
}

export default function ChallengeDetailPage({ params }: ChallengeDetailPageProps) {
  const challenge = ChallengeEngine.getChallengeById(params.id);

  if (!challenge) {
    notFound();
  }

  return (
    <Shell>
      <div id={`challenge-detail-${challenge.id}`}>
        <ChallengeWorkspace challenge={challenge} />
      </div>
    </Shell>
  );
}
