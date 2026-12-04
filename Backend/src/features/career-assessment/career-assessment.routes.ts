import { Router } from "express";
import { requireAuth } from "../../middleware/auth.middleware.js";
import {
  createAssessment,
  listAssessments,
} from "./career-assessment.controller.js";

const router = Router();

router.get("/", requireAuth, listAssessments);
router.post("/", requireAuth, createAssessment);

export default router;