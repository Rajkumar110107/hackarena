import React from "react";
import { notFound } from "next/navigation";
import { Shell } from "@/components/layout/Shell";
import { LabSandbox } from "@/components/labs/LabSandbox";
import { LabEngine } from "@/lib/labs/lab-engine";

interface LabDetailPageProps {
  params: {
    id: string;
  };
}

export default function LabDetailPage({ params }: LabDetailPageProps) {
  const lab = LabEngine.getLabById(params.id);

  if (!lab) {
    notFound();
  }

  return (
    <Shell>
      <div id={`lab-sandbox-${lab.id}`}>
        <LabSandbox lab={lab} />
      </div>
    </Shell>
  );
}
