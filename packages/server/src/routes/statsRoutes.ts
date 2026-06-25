import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import * as statsController from "../controllers/statsController";

const router = Router();

router.get("/", requireAuth, statsController.getUserStats);

export default router;
