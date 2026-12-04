import type { Request, Response } from "express";
import { AppError } from "../../utils/app-error.js";
import {
  createJob,
  listJobs,
  updateJobInteraction,
} from "./job-matching.service.js";
import {
  createJobSchema,
  updateJobInteractionSchema,
} from "./job-matching.schema.js";

export async function getJobs(req: Request, res: Response) {
  const userId = res.locals.userId as string;
  const meetsMinSalaryOnly = req.query["meetsMinSalary"] === "true";

  const jobs = await listJobs(userId, { meetsMinSalaryOnly });

  res.status(200).json({
    status: "success",
    data: { jobs },
  });
}

export async function postJob(req: Request, res: Response) {
  const input = createJobSchema.parse(req.body);
  const job = await createJob(input);

  res.status(201).json({
    status: "success",
    data: { job },
  });
}

export async function putJobInteraction(req: Request, res: Response) {
  const input = updateJobInteractionSchema.parse(req.body);
  const userId = res.locals.userId as string;

  const rawJobId = req.params["jobId"];
  const jobId = Array.isArray(rawJobId) ? rawJobId[0] : rawJobId;

  if (!jobId) {
    throw new AppError(400, "A single job ID is required");
  }

  const interaction = await updateJobInteraction(userId, jobId, input);

  res.status(200).json({
    status: "success",
    data: { interaction },
  });
}