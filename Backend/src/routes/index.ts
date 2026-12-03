import { Router } from "express";
import healthRoutes from "./health.routes.js";

const router = Router();

// Menghubungkan health routes
router.use(healthRoutes);

export default router;