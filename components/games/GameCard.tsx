"use client";

import { clsx } from "clsx";
import { Users, Zap, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Game } from "@/lib/types";

interface GameCardProps {
  game: Game;
  explored?: boolean;
  onClick: () => void;
}

const ENERGY_COLORS = { low: "sky" as const, medium: "sun" as const, high: "coral" as const };
const DIFFICULTY_COLORS = { easy: "mint" as const, medium: "sun" as const, hard: "coral" as const };
const CARD_GRADIENTS = [
  "from-sky-light to-blue-50",
  "from-coral-light to-pink-50",
  "from-mint-light to-green-50",
  "from-sun-light to-yellow-50",
];

export function GameCard({ game, explored = false, onClick }: GameCardProps) {
  const gradientIndex =
    ["easy", "medium", "hard"].indexOf(game.difficulty) >= 0
      ? ["easy", "medium", "hard"].indexOf(game.difficulty)
      : 0;
  const gradient = CARD_GRADIENTS[gradientIndex % CARD_GRADIENTS.length];

  return (
    <div
      onClick={onClick}
      className={clsx(
        "relative bg-gradient-to-br rounded-3xl p-5 cursor-pointer card-hover border border-white shadow-sm overflow-hidden",
        gradient
      )}
    >
      {explored && (
        <div className="absolute top-3 right-3">
          <Badge color="mint" size="sm">
            <span>✓</span> Explored
          </Badge>
        </div>
      )}

      <div className="text-5xl mb-3 animate-float" style={{ animationDelay: `${Math.random() * 1}s` }}>
        {game.emoji}
      </div>

      <h3 className="font-black text-slate-800 text-lg leading-tight mb-1">{game.name}</h3>
      <p className="text-slate-600 text-sm line-clamp-2 mb-3">{game.shortDescription}</p>

      <div className="flex flex-wrap gap-1.5">
        <Badge color="slate" size="sm">
          <Users size={11} />
          {game.minPlayers}–{game.maxPlayers}
        </Badge>
        <Badge color={ENERGY_COLORS[game.energyLevel]} size="sm">
          <Zap size={11} />
          {game.energyLevel}
        </Badge>
        <Badge color={DIFFICULTY_COLORS[game.difficulty]} size="sm">
          {game.difficulty}
        </Badge>
        <Badge color="slate" size="sm">
          <MapPin size={11} />
          {game.spaceRequired}
        </Badge>
      </div>
    </div>
  );
}
