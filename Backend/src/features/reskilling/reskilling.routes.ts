import { Router } from "express";
import { requireAuth } from "../../middleware/auth.middleware.js";
import {
  listRoadmaps,
  patchMilestone,
  postRoadmap,
  postRoadmapDraft,
} from "./reskilling.controller.js";

const router = Router();

router.get("/", requireAuth, listRoadmaps);
router.post("/", requireAuth, postRoadmap);
router.post("/generate", requireAuth, postRoadmapDraft);
router.patch("/milestones/:milestoneId", requireAuth, patchMilestone);

export default router;