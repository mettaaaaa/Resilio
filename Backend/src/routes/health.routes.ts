import { Router } from "express";
import { prisma } from "../config/prisma.js";
import { AppError } from "../utils/app-error.js";

const router = Router();

// Cek server hidup (tidak menyentuh database)
router.get("/health", (req, res) => {
  res.json({
    status: "OK",
    service: "Resilio Backend",
    timestamp: new Date().toISOString(),
  });
});

// Cek server bisa bicara dengan database
router.get("/health/db", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`; // query paling ringan, hanya untuk tes koneksi
  } catch {
    // Pesan ke client dibuat umum; detail error tidak dibocorkan
    throw new AppError(503, "Database tidak dapat dihubungi");
  }

  res.json({
    status: "OK",
    database: "connected",
    timestamp: new Date().toISOString(),
  });
});

export default router;