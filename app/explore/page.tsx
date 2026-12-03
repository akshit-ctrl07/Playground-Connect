"use client";

import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import { GameGrid } from "@/components/games/GameGrid";
import { GameDetailModal } from "@/components/games/GameDetailModal";
import { Toast } from "@/components/ui/Toast";
import { getAllGames, filterGames } from "@/lib/data/games";
import { getExploredGames, markGameExplored } from "@/lib/storage";
import { checkAndUnlockAchievements } from "@/lib/achievements";
import type { Game } from "@/lib/types";

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [energy, setEnergy] = useState("all");
  const [space, setSpace] = useState("all");
  const [exploredIds, setExploredIds] = useState<string[]>([]);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    setExploredIds(getExploredGames());
  }, []);

  const filtered = filterGames({ search, difficulty, energyLevel: energy, spaceRequired: space });

  const handleExplore = (game: Game) => {
    markGameExplored(game.id);
    const newlyUnlocked = checkAndUnlockAchievements();
    setExploredIds(getExploredGames());
    if (newlyUnlocked.length > 0) {
      setToast(`🏅 Badge unlocked: ${newlyUnlocked[0].title}!`);
    } else {
      setToast(`✅ ${game.name} marked as explored!`);
    }
    setSelectedGame(null);
  };

  const SELECT_CLASS = "px-3 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 bg-white focus:outline-none focus:border-sky transition-colors";

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 animate-fadeIn">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-black text-3xl text-slate-800 mb-1">🎮 Explore Games</h1>
        <p className="text-slate-500">Discover traditional Indian games and learn how to play them</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm font-semibold text-mint-dark bg-mint-light px-3 py-1 rounded-full">
            {exploredIds.length} / {getAllGames().length} explored
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 mb-6 space-y-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search games..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 focus:outline-none focus:border-sky transition-colors"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className={SELECT_CLASS}>
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          <select value={energy} onChange={(e) => setEnergy(e.target.value)} className={SELECT_CLASS}>
            <option value="all">All Energy Levels</option>
            <option value="low">Low Energy</option>
            <option value="medium">Medium Energy</option>
            <option value="high">High Energy</option>
          </select>
          <select value={space} onChange={(e) => setSpace(e.target.value)} className={SELECT_CLASS}>
            <option value="all">Any Space</option>
            <option value="small">Small Space</option>
            <option value="medium">Medium Space</option>
            <option value="large">Large Space</option>
          </select>
          {(search || difficulty !== "all" || energy !== "all" || space !== "all") && (
            <button
              onClick={() => { setSearch(""); setDifficulty("all"); setEnergy("all"); setSpace("all"); }}
              className="text-sm text-coral font-semibold hover:underline"
            >
              Clear filters
            </button>
          )}
        </div>
        <p className="text-xs text-slate-400 font-medium">{filtered.length} game{filtered.length !== 1 ? "s" : ""} found</p>
      </div>

      {/* Grid */}
      <GameGrid games={filtered} exploredIds={exploredIds} onGameClick={setSelectedGame} />

      {/* Modal */}
      {selectedGame && (
        <GameDetailModal
          game={selectedGame}
          explored={exploredIds.includes(selectedGame.id)}
          onClose={() => setSelectedGame(null)}
          onExplore={() => handleExplore(selectedGame)}
        />
      )}

      {/* Toast */}
      {toast && <Toast message={toast} type="success" onClose={() => setToast(null)} />}
    </div>
  );
}
