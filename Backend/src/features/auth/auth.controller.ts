import type { Request, Response } from "express";
import { loginSchema, registerSchema } from "./auth.schema.js";
import { loginUser, registerUser } from "./auth.service.js";

export async function register(req: Request, res: Response) {
  // parse() melempar ZodError kalau data tidak valid.
  // Di Express 5, error dari fungsi async otomatis diteruskan ke errorHandler,
  // jadi tidak perlu try/catch di sini.
  const input = registerSchema.parse(req.body);

  const result = await registerUser(input);

  res.status(201).json({
    status: "success",
    data: result,
  });
}

export async function login(req: Request, res: Response) {
  const input = loginSchema.parse(req.body);

  const result = await loginUser(input);

  res.status(200).json({
    status: "success",
    data: result,
  });
}