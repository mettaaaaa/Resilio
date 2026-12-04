import { Router } from "express";
import { requireAuth } from "../../middleware/auth.middleware.js";
import {
  createTransition,
  listTransitions,
} from "./career-transition.controller.js";

const router = Router();

router.get("/", requireAuth, listTransitions);
router.post("/", requireAuth, createTransition);

export default router;