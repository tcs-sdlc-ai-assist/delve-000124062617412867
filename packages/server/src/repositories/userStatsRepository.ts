import prisma from "../config/database";
/** Local interface mirroring the Prisma UserStats model (avoids dependency on prisma generate). */
interface UserStats {
  userId: string;
  runs: number;
  wins: number;
  bestScore: number;
  bestFloor: number;
  streak: number;
  longestStreak: number;
  updatedAt: Date;
}

export async function getUserStats(
  userId: string
): Promise<UserStats | null> {
  const stats = await prisma.userStats.findUnique({
    where: { userId },
  });
  return stats;
}

export async function upsertStats(
  userId: string,
  data: { won: boolean; score: number; floor: number }
): Promise<UserStats> {
  const existing = await prisma.userStats.findUnique({
    where: { userId },
  });

  if (!existing) {
    const stats = await prisma.userStats.create({
      data: {
        userId,
        runs: 1,
        wins: data.won ? 1 : 0,
        bestScore: data.score,
        bestFloor: data.floor,
        streak: data.won ? 1 : 0,
        longestStreak: data.won ? 1 : 0,
      },
    });
    return stats;
  }

  const newStreak = data.won ? existing.streak + 1 : 0;
  const newLongestStreak = Math.max(existing.longestStreak, newStreak);

  const stats = await prisma.userStats.update({
    where: { userId },
    data: {
      runs: { increment: 1 },
      wins: data.won ? { increment: 1 } : undefined,
      bestScore: data.score > existing.bestScore ? data.score : undefined,
      bestFloor: data.floor > existing.bestFloor ? data.floor : undefined,
      streak: newStreak,
      longestStreak: newLongestStreak,
    },
  });

  return stats;
}
