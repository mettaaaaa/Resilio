import { Router } from "express";
import { requireAuth } from "../../middleware/auth.middleware.js";
import {
  createSimulation,
  listSimulations,
} from "./financial-simulator.controller.js";

const router = Router();

router.get("/", requireAuth, listSimulations);
router.post("/", requireAuth, createSimulation);

export default router;