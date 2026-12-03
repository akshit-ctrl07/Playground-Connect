import { clsx } from "clsx";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  color?: "sky" | "coral" | "mint" | "white";
  className?: string;
}

export function LoadingSpinner({ size = "md", color = "sky", className }: LoadingSpinnerProps) {
  const sizes = { sm: "w-4 h-4 border-2", md: "w-8 h-8 border-3", lg: "w-12 h-12 border-4" };
  const colors = {
    sky: "border-sky border-t-transparent",
    coral: "border-coral border-t-transparent",
    mint: "border-mint border-t-transparent",
    white: "border-white border-t-transparent",
  };
  return (
    <div
      className={clsx("rounded-full animate-spin", sizes[size], colors[color], className)}
      role="status"
      aria-label="Loading"
    />
  );
}
