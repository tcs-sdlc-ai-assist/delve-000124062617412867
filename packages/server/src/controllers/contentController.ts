import { Request, Response, NextFunction } from "express";
import * as contentService from "../services/contentService";

export const getContent = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const version = req.query.version as string | undefined;
    const result = contentService.getContent(version);
    res.json(result);
  } catch (error) {
    next(error);
  }
};
