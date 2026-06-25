import crypto from "crypto";
import config from "../config";
import type { DailySeedResponse } from "../types";

function getTodayDateUTC(): string {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const day = String(now.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function generateSeed(date: string, secret: string): string {
  return crypto
    .createHash("sha256")
    .update(`${date}:${secret}`)
    .digest("hex");
}

export function getDailySeed(): DailySeedResponse {
  const date = getTodayDateUTC();
  const seed = generateSeed(date, config.dailySeedSecret);

  return {
    seed,
    contentVersion: config.contentVersion,
    date,
  };
}
