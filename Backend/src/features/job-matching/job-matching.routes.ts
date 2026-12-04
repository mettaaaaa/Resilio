import { Router } from "express";
import { requireAuth } from "../../middleware/auth.middleware.js";
import {
  getJobs,
  postJob,
  putJobInteraction,
} from "./job-matching.controller.js";

const router = Router();

router.get("/", requireAuth, getJobs);
router.post("/", requireAuth, postJob);
router.put("/:jobId/interaction", requireAuth, putJobInteraction);

export default router;