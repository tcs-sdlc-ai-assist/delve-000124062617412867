import { z } from "zod";

const ActionLogEntrySchema = z.object({
  t: z.number(),
  action: z.string(),
  params: z.record(z.any()),
});

export const RunSubmissionSchema = z.object({
  mode: z.enum(["daily", "endless"]),
  seed: z.string().min(1),
  contentVersion: z.string().min(1),
  actionLog: z.array(ActionLogEntrySchema).min(1),
  clientScore: z.number().optional(),
});

export const RunIdParamSchema = z.object({
  runId: z.string().uuid(),
});

export type RunSubmissionInput = z.infer<typeof RunSubmissionSchema>;
export type RunIdParamInput = z.infer<typeof RunIdParamSchema>;
