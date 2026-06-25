import { Request, Response, NextFunction } from "express";
import { ZodError } from "zod";
import { AppError } from "../types";
import config from "../config";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  if (err instanceof AppError) {
    const body = err.toJSON();
    if (config.nodeEnv === "development") {
      res.status(err.statusCode).json({ ...body, stack: err.stack });
    } else {
      res.status(err.statusCode).json(body);
    }
    return;
  }

  if (err instanceof ZodError) {
    const formatted = err.errors.map((e) => ({
      path: e.path.join("."),
      message: e.message,
    }));
    const body: Record<string, unknown> = {
      error: "Validation failed",
      details: formatted,
      statusCode: 400,
    };
    if (config.nodeEnv === "development") {
      body.stack = err.stack;
    }
    res.status(400).json(body);
    return;
  }

  console.error("Unhandled error:", err);

  const body: Record<string, unknown> = {
    error: "Internal Server Error",
    statusCode: 500,
  };
  if (config.nodeEnv === "development") {
    body.stack = err.stack;
  }
  res.status(500).json(body);
};
