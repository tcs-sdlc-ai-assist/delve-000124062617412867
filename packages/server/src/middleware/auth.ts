import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import config from "../config";
import { AuthenticationError, AuthenticatedUser } from "../types";

interface JwtPayload {
  userId: string;
  username: string;
  displayName: string;
}

function extractToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return null;
  }
  return header.slice(7);
}

export const requireAuth = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const token = extractToken(req);
    if (!token) {
      throw new AuthenticationError("Authentication required", "No Bearer token provided");
    }

    const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload;

    req.user = {
      userId: decoded.userId,
      username: decoded.username,
      displayName: decoded.displayName,
      isGuest: false,
    };

    next();
  } catch (err) {
    if (err instanceof AuthenticationError) {
      next(err);
      return;
    }
    if (err instanceof jwt.JsonWebTokenError) {
      next(new AuthenticationError("Invalid token", err.message));
      return;
    }
    if (err instanceof jwt.TokenExpiredError) {
      next(new AuthenticationError("Token expired", "JWT token has expired"));
      return;
    }
    next(new AuthenticationError("Authentication failed"));
  }
};

export const optionalAuth = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  try {
    const token = extractToken(req);
    if (!token) {
      req.user = null;
      next();
      return;
    }

    const decoded = jwt.verify(token, config.jwtSecret) as JwtPayload;

    req.user = {
      userId: decoded.userId,
      username: decoded.username,
      displayName: decoded.displayName,
      isGuest: false,
    };

    next();
  } catch {
    req.user = null;
    next();
  }
};
