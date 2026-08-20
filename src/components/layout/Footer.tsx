import React from "react";
import Link from "next/link";
import { ShieldCheck, Terminal, Cpu } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-arena-border bg-arena-bg mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono text-zinc-500">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-zinc-400">
              <ShieldCheck className="w-4 h-4 text-arena-lime" />
              <span className="font-semibold text-arena-text">HACKARENA</span>
            </div>
            <span>•</span>
            <span>Ethical Hacking & WebSecLab Platform</span>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-arena-yellow" />
              <span>Engine v0.1.0</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-arena-lime" />
              <span>Vercel-Serverless</span>
            </div>
            <Link
              href="/challenges"
              className="text-zinc-400 hover:text-arena-lime transition-colors"
            >
              Challenges
            </Link>
            <Link
              href="/labs"
              className="text-zinc-400 hover:text-arena-orange transition-colors"
            >
              WebSecLab
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
