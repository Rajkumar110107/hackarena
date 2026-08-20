import React from "react";
import { clsx } from "clsx";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "accent" | "outline" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  className,
  disabled,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-mono font-medium transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-arena-bg disabled:opacity-50 disabled:cursor-not-allowed select-none rounded";

  const sizeStyles = {
    sm: "px-2.5 py-1 text-xs gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
    lg: "px-6 py-2.5 text-base gap-2.5",
  };

  const variantStyles = {
    primary:
      "bg-arena-lime text-black font-semibold hover:bg-arena-lime-hover active:scale-[0.98] focus:ring-arena-lime",
    secondary:
      "bg-arena-panel text-arena-text border border-arena-border hover:bg-arena-border hover:text-white active:scale-[0.98] focus:ring-zinc-600",
    accent:
      "bg-arena-orange text-black font-semibold hover:bg-arena-orange-hover active:scale-[0.98] focus:ring-arena-orange",
    outline:
      "border border-arena-lime text-arena-lime hover:bg-arena-lime/10 active:scale-[0.98] focus:ring-arena-lime",
    danger:
      "bg-red-600 text-white font-semibold hover:bg-red-500 active:scale-[0.98] focus:ring-red-500",
    ghost:
      "text-zinc-400 hover:text-arena-text hover:bg-arena-panel/50 focus:ring-zinc-700",
  };

  return (
    <button
      className={clsx(
        baseStyles,
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      {children}
    </button>
  );
};
