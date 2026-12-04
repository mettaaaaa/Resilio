import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../utils/app-error.js";

// Dipasang di route yang butuh login. Client harus mengirim header:
//   Authorization: Bearer <token>
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    throw new AppError(401, "Token tidak ditemukan");
  }

  const token = header.slice("Bearer ".length);

  try {
    // verify() mengecek tanda tangan dan masa berlaku token.
    // Algoritma dikunci ke HS256 supaya token dengan algoritma lain ditolak.
    const payload = jwt.verify(token, env.JWT_SECRET, {
      algorithms: ["HS256"],
    });

    // Token kita selalu berbentuk objek dengan "sub" berisi ID user.
    if (typeof payload === "string" || !payload.sub) {
      throw new Error("Payload token tidak sesuai");
    }

    // Disimpan di res.locals supaya bisa dibaca controller setelah middleware ini.
    res.locals.userId = payload.sub;
  } catch {
    // Token palsu, rusak, atau kedaluwarsa: semuanya diberi pesan yang sama.
    throw new AppError(401, "Token tidak valid atau sudah kedaluwarsa");
  }

  next();
}