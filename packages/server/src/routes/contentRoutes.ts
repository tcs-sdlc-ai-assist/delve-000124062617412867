import { Router } from "express";
import * as contentController from "../controllers/contentController";

const router = Router();

router.get("/", contentController.getContent);

export default router;
