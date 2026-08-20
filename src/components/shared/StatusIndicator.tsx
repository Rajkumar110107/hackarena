import React from "react";
import { clsx } from "clsx";

interface StatusIndicatorProps {
  status?: "online" | "idle" | "busy" | "offline";
  label?: string;
  className?: string;
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status = "online",
  label,
  className,
}) => {
  const statusColors = {
    online: "bg-lime-400 shadow-[0_0_8px_#a3e635]",
    idle: "bg-yellow-400 shadow-[0_0_8px_#eab308]",
    busy: "bg-orange-500 shadow-[0_0_8px_#f97316]",
    offline: "bg-zinc-600",
  };

  return (
    <div className={clsx("inline-flex items-center gap-2 font-mono text-xs text-zinc-400", className)}>
      <span className={clsx("w-2 h-2 rounded-full", statusColors[status])} />
      {label && <span>{label}</span>}
    </div>
  );
};
