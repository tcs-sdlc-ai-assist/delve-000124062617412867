import prisma from "../config/database";
/** Local interface mirroring the Prisma Run model (avoids dependency on prisma generate). */
interface Run {
  id: string;
  userId: string | null;
  mode: string;
  seed: string;
  contentVersion: string;
  actionLog: unknown;
  score: number;
  floor: number;
  verified: boolean;
  ranked: boolean;
  createdAt: Date;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  displayName: string;
  score: number;
  runId: string;
}

export interface LeaderboardResult {
  entries: LeaderboardEntry[];
  total: number;
}

export interface PaginatedRuns {
  runs: Run[];
  total: number;
}

export async function createRun(data: {
  userId?: string;
  mode: string;
  seed: string;
  contentVersion: string;
  actionLog: unknown;
  score: number;
  floor: number;
  verified: boolean;
  ranked: boolean;
}): Promise<Run> {
  const run = await prisma.run.create({
    data: {
      userId: data.userId ?? null,
      mode: data.mode,
      seed: data.seed,
      contentVersion: data.contentVersion,
      actionLog: data.actionLog as object,
      score: data.score,
      floor: data.floor,
      verified: data.verified,
      ranked: data.ranked,
    },
  });
  return run;
}

export async function getRunById(runId: string): Promise<Run | null> {
  const run = await prisma.run.findUnique({
    where: { id: runId },
  });
  return run;
}

export async function getRunsByUser(
  userId: string,
  page: number,
  pageSize: number
): Promise<PaginatedRuns> {
  const skip = (page - 1) * pageSize;

  const [runs, total] = await Promise.all([
    prisma.run.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
      skip,
      take: pageSize,
    }),
    prisma.run.count({
      where: { userId },
    }),
  ]);

  return { runs, total };
}

export async function getDailyLeaderboard(
  date: string,
  page: number,
  pageSize: number
): Promise<LeaderboardResult> {
  const dailySeed = await prisma.dailySeed.findUnique({
    where: { date },
  });

  if (!dailySeed) {
    return { entries: [], total: 0 };
  }

  const seed = dailySeed.seed;
  const skip = (page - 1) * pageSize;

  const [rawEntries, total] = await Promise.all([
    prisma.run.findMany({
      where: {
        mode: "daily",
        seed,
      },
      orderBy: { score: "desc" },
      skip,
      take: pageSize,
      include: {
        user: {
          select: {
            id: true,
            displayName: true,
          },
        },
      },
    }),
    prisma.run.count({
      where: {
        mode: "daily",
        seed,
      },
    }),
  ]);

  const entries: LeaderboardEntry[] = rawEntries.map((entry: { id: string; userId: string | null; score: number; user?: { displayName: string } | null }, index: number) => ({
    rank: skip + index + 1,
    userId: entry.userId ?? "",
    displayName: entry.user?.displayName ?? "Anonymous",
    score: entry.score,
    runId: entry.id,
  }));

  return { entries, total };
}

export async function getAllTimeLeaderboard(
  page: number,
  pageSize: number
): Promise<LeaderboardResult> {
  const skip = (page - 1) * pageSize;

  const [rawEntries, total] = await Promise.all([
    prisma.run.findMany({
      where: { verified: true },
      orderBy: { score: "desc" },
      skip,
      take: pageSize,
      include: {
        user: {
          select: {
            id: true,
            displayName: true,
          },
        },
      },
    }),
    prisma.run.count({
      where: { verified: true },
    }),
  ]);

  const entries: LeaderboardEntry[] = rawEntries.map((entry: { id: string; userId: string | null; score: number; user?: { displayName: string } | null }, index: number) => ({
    rank: skip + index + 1,
    userId: entry.userId ?? "",
    displayName: entry.user?.displayName ?? "Anonymous",
    score: entry.score,
    runId: entry.id,
  }));

  return { entries, total };
}

export async function checkDailyAttempt(
  userId: string,
  seed: string
): Promise<boolean> {
  const existingRun = await prisma.run.findFirst({
    where: {
      userId,
      mode: "daily",
      seed,
    },
  });

  return existingRun !== null;
}
