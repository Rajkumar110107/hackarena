import React from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { LabList } from "@/components/labs/LabList";
import { LabEngine } from "@/lib/labs/lab-engine";

export default function LabsPage() {
  const labs = LabEngine.getLabs();

  return (
    <div className="flex min-h-[calc(100vh-4rem)]">
      {/* App Sidebar on Left */}
      <Sidebar className="hidden md:flex" />

      {/* Main WebSecLab Catalog Workspace */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl overflow-x-hidden">
        <LabList initialLabs={labs} />
      </main>
    </div>
  );
}
