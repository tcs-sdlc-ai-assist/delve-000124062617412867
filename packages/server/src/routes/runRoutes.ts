import { Router } from "express";
import { optionalAuth } from "../middleware/auth";
import { validate } from "../middleware/validate";
import { RunSubmissionSchema, RunIdParamSchema } from "../validators/runValidators";
import * as runController from "../controllers/runController";

const router = Router();

router.post("/submit", optionalAuth, validate(RunSubmissionSchema), runController.submitRun);
router.get("/:runId", validate(RunIdParamSchema, "params"), runController.getRunById);
router.get("/:runId/share", validate(RunIdParamSchema, "params"), runController.getShareableResult);

export default router;
