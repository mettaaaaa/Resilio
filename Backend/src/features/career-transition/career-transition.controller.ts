import type { Request, Response } from "express";
import {
  createCareerTransition,
  getCareerRecommendations, // BARU
  getCareerTransitions,
} from "./career-transition.service.js";
import { createCareerTransitionSchema } from "./career-transition.schema.js";

export async function createTransition(req: Request, res: Response) {
  const input = createCareerTransitionSchema.parse(req.body);
  const userId = res.locals.userId as string;

  const transition = await createCareerTransition(userId, input);

  res.status(201).json({
    status: "success",
    data: { transition },
  });
}

export async function listTransitions(req: Request, res: Response) {
  const userId = res.locals.userId as string;
  const transitions = await getCareerTransitions(userId);

  res.status(200).json({
    status: "success",
    data: { transitions },
  });
}

export async function listRecommendations(req: Request, res: Response) {
  const userId = res.locals.userId as string;
  const recommendations = await getCareerRecommendations(userId);

  res.status(200).json({
    status: "success",
    data: { recommendations },
  });
}