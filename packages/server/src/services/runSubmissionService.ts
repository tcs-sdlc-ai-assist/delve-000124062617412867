import { replay, DEFAULT_CONTENT } from "@delve/engine";
import * as runRepository from "../repositories/runRepository";
import * as userStatsRepository from "../repositories/userStatsRepository";
import {
  InvalidActionLogError,
  AttemptLimitExceededError,
} from "../types";
import type { RunSubmissionRequest, RunSubmissionResponse } from "../types";

export async function submitRun(
  data: RunSubmissionRequest,
  userId?: string
): Promise<RunSubmissionResponse> {
  if (data.mode === "daily" && userId) {
    const hasAttempted = await runRepository.checkDailyAttempt(
      userId,
      data.seed
    );
    if (hasAttempted) {
      throw new AttemptLimitExceededError(
        "You have already submitted a daily run for this seed"
      );
    }
  }

  const content = DEFAULT_CONTENT;
  const replayResult = replay(
    data.actionLog,
    data.seed,
    data.contentVersion,
    content
  );

  if (!replayResult.valid) {
    throw new InvalidActionLogError(
      "Invalid action log",
      replayResult.reason
    );
  }

  const ranked = data.mode === "daily" && userId != null;

  const run = await runRepository.createRun({
    userId,
    mode: data.mode,
    seed: data.seed,
    contentVersion: data.contentVersion,
    actionLog: data.actionLog,
    score: replayResult.score,
    floor: replayResult.floor,
    verified: true,
    ranked,
  });

  if (userId) {
    await userStatsRepository.upsertStats(userId, {
      won: replayResult.win,
      score: replayResult.score,
      floor: replayResult.floor,
    });
  }

  return {
    runId: run.id,
    verified: true,
    score: replayResult.score,
    ranked,
  };
}
