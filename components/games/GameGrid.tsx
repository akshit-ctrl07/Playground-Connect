import { GameCard } from "@/components/games/GameCard";
import type { Game } from "@/lib/types";

interface GameGridProps {
  games: Game[];
  exploredIds: string[];
  onGameClick: (game: Game) => void;
}

export function GameGrid({ games, exploredIds, onGameClick }: GameGridProps) {
  if (games.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="text-6xl mb-4">🔍</div>
        <p className="text-slate-500 font-semibold text-lg">No games match your filters.</p>
        <p className="text-slate-400 text-sm mt-1">Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {games.map((game) => (
        <GameCard
          key={game.id}
          game={game}
          explored={exploredIds.includes(game.id)}
          onClick={() => onGameClick(game)}
        />
      ))}
    </div>
  );
}
