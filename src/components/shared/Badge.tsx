import React from "react";
import { clsx } from "clsx";
import { Difficulty } from "@/types";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "lime" | "yellow" | "orange" | "danger" | "muted";
  difficulty?: Difficulty;
  className?: string;
  id?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "default",
  difficulty,
  className,
  id,
}) => {
  let resolvedVariant = variant;

  if (difficulty) {
    switch (difficulty) {
      case "easy":
        resolvedVariant = "lime";
        break;
      case "medium":
        resolvedVariant = "yellow";
        break;
      case "hard":
        resolvedVariant = "orange";
        break;
      case "expert":
        resolvedVariant = "danger";
        break;
    }
  }

  const variantStyles = {
    default: "bg-arena-panel text-zinc-300 border-arena-border",
    lime: "bg-lime-950/40 text-lime-400 border-lime-800/60",
    yellow: "bg-yellow-950/40 text-yellow-400 border-yellow-800/60",
    orange: "bg-orange-950/40 text-orange-400 border-orange-800/60",
    danger: "bg-red-950/40 text-red-400 border-red-800/60",
    muted: "bg-zinc-900/60 text-zinc-400 border-zinc-800",
  };

  return (
    <span
      id={id}
      className={clsx(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-mono font-medium border transition-colors",
        variantStyles[resolvedVariant],
        className
      )}
    >
      {children}
    </span>
  );
};
