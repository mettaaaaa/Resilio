import { prisma } from "../../config/prisma.js";
import type {
  CreateJobInput,
  UpdateJobInteractionInput,
} from "./job-matching.schema.js";

export async function listJobs(userId: string) {
  return prisma.job.findMany({
    include: {
      skills: true,
      interactions: {
        where: { userId },
        select: { saved: true, applied: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });
}

export async function createJob(input: CreateJobInput) {
  const { skills, ...jobData } = input;

  return prisma.job.create({
    data: {
      ...jobData,
      skills: {
        create: skills.map((name) => ({ name })),
      },
    },
    include: { skills: true },
  });
}

export async function updateJobInteraction(
  userId: string,
  jobId: string,
  input: UpdateJobInteractionInput
) {
  return prisma.jobInteraction.upsert({
    where: {
      userId_jobId: { userId, jobId },
    },
    create: {
      userId,
      jobId,
      saved: input.saved ?? false,
      applied: input.applied ?? false,
    },
    update: input,
  });
}