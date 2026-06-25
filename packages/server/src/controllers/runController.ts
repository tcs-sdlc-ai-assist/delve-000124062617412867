import { Request, Response, NextFunction } from "express";
import * as runSubmissionService from "../services/runSubmissionService";
import * as shareableResultService from "../services/shareableResultService";
import * as runRepository from "../repositories/runRepository";
import { NotFoundError } from "../types";

export const submitRun = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await runSubmissionService.submitRun(
      req.body,
      req.user?.userId
    );
    res.status(201).json(result);
  } catch (error) {
    next(error);
  }
};

export const getRunById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const run = await runRepository.getRunById(req.params.runId);
    if (!run) {
      throw new NotFoundError("Run not found");
    }
    res.json(run);
  } catch (error) {
    next(error);
  }
};

export const getShareableResult = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const result = await shareableResultService.getShareableResult(
      req.params.runId
    );
    res.json(result);
  } catch (error) {
    next(error);
  }
};
