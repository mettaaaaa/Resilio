import { prisma } from "../../config/prisma.js";
import { AppError } from "../../utils/app-error.js";
import { scoreJob } from "./job-matching.matcher.js"; 
import type {
  CreateJobInput,
  UpdateJobInteractionInput,
} from "./job-matching.schema.js";

export async function listJobs(
  userId: string,
  options: { meetsMinSalaryOnly: boolean },
) {
  const [jobs, profile] = await Promise.all([
    prisma.job.findMany({
      include: {
        skills: true,
        interactions: {
          where: { userId },
          select: { saved: true, applied: true },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.userProfile.findUnique({ where: { userId } }),
  ]);

  if (!profile) {
    return jobs.map((job) => ({ ...job, match: null }));
  }

  let results = jobs.map((job) => ({ ...job, match: scoreJob(job, profile) }));

  if (options.meetsMinSalaryOnly) {
    results = results.filter((job) => job.match.meetsMinSalary !== false);
  }

  return results.sort((a, b) => b.match.matchScore - a.match.matchScore);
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
  input: UpdateJobInteractionInput,
) {
  const job = await prisma.job.findUnique({
    where: { id: jobId },
    select: { id: true },
  });
  if (!job) {
    throw new AppError(404, "No jobs found");
  }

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