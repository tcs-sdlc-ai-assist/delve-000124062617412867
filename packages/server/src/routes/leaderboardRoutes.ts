import { Router } from "express";
import { validate } from "../middleware/validate";
import {
  DailyLeaderboardQuerySchema,
  AllTimeLeaderboardQuerySchema,
} from "../validators/leaderboardValidators";
import * as leaderboardController from "../controllers/leaderboardController";

const router = Router();

router.get("/daily", validate(DailyLeaderboardQuerySchema, "query"), leaderboardController.getDailyLeaderboard);
router.get("/alltime", validate(AllTimeLeaderboardQuerySchema, "query"), leaderboardController.getAllTimeLeaderboard);

export default router;
