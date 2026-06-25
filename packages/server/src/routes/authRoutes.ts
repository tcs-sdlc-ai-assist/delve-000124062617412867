import { Router } from "express";
import { validate } from "../middleware/validate";
import { RegisterSchema, LoginSchema } from "../validators/authValidators";
import { requireAuth } from "../middleware/auth";
import * as authController from "../controllers/authController";

const router = Router();

router.post("/register", validate(RegisterSchema), authController.register);
router.post("/login", validate(LoginSchema), authController.login);
router.get("/me", requireAuth, authController.getMe);

export default router;
