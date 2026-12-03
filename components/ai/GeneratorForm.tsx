"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import type { PlanInput } from "@/lib/types";
import { clsx } from "clsx";

interface GeneratorFormProps {
  onSubmit: (input: PlanInput) => void;
  loading: boolean;
}

const AGE_GROUPS = [
  { value: "Toddlers (3-5 years)", label: "Toddlers", emoji: "🐣", range: "3–5 yrs" },
  { value: "Kids (6-10 years)", label: "Kids", emoji: "🧒", range: "6–10 yrs" },
  { value: "Tweens (11-14 years)", label: "Tweens", emoji: "🧑", range: "11–14 yrs" },
  { value: "Mixed ages", label: "Mixed", emoji: "👨‍👩‍👧‍👦", range: "All ages" },
];

const SPACES = [
  { value: "small yard or classroom", label: "Small Yard", emoji: "🏠", desc: "Courtyard / classroom" },
  { value: "medium park or playground", label: "Medium Park", emoji: "🌳", desc: "Playground / park" },
  { value: "large open field", label: "Large Field", emoji: "🏟️", desc: "Sports ground / field" },
];

const TIMES = [
  { value: 15, label: "15 min" },
  { value: 30, label: "30 min" },
  { value: 45, label: "45 min" },
  { value: 60, label: "60 min" },
];

export function GeneratorForm({ onSubmit, loading }: GeneratorFormProps) {
  const [playerCount, setPlayerCount] = useState(10);
  const [ageGroup, setAgeGroup] = useState(AGE_GROUPS[1].value);
  const [space, setSpace] = useState(SPACES[1].value);
  const [time, setTime] = useState(30);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (playerCount < 2) return;
    onSubmit({ playerCount, ageGroup, spaceAvailable: space, timeAvailable: time });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      {/* Player Count */}
      <div>
        <label className="block font-bold text-slate-700 mb-3 text-base">
          👥 Number of Children
        </label>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setPlayerCount((n) => Math.max(2, n - 1))}
            className="w-10 h-10 rounded-full bg-coral-light text-coral-dark font-black text-xl flex items-center justify-center hover:bg-coral hover:text-white transition-colors"
          >
            −
          </button>
          <span className="w-16 text-center font-black text-3xl text-slate-800">{playerCount}</span>
          <button
            type="button"
            onClick={() => setPlayerCount((n) => Math.min(50, n + 1))}
            className="w-10 h-10 rounded-full bg-sky-light text-sky-dark font-black text-xl flex items-center justify-center hover:bg-sky hover:text-white transition-colors"
          >
            +
          </button>
          <span className="text-slate-400 text-sm">children (2–50)</span>
        </div>
      </div>

      {/* Age Group */}
      <div>
        <label className="block font-bold text-slate-700 mb-3 text-base">🎂 Age Group</label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {AGE_GROUPS.map((ag) => (
            <button
              key={ag.value}
              type="button"
              onClick={() => setAgeGroup(ag.value)}
              className={clsx(
                "flex flex-col items-center gap-1 p-3 rounded-2xl border-2 transition-all font-semibold text-sm",
                ageGroup === ag.value
                  ? "border-sky bg-sky-light text-sky-dark shadow-md scale-105"
                  : "border-slate-200 bg-white text-slate-600 hover:border-sky-DEFAULT hover:bg-sky-light"
              )}
            >
              <span className="text-2xl">{ag.emoji}</span>
              <span>{ag.label}</span>
              <span className="text-xs text-slate-400 font-normal">{ag.range}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Space */}
      <div>
        <label className="block font-bold text-slate-700 mb-3 text-base">📍 Available Space</label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {SPACES.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => setSpace(s.value)}
              className={clsx(
                "flex flex-col items-center gap-1.5 p-4 rounded-2xl border-2 transition-all font-semibold",
                space === s.value
                  ? "border-mint bg-mint-light text-mint-dark shadow-md scale-105"
                  : "border-slate-200 bg-white text-slate-600 hover:border-mint hover:bg-mint-light"
              )}
            >
              <span className="text-3xl">{s.emoji}</span>
              <span className="text-sm">{s.label}</span>
              <span className="text-xs text-slate-400 font-normal">{s.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Time */}
      <div>
        <label className="block font-bold text-slate-700 mb-3 text-base">⏱️ Available Time</label>
        <div className="flex gap-3">
          {TIMES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setTime(t.value)}
              className={clsx(
                "flex-1 py-2.5 rounded-2xl border-2 font-bold text-sm transition-all",
                time === t.value
                  ? "border-sun bg-sun-light text-sun-dark shadow-md scale-105"
                  : "border-slate-200 bg-white text-slate-500 hover:border-sun hover:bg-sun-light"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className={clsx(
          "w-full py-4 rounded-2xl font-black text-lg text-white transition-all duration-300 shadow-lg",
          "bg-gradient-to-r from-coral to-sky",
          loading
            ? "opacity-80 cursor-wait"
            : "hover:shadow-xl hover:scale-[1.02] active:scale-100"
        )}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-3">
            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Finding perfect games...
          </span>
        ) : (
          "✨ Generate My Play Plan"
        )}
      </button>
    </form>
  );
}
