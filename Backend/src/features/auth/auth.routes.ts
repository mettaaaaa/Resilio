import { Router } from "express";
import { login, register } from "./auth.controller.js";

const router = Router();

// Alamat lengkapnya nanti: POST /api/auth/register dan POST /api/auth/login
router.post("/register", register);
router.post("/login", login);

export default router;