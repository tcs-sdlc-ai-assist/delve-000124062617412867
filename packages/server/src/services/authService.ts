import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../config";
import * as userRepository from "../repositories/userRepository";
import * as userStatsRepository from "../repositories/userStatsRepository";
import { AuthenticationError, NotFoundError } from "../types";
import type { AuthTokenResponse } from "../types";

const BCRYPT_ROUNDS = 10;

interface JwtPayload {
  userId: string;
  username: string;
  displayName: string;
}

function signToken(payload: JwtPayload): string {
  // Spread into a plain object literal to satisfy jwt.sign's payload overload
  const tokenPayload = {
    userId: payload.userId,
    username: payload.username,
    displayName: payload.displayName,
  };
  const secret: jwt.Secret = config.jwtSecret;
  // jwt.sign expiresIn accepts "24h" at runtime; newer @types/jsonwebtoken brands it as StringValue
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const options: jwt.SignOptions = { expiresIn: config.jwtExpiry as any };
  return jwt.sign(tokenPayload, secret, options);
}

export async function register(
  username: string,
  displayName: string,
  password: string
): Promise<AuthTokenResponse> {
  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

  const user = await userRepository.createUser({
    username,
    displayName,
    passwordHash,
  });

  await userStatsRepository.upsertStats(user.id, {
    won: false,
    score: 0,
    floor: 0,
  });

  const token = signToken({
    userId: user.id,
    username: user.username,
    displayName: user.displayName,
  });

  return {
    token,
    user: {
      userId: user.id,
      username: user.username,
      displayName: user.displayName,
    },
  };
}

export async function login(
  username: string,
  password: string
): Promise<AuthTokenResponse> {
  const user = await userRepository.findByUsername(username);
  if (!user) {
    throw new AuthenticationError("Invalid username or password");
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    throw new AuthenticationError("Invalid username or password");
  }

  const token = signToken({
    userId: user.id,
    username: user.username,
    displayName: user.displayName,
  });

  return {
    token,
    user: {
      userId: user.id,
      username: user.username,
      displayName: user.displayName,
    },
  };
}

export async function getMe(
  userId: string
): Promise<{ userId: string; username: string; displayName: string }> {
  const user = await userRepository.findById(userId);
  if (!user) {
    throw new NotFoundError("User not found");
  }

  return {
    userId: user.id,
    username: user.username,
    displayName: user.displayName,
  };
}
