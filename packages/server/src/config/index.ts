import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function optionalEnv(name: string, fallback: string): string {
  return process.env[name] || fallback;
}

function requireIntEnv(name: string, fallback?: number): number {
  const raw = process.env[name];
  if (!raw) {
    if (fallback !== undefined) {
      return fallback;
    }
    throw new Error(`Missing required environment variable: ${name}`);
  }
  const parsed = parseInt(raw, 10);
  if (isNaN(parsed)) {
    throw new Error(`Environment variable ${name} must be a valid integer, got: ${raw}`);
  }
  return parsed;
}

export interface AppConfig {
  port: number;
  databaseUrl: string;
  jwtSecret: string;
  jwtExpiry: string;
  corsOrigin: string;
  contentVersion: string;
  dailySeedSecret: string;
  rateLimitMax: number;
  rateLimitWindowMs: number;
  nodeEnv: string;
}

const config: AppConfig = {
  port: requireIntEnv("PORT", 3001),
  databaseUrl: requireEnv("DATABASE_URL"),
  jwtSecret: requireEnv("JWT_SECRET"),
  jwtExpiry: optionalEnv("JWT_EXPIRY", "24h"),
  corsOrigin: optionalEnv("CORS_ORIGIN", "http://localhost:5173"),
  contentVersion: optionalEnv("CONTENT_VERSION", "1.0.0"),
  dailySeedSecret: requireEnv("DAILY_SEED_SECRET"),
  rateLimitMax: requireIntEnv("RATE_LIMIT_MAX", 100),
  rateLimitWindowMs: requireIntEnv("RATE_LIMIT_WINDOW_MS", 60000),
  nodeEnv: optionalEnv("NODE_ENV", "development"),
};

export default config;
