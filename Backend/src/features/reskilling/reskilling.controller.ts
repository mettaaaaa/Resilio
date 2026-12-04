import type { Request, Response } from "express";
import {
  createRoadmap,
  getRoadmaps,
  updateMilestoneCompletion,
} from "./reskilling.service.js";
import {
  createReskillingRoadmapSchema,
  updateMilestoneSchema,
} from "./reskilling.schema.js";

export async function postRoadmap(req: Request, res: Response) {
  const input = createReskillingRoadmapSchema.parse(req.body);
  const userId = res.locals.userId as string;

  const roadmap = await createRoadmap(userId, input);

  res.status(201).json({
    status: "success",
    data: { roadmap },
  });
}

export async function listRoadmaps(req: Request, res: Response) {
  const userId = res.locals.userId as string;
  const roadmaps = await getRoadmaps(userId);

  res.status(200).json({
    status: "success",
    data: { roadmaps },
  });
}

export async function patchMilestone(req: Request, res: Response) {
  const input = updateMilestoneSchema.parse(req.body);
  const milestoneId = req.params["milestoneId"];
  const userId = res.locals.userId as string;

  if (!milestoneId || Array.isArray(milestoneId)) {
    res.status(400).json({
      status: "error",
      message: "A single milestone ID is required",
    });
    return;
  }

  const milestone = await updateMilestoneCompletion(
    userId,
    milestoneId,
    input.completed
  );

  if (!milestone) {
    res.status(404).json({
      status: "error",
      message: "Milestone not found",
    });
    return;
  }

  res.status(200).json({
    status: "success",
    data: { milestone },
  });
}