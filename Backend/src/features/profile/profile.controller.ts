import type { Request, Response } from "express";
import { upsertProfileSchema } from "./profile.schema.js";
import { getProfile, upsertProfile } from "./profile.service.js";

export async function getMyProfile(req: Request, res: Response) {
  const userId = res.locals.userId as string; 
  const profile = await getProfile(userId);

  res.status(200).json({
    status: "success",
    data: { profile },
  });
}

export async function putMyProfile(req: Request, res: Response) {
  const input = upsertProfileSchema.parse(req.body);
  const userId = res.locals.userId as string;

  const profile = await upsertProfile(userId, input);

  res.status(200).json({
    status: "success",
    data: { profile },
  });
}