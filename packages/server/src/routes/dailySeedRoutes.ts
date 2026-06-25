import { Router } from "express";
import * as dailySeedController from "../controllers/dailySeedController";

const router = Router();

router.get("/", dailySeedController.getDailySeed);

export default router;
