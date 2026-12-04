import { Router } from "express";
import { requireAuth } from "../../middleware/auth.middleware.js";
import { login, me, register } from "./auth.controller.js";

const router = Router();

// Alamat lengkapnya: POST /api/auth/register dan POST /api/auth/login (publik)
router.post("/register", register);
router.post("/login", login);

// BARU: GET /api/auth/me (butuh token). requireAuth jalan lebih dulu;
// kalau token tidak valid, request berhenti di sana dan `me` tidak pernah dipanggil.
router.get("/me", requireAuth, me);

export default router;