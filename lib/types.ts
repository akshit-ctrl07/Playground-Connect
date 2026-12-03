// ─── Game ───────────────────────────────────────────────────────────────────

export type Difficulty = "easy" | "medium" | "hard";
export type EnergyLevel = "low" | "medium" | "high";
export type SpaceRequired = "small" | "medium" | "large";
export type AgeGroup = "3-5" | "6-10" | "11-14" | "mixed";

export interface Game {
  id: string;
  name: string;
  emoji: string;
  minPlayers: number;
  maxPlayers: number;
  ageGroup: AgeGroup[];
  shortDescription: string;
  rules: string[];
  difficulty: Difficulty;
  energyLevel: EnergyLevel;
  spaceRequired: SpaceRequired;
  tags: string[];
  culturalOrigin: string;
}

// ─── AI Generator ───────────────────────────────────────────────────────────

export interface PlanInput {
  playerCount: number;
  ageGroup: string;
  spaceAvailable: string;
  timeAvailable: number;
}

export interface RecommendedGame {
  rank: 1 | 2 | 3;
  name: string;
  whyRecommended: string;
  players: string;
  duration: number;
  setup: string;
  howToPlay: string[];
  safetyTip: string;
}

export interface GeneratedPlan {
  sessionTitle: string;
  totalDuration: number;
  games: RecommendedGame[];
  supervisorNotes: string;
  encouragementMessage: string;
}

// ─── Sessions ────────────────────────────────────────────────────────────────

export interface Session {
  id: string;
  name: string;
  gameId: string;
  gameName: string;
  gameEmoji: string;
  supervisorName: string;
  scheduledAt: string; // ISO date string
  maxPlayers: number;
  joinedCount: number;
  createdAt: string; // ISO date string
}

// ─── Achievements ────────────────────────────────────────────────────────────

export interface Achievement {
  id: string;
  title: string;
  description: string;
  emoji: string;
  color: string; // Tailwind bg color class
}

// ─── Storage State ───────────────────────────────────────────────────────────

export interface StorageState {
  exploredGames: string[];        // array of game IDs
  sessions: Session[];
  savedPlans: GeneratedPlan[];
  unlockedAchievements: string[]; // array of achievement IDs
  joinedSessionIds: string[];     // array of session IDs user joined
}
