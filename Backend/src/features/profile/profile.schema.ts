import { z } from "zod";

export const upsertProfileSchema = z.object({
  currentRole: z.string().trim().max(150).nullable().optional(),
  skills: z
    .array(z.string().trim().min(1, "Skill tidak boleh kosong").max(100))
    .max(50, "Maksimal 50 skill")
    .transform((list) => [
      ...new Map(list.map((skill) => [skill.toLowerCase(), skill])).values(),
    ]),
  yearsExperience: z.number().int().min(0).max(60),
  minSalary: z.number().nonnegative(),
});

export type UpsertProfileInput = z.infer<typeof upsertProfileSchema>;