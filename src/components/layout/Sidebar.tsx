"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import {
  LayoutDashboard,
  Terminal,
  FlaskConical,
  Trophy,
  BookOpen,
  Award,
  User,
  Settings,
  Shield,
  Zap,
} from "lucide-react";

interface SidebarProps {
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({ className }) => {
  const pathname = usePathname();

  const NAV_ITEMS = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Challenges", href: "/challenges", icon: Terminal },
    { label: "Labs", href: "/labs", icon: FlaskConical },
    { label: "Leaderboard", href: "/leaderboard", icon: Trophy },
    { label: "Learn", href: "/learn", icon: BookOpen },
    { label: "Badges", href: "/profile", icon: Award },
    { label: "Profile", href: "/profile", icon: User },
    { label: "Settings", href: "/profile", icon: Settings },
  ];

  return (
    <aside
      className={clsx(
        "w-64 shrink-0 bg-arena-surface border-r border-arena-border flex flex-col justify-between p-4 min-h-[calc(100vh-4rem)] select-none",
        className
      )}
      id="app-sidebar"
    >
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center gap-2 px-2 pt-1">
          <div className="w-8 h-8 rounded bg-arena-card border border-arena-border flex items-center justify-center text-arena-lime shadow-neon-lime-sm">
            <Shield className="w-4 h-4 text-arena-lime" />
          </div>
          <span className="font-mono font-bold tracking-wider text-base text-arena-text">
            HACK<span className="text-arena-lime">ARENA</span>
          </span>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1" id="sidebar-nav">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              (item.href === "/dashboard" && (pathname === "/dashboard" || pathname === "/")) ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.label}
                href={item.href}
                id={`sidebar-link-${item.label.toLowerCase()}`}
                className={clsx(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-xs font-mono transition-all duration-150 relative",
                  isActive
                    ? "bg-arena-card text-arena-lime font-bold border border-arena-border shadow-inner-glow"
                    : "text-zinc-400 hover:text-arena-text hover:bg-arena-card/60"
                )}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-arena-lime rounded-r shadow-neon-lime-sm" />
                )}
                <Icon
                  className={clsx(
                    "w-4 h-4",
                    isActive ? "text-arena-lime" : "text-zinc-500"
                  )}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Daily Quest Widget matching reference image */}
      <div className="mt-auto pt-4">
        <div className="p-3.5 rounded-xl bg-arena-card border border-arena-border relative overflow-hidden group">
          <div className="flex items-center justify-between text-[11px] font-mono mb-1.5">
            <span className="text-arena-yellow font-bold uppercase tracking-wider flex items-center gap-1">
              <Zap className="w-3 h-3 text-arena-yellow fill-current" />
              Daily Quest
            </span>
            <span className="text-arena-orange font-bold">2 / 3</span>
          </div>

          <p className="text-[11px] font-mono text-zinc-300 mb-2">
            Solve 3 Easy challenges
          </p>

          <div className="w-full h-1.5 bg-arena-bg rounded-full overflow-hidden border border-arena-border/80">
            <div
              className="h-full bg-gradient-to-r from-arena-yellow to-arena-orange rounded-full shadow-neon-orange-sm"
              style={{ width: "66%" }}
            />
          </div>
        </div>
      </div>
    </aside>
  );
};
