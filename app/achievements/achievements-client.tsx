"use client";

import { useState, useEffect } from "react";
import { AchievementBadge } from "@/components/achievements/AchievementBadge";
import { getAchievementsWithStatus } from "@/lib/achievements";
import { ACHIEVEMENTS } from "@/lib/data/achievements";

export default function AchievementsClient() {
  const [achievements, setAchievements] = useState<Array<ReturnType<typeof getAchievementsWithStatus>[0]>>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setAchievements(getAchievementsWithStatus());
  }, []);

  const unlocked = achievements.filter((a) => a.unlocked);
  const locked = achievements.filter((a) => !a.unlocked);
  const pct = ACHIEVEMENTS.length > 0 ? Math.round((unlocked.length / ACHIEVEMENTS.length) * 100) : 0;

  const handleCopy = async () => {
    const lines = [
      "🏅 My Playground Connect Achievements",
      `Unlocked ${unlocked.length} of ${ACHIEVEMENTS.length} badges!`,
      "",
      ...unlocked.map((a) => `${a.emoji} ${a.title} — ${a.description}`),
    ];
    await navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 animate-fadeIn">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-black text-3xl text-slate-800 mb-1">🏆 My Achievements</h1>
        <p className="text-slate-500">Collect badges by exploring games and playing with friends</p>
      </div>

      {/* Progress */}
      <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 mb-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="font-black text-slate-800 text-xl">
              {unlocked.length} <span className="text-slate-400 font-semibold">/ {ACHIEVEMENTS.length} badges</span>
            </p>
            <p className="text-slate-500 text-sm">{pct}% complete</p>
          </div>
          <div className="text-4xl">{pct === 100 ? "🌟" : pct >= 50 ? "⭐" : "🌱"}</div>
        </div>
        <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-mint to-sky rounded-full transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>
        {unlocked.length > 0 && (
          <button
            onClick={handleCopy}
            className="mt-3 text-sm text-sky font-semibold hover:underline"
          >
            {copied ? "✅ Copied!" : "📋 Copy Achievement Summary"}
          </button>
        )}
      </div>

      {/* Unlocked */}
      {unlocked.length > 0 && (
        <section className="mb-6">
          <h2 className="font-bold text-slate-600 text-sm uppercase tracking-wider mb-3">
            🌟 Unlocked ({unlocked.length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {unlocked.map((a) => <AchievementBadge key={a.id} achievement={a} />)}
          </div>
        </section>
      )}

      {/* Locked */}
      {locked.length > 0 && (
        <section>
          <h2 className="font-bold text-slate-400 text-sm uppercase tracking-wider mb-3">
            🔒 Locked ({locked.length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {locked.map((a) => <AchievementBadge key={a.id} achievement={a} />)}
          </div>
        </section>
      )}

      {achievements.length === 0 && (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🏅</div>
          <p className="text-slate-500 font-semibold">Start exploring games to earn your first badge!</p>
        </div>
      )}
    </div>
  );
}
