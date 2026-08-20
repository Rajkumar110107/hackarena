"use client";

import React from "react";
import Link from "next/link";
import { BookOpen, Shield, ChevronRight, Terminal, Network, Cpu, Lock } from "lucide-react";
import { Card } from "../shared/Card";
import { Badge } from "../shared/Badge";

interface ModuleDirectoryProps {
  categories: readonly {
    readonly id: string;
    readonly name: string;
    readonly description: string;
    readonly icon: string;
    readonly accentColor: string;
  }[];
}

export const ModuleDirectory: React.FC<ModuleDirectoryProps> = ({ categories }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Globe":
        return Shield;
      case "KeyRound":
        return Lock;
      case "Binary":
      case "Cpu":
        return Cpu;
      case "Network":
        return Network;
      default:
        return Terminal;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-mono font-bold text-arena-text flex items-center gap-2.5">
          <BookOpen className="w-6 h-6 text-arena-lime" />
          Security Learning Modules & Roadmaps
        </h1>
        <p className="text-sm text-zinc-400 mt-1">
          Structured curricula designed for practical offensive and defensive mastery.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5" id="learning-modules-grid">
        {categories.map((cat) => {
          const Icon = getIcon(cat.icon);
          return (
            <Link
              key={cat.id}
              href={`/challenges?category=${cat.id}`}
              id={`learn-module-${cat.id}`}
              className="block group"
            >
              <Card variant="interactive" className="h-full flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-9 h-9 rounded bg-arena-bg border border-arena-border flex items-center justify-center text-arena-lime group-hover:border-arena-lime transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <Badge variant={cat.accentColor === "orange" ? "orange" : cat.accentColor === "yellow" ? "yellow" : "lime"}>
                      Track
                    </Badge>
                  </div>

                  <h3 className="text-base font-mono font-bold text-arena-text group-hover:text-arena-lime transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1.5 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-arena-border/60 flex items-center justify-between text-xs font-mono text-arena-lime group-hover:translate-x-1 transition-transform">
                  <span>Explore Track</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
