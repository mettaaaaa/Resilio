import { prisma } from "../../config/prisma.js";
import type { UpsertProfileInput } from "./profile.schema.js";

// Mengembalikan null kalau user belum pernah mengisi profil.
export async function getProfile(userId: string) {
  return prisma.userProfile.findUnique({ where: { userId } });
}

export async function upsertProfile(userId: string, input: UpsertProfileInput) {
  const data = {
    // String kosong atau tidak dikirim -> disimpan null (PUT = mengganti seluruh profil)
    currentRole: input.currentRole || null,
    skills: input.skills,
    yearsExperience: input.yearsExperience,
    minSalary: input.minSalary,
  };

  // upsert = update kalau profil sudah ada, buat baru kalau belum.
  // Bisa memakai where: { userId } karena kolom userId bersifat @unique.
  return prisma.userProfile.upsert({
    where: { userId },
    create: { userId, ...data },
    update: data,
  });
}