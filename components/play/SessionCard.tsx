"use client";

import { Users, Clock, Shield } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Session } from "@/lib/types";
import { clsx } from "clsx";

interface SessionCardProps {
  session: Session;
  joined: boolean;
  onJoin: () => void;
}

export function SessionCard({ session, joined, onJoin }: SessionCardProps) {
  const isFull = session.joinedCount >= session.maxPlayers;
  const fillPct = Math.min(100, Math.round((session.joinedCount / session.maxPlayers) * 100));

  const scheduledDate = new Date(session.scheduledAt);
  const now = new Date();
  const isActive = scheduledDate <= now && scheduledDate.getTime() + 2 * 60 * 60 * 1000 > now.getTime();
  const isUpcoming = scheduledDate > now;

  const statusBadge = isFull
    ? { label: "Full", color: "coral" as const }
    : isActive
    ? { label: "Active Now!", color: "mint" as const }
    : isUpcoming
    ? { label: "Upcoming", color: "sky" as const }
    : { label: "Ended", color: "slate" as const };

  const timeStr = scheduledDate.toLocaleDateString("en-IN", {
    weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
  });

  return (
    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-5 card-hover">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <div className="text-3xl mb-1">{session.gameEmoji}</div>
          <h3 className="font-black text-slate-800 text-lg leading-tight">{session.name}</h3>
          <p className="text-slate-500 text-sm">{session.gameName}</p>
        </div>
        <Badge color={statusBadge.color}>{statusBadge.label}</Badge>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Shield size={14} /> <span>Organised by <strong className="text-slate-700">{session.supervisorName}</strong></span>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Clock size={14} /> <span>{timeStr}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Users size={14} />
          <span>{session.joinedCount} / {session.maxPlayers} players</span>
        </div>
      </div>

      {/* Player progress bar */}
      <div className="mb-4">
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className={clsx("h-full rounded-full transition-all", isFull ? "bg-coral" : "bg-mint")}
            style={{ width: `${fillPct}%` }}
          />
        </div>
      </div>

      {joined ? (
        <div className="text-center py-2 bg-mint-light rounded-2xl text-mint-dark font-bold text-sm">
          ✅ You joined this session!
        </div>
      ) : isFull ? (
        <div className="text-center py-2 bg-coral-light rounded-2xl text-coral-dark font-bold text-sm">
          Session is full
        </div>
      ) : (
        <Button variant="primary" size="md" className="w-full" onClick={onJoin}>
          Join Session
        </Button>
      )}
    </div>
  );
}
