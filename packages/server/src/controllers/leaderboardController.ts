import { Request, Response, NextFunction } from "express";
import * as leaderboardService from "../services/leaderboardService";

export const getDailyLeaderboard = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const date = req.query.date as string | undefined;
    const page = req.query.page ? Number(req.query.page) : undefined;
    const pageSize = req.query.pageSize ? Number(req.query.pageSize) : undefined;
    const resolvedPage = page ?? 1;
    const resolvedPageSize = pageSize ?? 20;
    const result = await leaderboardService.getDailyLeaderboard(
      date,
      resolvedPage,
      resolvedPageSize
    );
    res.json({ ...result, page: resolvedPage, pageSize: resolvedPageSize });
  } catch (error) {
    next(error);
  }
};

export const getAllTimeLeaderboard = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const page = req.query.page ? Number(req.query.page) : undefined;
    const pageSize = req.query.pageSize ? Number(req.query.pageSize) : undefined;
    const resolvedPage = page ?? 1;
    const resolvedPageSize = pageSize ?? 20;
    const result = await leaderboardService.getAllTimeLeaderboard(resolvedPage, resolvedPageSize);
    res.json({ ...result, page: resolvedPage, pageSize: resolvedPageSize });
  } catch (error) {
    next(error);
  }
};
