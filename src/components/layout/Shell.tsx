import React from "react";
import { clsx } from "clsx";

interface ShellProps {
  children: React.ReactNode;
  className?: string;
  fullWidth?: boolean;
}

export const Shell: React.FC<ShellProps> = ({
  children,
  className,
  fullWidth = false,
}) => {
  return (
    <main
      className={clsx(
        "flex-1 w-full py-8 px-4 sm:px-6 lg:px-8",
        fullWidth ? "max-w-none" : "max-w-7xl mx-auto",
        className
      )}
    >
      {children}
    </main>
  );
};
