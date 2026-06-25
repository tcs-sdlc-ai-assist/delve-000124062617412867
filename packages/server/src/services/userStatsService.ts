import * as userStatsRepository from "../repositories/userStatsRepository";
import { NotFoundError } from "../types";
import type { UserStatsDTO } from "../types";

export async function getUserStats(userId: string): Promise<UserStatsDTO> {
  const stats = await userStatsRepository.getUserStats(userId);
  if (!stats) {
    throw new NotFoundError("User stats not found");
  }

  return {
    userId: stats.userId,
    runs: stats.runs,
    wins: stats.wins,
    bestScore: stats.bestScore,
    bestFloor: stats.bestFloor,
    streak: stats.streak,
    longestStreak: stats.longestStreak,
  };
}
