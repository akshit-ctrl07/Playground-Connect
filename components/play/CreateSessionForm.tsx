"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getAllGames } from "@/lib/data/games";
import { createSession } from "@/lib/storage";
import { checkAndUnlockAchievements } from "@/lib/achievements";
import type { Session } from "@/lib/types";

interface CreateSessionFormProps {
  onClose: () => void;
  onCreated: () => void;
  onToast: (msg: string) => void;
}

export function CreateSessionForm({ onClose, onCreated, onToast }: CreateSessionFormProps) {
  const games = getAllGames();
  const [name, setName] = useState("");
  const [gameId, setGameId] = useState(games[0].id);
  const [supervisor, setSupervisor] = useState("");
  const [maxPlayers, setMaxPlayers] = useState(10);
  const [scheduledAt, setScheduledAt] = useState(() => {
    const d = new Date();
    d.setHours(d.getHours() + 1, 0, 0, 0);
    return d.toISOString().slice(0, 16);
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !supervisor.trim()) return;
    const selectedGame = games.find((g) => g.id === gameId)!;
    const session: Session = {
      id: `session_${Date.now()}`,
      name: name.trim(),
      gameId,
      gameName: selectedGame.name,
      gameEmoji: selectedGame.emoji,
      supervisorName: supervisor.trim(),
      scheduledAt,
      maxPlayers,
      joinedCount: 0,
      createdAt: new Date().toISOString(),
    };
    createSession(session);
    checkAndUnlockAchievements();
    onToast("Session created! Share the news.");
    onCreated();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl max-h-[90vh] overflow-y-auto animate-slideUp shadow-2xl">
        <div className="sticky top-0 bg-white px-6 pt-6 pb-4 border-b border-slate-100">
          <button onClick={onClose} className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100">
            <X size={20} className="text-slate-500" />
          </button>
          <h2 className="font-black text-xl text-slate-800">Create Play Session</h2>
          <p className="text-slate-500 text-sm mt-0.5">Organise a supervised outdoor activity</p>
        </div>

        <form onSubmit={handleSubmit} className="px-6 py-5 space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Session Name</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Saturday Kabaddi Match"
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-sky outline-none font-medium text-slate-700 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Game</label>
            <select
              value={gameId}
              onChange={(e) => setGameId(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-sky outline-none font-medium text-slate-700 bg-white transition-colors"
            >
              {games.map((g) => (
                <option key={g.id} value={g.id}>{g.emoji} {g.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Supervisor Name</label>
            <input
              required
              value={supervisor}
              onChange={(e) => setSupervisor(e.target.value)}
              placeholder="Your name"
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-sky outline-none font-medium text-slate-700 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-1.5">Date & Time</label>
            <input
              type="datetime-local"
              value={scheduledAt}
              onChange={(e) => setScheduledAt(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl border-2 border-slate-200 focus:border-sky outline-none font-medium text-slate-700 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2">Max Players: {maxPlayers}</label>
            <div className="flex items-center gap-4">
              <button type="button" onClick={() => setMaxPlayers((n) => Math.max(2, n - 1))}
                className="w-9 h-9 rounded-full bg-coral-light text-coral-dark font-black flex items-center justify-center hover:bg-coral hover:text-white transition-colors">
                −
              </button>
              <span className="font-black text-2xl text-slate-800 w-8 text-center">{maxPlayers}</span>
              <button type="button" onClick={() => setMaxPlayers((n) => Math.min(50, n + 1))}
                className="w-9 h-9 rounded-full bg-sky-light text-sky-dark font-black flex items-center justify-center hover:bg-sky hover:text-white transition-colors">
                +
              </button>
            </div>
          </div>

          <div className="flex gap-3 pt-2 pb-2">
            <Button type="button" variant="ghost" size="md" className="flex-1" onClick={onClose}>Cancel</Button>
            <Button type="submit" variant="coral" size="md" className="flex-1">Create Session</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
