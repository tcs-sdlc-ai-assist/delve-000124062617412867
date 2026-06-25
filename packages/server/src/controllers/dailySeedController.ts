import { Request, Response, NextFunction } from "express";
import * as dailySeedService from "../services/dailySeedService";

export const getDailySeed = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = dailySeedService.getDailySeed();
    res.json(result);
  } catch (error) {
    next(error);
  }
};
