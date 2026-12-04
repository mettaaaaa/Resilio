import { Router } from "express";
import { requireAuth } from "../../middleware/auth.middleware.js";
import {
  getPlan,
  patchApplication,
  postApplication,
  postPlan,
  removeApplication,
} from "./post-layoff.controller.js";

const router = Router();

router.get("/", requireAuth, getPlan);
router.post("/", requireAuth, postPlan);
router.post("/applications", requireAuth, postApplication);
router.patch("/applications/:applicationId", requireAuth, patchApplication);
router.delete("/applications/:applicationId", requireAuth, removeApplication);

export default router;