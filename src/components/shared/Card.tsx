import React from "react";
import { clsx } from "clsx";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "panel" | "glow" | "interactive";
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = "default",
  className,
  ...props
}) => {
  const variantStyles = {
    default: "bg-arena-surface border-arena-border text-arena-text",
    panel: "bg-arena-panel border-arena-border text-arena-text",
    glow: "bg-arena-surface border-arena-lime/30 shadow-[0_0_15px_rgba(163,230,53,0.08)]",
    interactive:
      "bg-arena-surface border-arena-border hover:border-arena-lime/50 hover:bg-arena-panel/80 transition-all duration-200 cursor-pointer",
  };

  return (
    <div
      className={clsx(
        "rounded-lg border p-5 relative overflow-hidden",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
