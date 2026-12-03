"use client";

import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import { SessionCard } from "@/components/play/SessionCard";
import { CreateSessionForm } from "@/components/play/CreateSessionForm";
import { Toast } from "@/components/ui/Toast";
import { getSessions, getJoinedSessionIds, joinSession } from "@/lib/storage";
import { checkAndUnlockAchievements } from "@/lib/achievements";
import type { Session } from "@/lib/types";

export default function PlayTogetherPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [joinedIds, setJoinedIds] = useState<string[]>([]);
  const [showCreate, setShowCreate] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const refresh = () => {
    setSessions(getSessions());
    setJoinedIds(getJoinedSessionIds());
  };

  useEffect(() => { refresh(); }, []);

  const handleJoin = (sessionId: string) => {
    joinSession(sessionId);
    const newlyUnlocked = checkAndUnlockAchievements();
    if (newlyUnlocked.length > 0) {
      setToast(`🏅 Badge unlocked: ${newlyUnlocked[0].title}!`);
    } else {
      setToast("You joined the session! Have fun! 🎉");
    }
    refresh();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 animate-fadeIn">
      {/* Header */}
      <div className="mb-6">
        <h1 className="font-black text-3xl text-slate-800 mb-1">🤝 Play Together</h1>
        <p className="text-slate-500">Join a supervised play session or organise one for your group</p>
      </div>

      {/* Sessions */}
      {sessions.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-7xl mb-4">🌳</div>
          <h2 className="font-black text-xl text-slate-700 mb-2">No sessions yet</h2>
          <p className="text-slate-500 text-sm mb-6">Be the first to organise a play session for your neighbourhood!</p>
          <button
            onClick={() => setShowCreate(true)}
            className="bg-coral text-white font-bold px-6 py-3 rounded-2xl hover:bg-coral-dark transition-colors shadow-md"
          >
            + Create First Session
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {sessions.map((session) => (
            <SessionCard
              key={session.id}
              session={session}
              joined={joinedIds.includes(session.id)}
              onJoin={() => handleJoin(session.id)}
            />
          ))}
        </div>
      )}

      {/* FAB */}
      <button
        onClick={() => setShowCreate(true)}
        className="fixed bottom-24 right-6 md:bottom-8 w-14 h-14 bg-coral text-white rounded-full shadow-xl flex items-center justify-center hover:bg-coral-dark transition-all hover:scale-110 active:scale-100 z-30"
        aria-label="Create session"
      >
        <Plus size={24} />
      </button>

      {showCreate && (
        <CreateSessionForm
          onClose={() => setShowCreate(false)}
          onCreated={() => { setShowCreate(false); refresh(); }}
          onToast={setToast}
        />
      )}

      {toast && <Toast message={toast} type="success" onClose={() => setToast(null)} />}
    </div>
  );
}
