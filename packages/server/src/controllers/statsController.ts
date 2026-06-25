import { Request, Response, NextFunction } from "express";
import * as userStatsService from "../services/userStatsService";

export const getUserStats = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await userStatsService.getUserStats(req.user!.userId);
    res.json(result);
  } catch (error) {
    next(error);
  }
};
