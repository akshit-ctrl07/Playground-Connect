"use client";

import { Button } from "@/components/ui/Button";
import { savePlan } from "@/lib/storage";
import { checkAndUnlockAchievements } from "@/lib/achievements";
import type { GeneratedPlan } from "@/lib/types";
import { useState } from "react";
import { Shield, Clock, Users } from "lucide-react";
import { clsx } from "clsx";

interface GeneratedPlanCardProps {
  plan: GeneratedPlan;
  onNewPlan: () => void;
  onToast: (msg: string) => void;
}

const RANK_STYLES = [
  { border: "border-yellow-400", bg: "bg-yellow-50", badge: "bg-yellow-400 text-white", label: "🥇 Top Pick" },
  { border: "border-slate-400", bg: "bg-slate-50", badge: "bg-slate-400 text-white", label: "🥈 Great Choice" },
  { border: "border-amber-600", bg: "bg-amber-50", badge: "bg-amber-600 text-white", label: "🥉 Also Fun" },
];

export function GeneratedPlanCard({ plan, onNewPlan, onToast }: GeneratedPlanCardProps) {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    savePlan(plan);
    checkAndUnlockAchievements();
    setSaved(true);
    onToast("Plan saved to your collection!");
  };

  return (
    <div className="space-y-6 animate-slideUp">
      {/* Title */}
      <div className="text-center">
        <div className="text-4xl mb-2">🎉</div>
        <h2 className="font-black text-2xl sm:text-3xl text-slate-800">{plan.sessionTitle}</h2>
        <p className="text-slate-500 mt-1 flex items-center justify-center gap-1.5">
          <Clock size={15} /> {plan.totalDuration} minute session
        </p>
      </div>

      {/* Game Cards */}
      <div className="space-y-4">
        {plan.games.map((game, i) => {
          const style = RANK_STYLES[i] ?? RANK_STYLES[2];
          return (
            <div key={i} className={clsx("rounded-3xl border-2 overflow-hidden", style.border, style.bg)}>
              <div className="px-5 py-4">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-black text-xl text-slate-800">{game.name}</h3>
                  <span className={clsx("text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap", style.badge)}>
                    {style.label}
                  </span>
                </div>

                {/* Why recommended */}
                <div className="bg-sky-light rounded-2xl px-4 py-3 mb-4">
                  <p className="text-sky-dark text-sm font-semibold">💡 {game.whyRecommended}</p>
                </div>

                <div className="flex gap-4 mb-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1"><Users size={13} /> {game.players}</span>
                  <span className="flex items-center gap-1"><Clock size={13} /> {game.duration} min</span>
                </div>

                {/* Setup */}
                {game.setup && (
                  <div className="mb-3">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">Setup</p>
                    <p className="text-slate-600 text-sm">{game.setup}</p>
                  </div>
                )}

                {/* How to play */}
                <div className="mb-4">
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">How to Play</p>
                  <ol className="space-y-1.5">
                    {game.howToPlay.map((step, j) => (
                      <li key={j} className="flex gap-2.5 text-sm text-slate-600">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-white border border-slate-200 font-bold text-xs flex items-center justify-center text-slate-500">
                          {j + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Safety tip */}
                <div className="flex items-start gap-2 bg-coral-light rounded-xl px-3 py-2.5">
                  <Shield size={15} className="text-coral-dark flex-shrink-0 mt-0.5" />
                  <p className="text-coral-dark text-xs font-semibold">{game.safetyTip}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Supervisor Notes */}
      <div className="bg-mint-light rounded-2xl p-5">
        <h4 className="font-bold text-mint-dark mb-2 flex items-center gap-2">
          <span>📝</span> Supervisor Notes
        </h4>
        <p className="text-slate-600 text-sm leading-relaxed">{plan.supervisorNotes}</p>
      </div>

      {/* Encouragement */}
      <div className="bg-sun-light rounded-2xl p-5 text-center">
        <div className="text-2xl mb-1">🌟</div>
        <p className="text-slate-700 font-semibold text-sm italic">{plan.encouragementMessage}</p>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pb-4">
        {saved ? (
          <div className="flex-1 py-3 rounded-2xl bg-mint-light text-mint-dark font-bold text-center text-sm">
            ✅ Plan saved!
          </div>
        ) : (
          <Button variant="mint" size="md" className="flex-1" onClick={handleSave}>
            💾 Save This Plan
          </Button>
        )}
        <Button variant="secondary" size="md" className="flex-1" onClick={onNewPlan}>
          🔄 New Plan
        </Button>
      </div>
    </div>
  );
}
