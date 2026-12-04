import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { env } from "../config/env.js";
import { AppError } from "../utils/app-error.js";

// Dipakai kalau tidak ada route yang cocok -> 404
export function notFoundHandler(req: Request, res: Response) {
  res.status(404).json({
    status: "error",
    message: `Route ${req.method} ${req.originalUrl} tidak ditemukan`,
  });
}

// Penangkap semua error. Express mengenali error handler dari
// jumlah parameternya (harus 4), jadi _next jangan dihapus.
export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  // Input tidak lolos validasi Zod -> 400
  if (err instanceof ZodError) {
    return res.status(400).json({
      status: "error",
      message: "Validasi gagal",
      errors: err.issues,
    });
  }

  // Error yang sengaja kita lempar sendiri
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: "error",
      message: err.message,
    });
  }

  // Error tak terduga -> 500. Detail hanya ditampilkan saat development,
  // supaya production tidak membocorkan informasi internal.
  console.error(err);
  res.status(500).json({
    status: "error",
    message: "Terjadi kesalahan pada server",
    ...(env.NODE_ENV === "development" && {
      detail: err instanceof Error ? err.message : String(err),
    }),
  });
}