import type { Request, Response } from "express";
import {
  addApplication,
  createPostLayoffPlan,
  deleteApplication,
  getPostLayoffPlan,
  updateApplication,
} from "./post-layoff.service.js";
import {
  createApplicationSchema,
  createPostLayoffPlanSchema,
  updateApplicationSchema,
} from "./post-layoff.schema.js";

function getIdParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export async function getPlan(req: Request, res: Response) {
  const plan = await getPostLayoffPlan(res.locals.userId as string);
  res.status(200).json({ status: "success", data: { plan } });
}

export async function postPlan(req: Request, res: Response) {
  const input = createPostLayoffPlanSchema.parse(req.body);
  const plan = await createPostLayoffPlan(res.locals.userId as string, input);
  res.status(201).json({ status: "success", data: { plan } });
}

export async function postApplication(req: Request, res: Response) {
  const input = createApplicationSchema.parse(req.body);
  const application = await addApplication(
    res.locals.userId as string,
    input
  );

  if (!application) {
    res.status(404).json({ status: "error", message: "Plan not found" });
    return;
  }

  res.status(201).json({ status: "success", data: { application } });
}

export async function patchApplication(req: Request, res: Response) {
  const id = getIdParam(req.params["applicationId"]);
  if (!id) {
    res.status(400).json({ status: "error", message: "Application ID is required" });
    return;
  }

  const input = updateApplicationSchema.parse(req.body);
  const application = await updateApplication(
    res.locals.userId as string,
    id,
    input
  );

  if (!application) {
    res.status(404).json({ status: "error", message: "Application not found" });
    return;
  }

  res.status(200).json({ status: "success", data: { application } });
}

export async function removeApplication(req: Request, res: Response) {
  const id = getIdParam(req.params["applicationId"]);
  if (!id) {
    res.status(400).json({ status: "error", message: "Application ID is required" });
    return;
  }

  const deleted = await deleteApplication(res.locals.userId as string, id);
  if (!deleted) {
    res.status(404).json({ status: "error", message: "Application not found" });
    return;
  }

  res.status(200).json({ status: "success", data: { deleted: true } });
}