import { Router } from "express";
import { requireAuth } from "../../middleware/auth.middleware.js";
import {
  getPlan,
  patchApplication,
  patchBudget,
  postBudget,
  postGoal,
  patchGoal,
  postApplication,
  postPlan,
  removeApplication,
} from "./post-layoff.controller.js";

const router = Router();

router.get("/", requireAuth, getPlan);
router.post("/", requireAuth, postPlan);
router.post("/applications", requireAuth, postApplication);
router.post("/budgets", requireAuth, postBudget);
router.post("/goals", requireAuth, postGoal);
router.patch("/budgets/:budgetId", requireAuth, patchBudget);
router.patch("/goals/:goalId", requireAuth, patchGoal);
router.patch("/applications/:applicationId", requireAuth, patchApplication);
router.delete("/applications/:applicationId", requireAuth, removeApplication);

export default router;
