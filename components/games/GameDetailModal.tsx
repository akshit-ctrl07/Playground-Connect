"use client";

import { useEffect } from "react";
import { X, Users, Zap, MapPin, Star, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Game } from "@/lib/types";

interface GameDetailModalProps {
  game: Game;
  explored: boolean;
  onClose: () => void;
  onExplore: () => void;
}

export function GameDetailModal({ game, explored, onClose, onExplore }: GameDetailModalProps) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full sm:max-w-2xl rounded-t-3xl sm:rounded-3xl max-h-[92vh] overflow-y-auto animate-slideUp shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white z-10 px-6 pt-6 pb-4 border-b border-slate-100">
          <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
          <div className="text-5xl mb-2">{game.emoji}</div>
          <h2 className="font-black text-2xl text-slate-800">{game.name}</h2>
          <p className="text-slate-500 text-sm mt-1">{game.shortDescription}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            <Badge color="slate"><Users size={12} /> {game.minPlayers}–{game.maxPlayers} players</Badge>
            <Badge color={{ low: "sky" as const, medium: "sun" as const, high: "coral" as const }[game.energyLevel]}>
              <Zap size={12} /> {game.energyLevel} energy
            </Badge>
            <Badge color={{ easy: "mint" as const, medium: "sun" as const, hard: "coral" as const }[game.difficulty]}>
              <Star size={12} /> {game.difficulty}
            </Badge>
            <Badge color="slate"><MapPin size={12} /> {game.spaceRequired} space</Badge>
          </div>
        </div>

        <div className="px-6 py-5 space-y-6">
          {/* Cultural origin */}
          <div className="bg-sun-light rounded-2xl p-4">
            <h3 className="font-bold text-slate-700 mb-2 flex items-center gap-2">
              <span>🏛️</span> Cultural Background
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed">{game.culturalOrigin}</p>
          </div>

          {/* Rules */}
          <div>
            <h3 className="font-bold text-slate-700 mb-3 flex items-center gap-2">
              <span>📋</span> How to Play
            </h3>
            <ol className="space-y-2.5">
              {game.rules.map((rule, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-600">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sky-light text-sky-dark font-bold text-xs flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span className="leading-relaxed">{rule}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {game.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-slate-100 rounded-full text-xs text-slate-500 font-medium">
                #{tag}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="pb-2">
            {explored ? (
              <div className="flex items-center gap-2 justify-center py-3 bg-mint-light rounded-2xl text-mint-dark font-bold">
                <CheckCircle size={20} />
                You have explored this game!
              </div>
            ) : (
              <Button variant="mint" size="lg" className="w-full" onClick={onExplore}>
                ✅ I Explored This Game!
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
