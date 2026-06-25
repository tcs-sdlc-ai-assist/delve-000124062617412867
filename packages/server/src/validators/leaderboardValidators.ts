import { z } from "zod";

export const DailyLeaderboardQuerySchema = z.object({
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/)
    .optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export const AllTimeLeaderboardQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export type DailyLeaderboardQueryInput = z.infer<typeof DailyLeaderboardQuerySchema>;
export type AllTimeLeaderboardQueryInput = z.infer<typeof AllTimeLeaderboardQuerySchema>;
