import { Router } from "express";
import healthRoutes from "./health.routes.js";
import authRoutes from "../features/auth/auth.routes.js";

const router = Router();

// Menghubungkan health routes
router.use(healthRoutes);

// BARU: semua route auth diberi awalan /auth (jadi /api/auth/...)
router.use("/auth", authRoutes);

export default router;