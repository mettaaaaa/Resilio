import { Router } from "express";
import { requireAuth } from "../../middleware/auth.middleware.js";
import {
  createTransition,
  listRecommendations,
  listTransitions,
} from "./career-transition.controller.js";

const router = Router();

router.get("/", requireAuth, listTransitions);
router.post("/", requireAuth, createTransition);
router.get("/recommendations", requireAuth, listRecommendations);

export default router;