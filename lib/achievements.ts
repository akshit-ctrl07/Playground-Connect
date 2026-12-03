import { ACHIEVEMENTS } from "@/lib/data/achievements";
import {
  getExploredGames,
  getJoinedSessionIds,
  getSavedPlans,
  getUnlockedAchievements,
  getCreatedSessionIds,
  unlockAchievement,
} from "@/lib/storage";
import type { Achievement } from "@/lib/types";

// IDs of the 6 featured traditional games
const FEATURED_GAME_IDS = [
  "gilli-danda",
  "kancha",
  "stapu",
  "kho-kho",
  "chhupan-chhupai",
  "langdi",
];

// Evaluate all achievement conditions and unlock any newly earned ones.
// Returns an array of Achievement objects that were newly unlocked this call.
export function checkAndUnlockAchievements(): Achievement[] {
  if (typeof window === "undefined") return [];

  const explored = getExploredGames();
  const joined = getJoinedSessionIds();
  const plans = getSavedPlans();
  const created = getCreatedSessionIds();

  const conditions: Array<{ id: string; met: boolean }> = [
    { id: "first-explorer", met: explored.length >= 1 },
    { id: "five-explorer", met: explored.length >= 5 },
    { id: "master-explorer", met: explored.length >= 15 },
    { id: "first-session", met: joined.length >= 1 },
    { id: "three-sessions", met: joined.length >= 3 },
    { id: "first-plan", met: plans.length >= 1 },
    { id: "five-plans", met: plans.length >= 5 },
    { id: "outdoor-champion", met: explored.length >= 10 && joined.length >= 2 },
    {
      id: "games-guru",
      met: FEATURED_GAME_IDS.every((id) => explored.includes(id)),
    },
    { id: "play-organizer", met: created.length >= 1 },
  ];

  const newlyUnlocked: Achievement[] = [];

  for (const condition of conditions) {
    if (condition.met) {
      const wasNew = unlockAchievement(condition.id);
      if (wasNew) {
        const achievement = ACHIEVEMENTS.find((a) => a.id === condition.id);
        if (achievement) newlyUnlocked.push(achievement);
      }
    }
  }

  return newlyUnlocked;
}

// Get all achievements with their locked/unlocked status
export function getAchievementsWithStatus(): Array<
  Achievement & { unlocked: boolean }
> {
  const unlocked = getUnlockedAchievements();
  return ACHIEVEMENTS.map((a) => ({
    ...a,
    unlocked: unlocked.includes(a.id),
  }));
}
