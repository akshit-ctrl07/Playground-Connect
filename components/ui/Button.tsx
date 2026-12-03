"use client";

import { clsx } from "clsx";
import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "coral" | "mint" | "ghost" | "sun";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-bold rounded-2xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed active:scale-95";

  const variants = {
    primary: "bg-sky text-white hover:bg-sky-dark focus:ring-sky shadow-md hover:shadow-lg",
    secondary: "bg-white text-sky border-2 border-sky hover:bg-sky-light focus:ring-sky",
    coral: "bg-coral text-white hover:bg-coral-dark focus:ring-coral shadow-md hover:shadow-lg",
    mint: "bg-mint text-white hover:bg-mint-dark focus:ring-mint shadow-md hover:shadow-lg",
    sun: "bg-sun text-white hover:bg-sun-dark focus:ring-sun shadow-md hover:shadow-lg",
    ghost: "bg-transparent text-slate-600 hover:bg-slate-100 focus:ring-slate-300",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-2.5 text-base",
    lg: "px-7 py-3.5 text-lg",
  };

  return (
    <button
      className={clsx(base, variants[variant], sizes[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          <span>Loading...</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
