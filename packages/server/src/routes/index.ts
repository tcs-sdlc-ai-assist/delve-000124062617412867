import { Express } from "express";
import runRoutes from "./runRoutes";
import leaderboardRoutes from "./leaderboardRoutes";
import statsRoutes from "./statsRoutes";
import authRoutes from "./authRoutes";
import contentRoutes from "./contentRoutes";
import dailySeedRoutes from "./dailySeedRoutes";
import healthRoutes from "./healthRoutes";

export function registerRoutes(app: Express): void {
  app.use("/api/v1/run", runRoutes);
  app.use("/api/v1/leaderboard", leaderboardRoutes);
  app.use("/api/v1/stats", statsRoutes);
  app.use("/api/v1/auth", authRoutes);
  app.use("/api/v1/content", contentRoutes);
  app.use("/api/v1/daily-seed", dailySeedRoutes);
  app.use("/api/v1/health", healthRoutes);
}
