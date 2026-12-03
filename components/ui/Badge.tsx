import { clsx } from "clsx";
import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  color?: "sky" | "coral" | "mint" | "sun" | "slate";
  size?: "sm" | "md";
  className?: string;
}

export function Badge({ children, color = "sky", size = "sm", className }: BadgeProps) {
  const colors = {
    sky: "bg-sky-light text-sky-dark",
    coral: "bg-coral-light text-coral-dark",
    mint: "bg-mint-light text-mint-dark",
    sun: "bg-sun-light text-sun-dark",
    slate: "bg-slate-100 text-slate-600",
  };
  const sizes = { sm: "px-2.5 py-0.5 text-xs", md: "px-3 py-1 text-sm" };
  return (
    <span className={clsx("inline-flex items-center gap-1 rounded-full font-semibold", colors[color], sizes[size], className)}>
      {children}
    </span>
  );
}
