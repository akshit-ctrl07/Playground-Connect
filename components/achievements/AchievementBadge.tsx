import { clsx } from "clsx";
import type { Achievement } from "@/lib/types";

interface AchievementBadgeProps {
  achievement: Achievement & { unlocked: boolean };
  isNew?: boolean;
}

export function AchievementBadge({ achievement, isNew = false }: AchievementBadgeProps) {
  return (
    <div
      className={clsx(
        "relative flex flex-col items-center text-center p-5 rounded-3xl border-2 transition-all",
        achievement.unlocked
          ? "bg-white border-yellow-300 shadow-md " + (isNew ? "confetti-enter" : "")
          : "bg-slate-50 border-slate-200 opacity-60 grayscale"
      )}
    >
      {achievement.unlocked && (
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center shadow-sm">
          <span className="text-xs">⭐</span>
        </div>
      )}

      <div className={clsx("text-4xl mb-3", !achievement.unlocked && "blur-[2px]")}>
        {achievement.unlocked ? achievement.emoji : "🔒"}
      </div>

      <h3 className={clsx("font-black text-sm mb-1", achievement.unlocked ? "text-slate-800" : "text-slate-400")}>
        {achievement.unlocked ? achievement.title : "???"}
      </h3>

      <p className={clsx("text-xs leading-relaxed", achievement.unlocked ? "text-slate-500" : "text-slate-400")}>
        {achievement.unlocked ? achievement.description : "Keep playing to unlock"}
      </p>
    </div>
  );
}
