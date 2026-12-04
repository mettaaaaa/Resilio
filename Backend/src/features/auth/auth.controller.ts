import type { Request, Response } from "express";
import { loginSchema, registerSchema } from "./auth.schema.js";
import { getUserById, loginUser, registerUser } from "./auth.service.js";


export async function register(req: Request, res: Response) {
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

export async function me(req: Request, res: Response) {
  const userId = res.locals.userId as string;

  const user = await getUserById(userId);

  res.status(200).json({
    status: "success",
    data: { user },
  });
}