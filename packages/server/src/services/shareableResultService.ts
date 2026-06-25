import * as runRepository from "../repositories/runRepository";
import { NotFoundError } from "../types";
import type { ShareableResultDTO } from "../types";

export async function getShareableResult(
  runId: string
): Promise<ShareableResultDTO> {
  const run = await runRepository.getRunById(runId);
  if (!run) {
    throw new NotFoundError("Run not found");
  }

  const win = run.floor >= 15;
  const outcome = win ? "Win" : "Loss";
  const summary = `Delve Daily - Score: ${run.score} - Floor ${run.floor}/15 - [${outcome}]`;

  const createdAt = run.createdAt instanceof Date ? run.createdAt : new Date(run.createdAt);
  const date = createdAt.toISOString().split("T")[0];

  return {
    summary,
    shareUrl: `/runs/${run.id}`,
    score: run.score,
    floor: run.floor,
    win,
    mode: run.mode as "daily" | "endless",
    date,
  };
}
