import type { Request, Response } from "express";
import {
  createCareerAssessment,
  getCareerAssessments,
} from "./career-assessment.service.js";
import { createCareerAssessmentSchema } from "./career-assessment.schema.js";

export async function createAssessment(req: Request, res: Response) {
  const input = createCareerAssessmentSchema.parse(req.body);
  const userId = res.locals.userId as string;

  const assessment = await createCareerAssessment(userId, input);

  res.status(201).json({
    status: "success",
    data: { assessment },
  });
}

export async function listAssessments(req: Request, res: Response) {
  const userId = res.locals.userId as string;
  const assessments = await getCareerAssessments(userId);

  res.status(200).json({
    status: "success",
    data: { assessments },
  });
}