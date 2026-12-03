import type { Session, GeneratedPlan } from "@/lib/types";

// ─── Keys ────────────────────────────────────────────────────────────────────

const KEYS = {
  exploredGames: "pc_explored_games",
  sessions: "pc_sessions",
  savedPlans: "pc_saved_plans",
  unlockedAchievements: "pc_unlocked_achievements",
  joinedSessionIds: "pc_joined_session_ids",
  createdSessionIds: "pc_created_session_ids",
} as const;

// ─── Safe JSON helpers ────────────────────────────────────────────────────────

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota exceeded or private browsing — fail silently
  }
}

// ─── Explored Games ───────────────────────────────────────────────────────────

export function getExploredGames(): string[] {
  return safeRead<string[]>(KEYS.exploredGames, []);
}

export function markGameExplored(gameId: string): void {
  const current = getExploredGames();
  if (!current.includes(gameId)) {
    safeWrite(KEYS.exploredGames, [...current, gameId]);
  }
}

export function isGameExplored(gameId: string): boolean {
  return getExploredGames().includes(gameId);
}

// ─── Sessions ─────────────────────────────────────────────────────────────────

export function getSessions(): Session[] {
  const all = safeRead<Session[]>(KEYS.sessions, []);
  // Filter out sessions older than 24 hours
  const cutoff = Date.now() - 24 * 60 * 60 * 1000;
  return all.filter((s) => new Date(s.createdAt).getTime() > cutoff);
}

export function createSession(session: Session): void {
  const current = getSessions();
  safeWrite(KEYS.sessions, [...current, session]);
  const created = getCreatedSessionIds();
  safeWrite(KEYS.createdSessionIds, [...created, session.id]);
}

export function joinSession(sessionId: string): void {
  const sessions = getSessions();
  const updated = sessions.map((s) =>
    s.id === sessionId ? { ...s, joinedCount: s.joinedCount + 1 } : s
  );
  safeWrite(KEYS.sessions, updated);

  const joined = getJoinedSessionIds();
  if (!joined.includes(sessionId)) {
    safeWrite(KEYS.joinedSessionIds, [...joined, sessionId]);
  }
}

export function getJoinedSessionIds(): string[] {
  return safeRead<string[]>(KEYS.joinedSessionIds, []);
}

export function getCreatedSessionIds(): string[] {
  return safeRead<string[]>(KEYS.createdSessionIds, []);
}

// ─── Saved Plans ──────────────────────────────────────────────────────────────

export function getSavedPlans(): GeneratedPlan[] {
  return safeRead<GeneratedPlan[]>(KEYS.savedPlans, []);
}

export function savePlan(plan: GeneratedPlan): void {
  const current = getSavedPlans();
  safeWrite(KEYS.savedPlans, [plan, ...current]);
}

// ─── Achievements ─────────────────────────────────────────────────────────────

export function getUnlockedAchievements(): string[] {
  return safeRead<string[]>(KEYS.unlockedAchievements, []);
}

export function unlockAchievement(achievementId: string): boolean {
  const current = getUnlockedAchievements();
  if (current.includes(achievementId)) return false; // already unlocked
  safeWrite(KEYS.unlockedAchievements, [...current, achievementId]);
  return true; // newly unlocked
}

// ─── Stats (for dashboard) ────────────────────────────────────────────────────

export interface AppStats {
  gamesExplored: number;
  sessionsJoined: number;
  badgesEarned: number;
  plansGenerated: number;
}

export function getAppStats(): AppStats {
  return {
    gamesExplored: getExploredGames().length,
    sessionsJoined: getJoinedSessionIds().length,
    badgesEarned: getUnlockedAchievements().length,
    plansGenerated: getSavedPlans().length,
  };
}
