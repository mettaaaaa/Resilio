import { Router } from "express";
import healthRoutes from "./health.routes.js";
import authRoutes from "../features/auth/auth.routes.js";
import profileRoutes from "../features/profile/profile.routes.js"; // BARU
import careerAssessmentRoutes from "../features/career-assessment/career-assessment.routes.js";
import financialSimulatorRoutes from "../features/financial-simulator/financial-simulator.routes.js";
import careerTransitionRoutes from "../features/career-transition/career-transition.routes.js";
import jobMatchingRoutes from "../features/job-matching/job-matching.routes.js";
import reskillingRoutes from "../features/reskilling/reskilling.routes.js";
import postLayoffRoutes from "../features/post-layoff/post-layoff.routes.js";

const router = Router();

router.use(healthRoutes);
router.use("/auth", authRoutes);
router.use("/profile", profileRoutes); // BARU: alamat /api/profile
router.use("/career-assessments", careerAssessmentRoutes);
router.use("/financial-simulations", financialSimulatorRoutes);
router.use("/career-transitions", careerTransitionRoutes);
router.use("/jobs", jobMatchingRoutes);
router.use("/reskilling-roadmaps", reskillingRoutes);
router.use("/post-layoff", postLayoffRoutes);

export default router;