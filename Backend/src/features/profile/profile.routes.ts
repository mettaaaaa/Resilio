import { Router } from "express";
import { requireAuth } from "../../middleware/auth.middleware.js";
import { getMyProfile, putMyProfile } from "./profile.controller.js";

const router = Router();

router.get("/", requireAuth, getMyProfile);
router.put("/", requireAuth, putMyProfile);

export default router;