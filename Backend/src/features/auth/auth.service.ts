import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../../config/prisma.js";
import { env } from "../../config/env.js";
import { AppError } from "../../utils/app-error.js";
import type { LoginInput, RegisterInput } from "./auth.schema.js";

// Seberapa "berat" proses hash. Makin besar makin aman tapi makin lambat.
const SALT_ROUNDS = 10;

// Kolom user yang boleh dikirim ke client. passwordHash sengaja TIDAK ada.
const publicUserSelect = {
  id: true,
  email: true,
  name: true,
  createdAt: true,
} as const;

// Membuat token login. "sub" (subject) berisi ID user; middleware nanti
// membaca ID ini untuk tahu siapa yang sedang request.
function signToken(userId: string) {
  return jwt.sign({ sub: userId }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN_SECONDS,
  });
}

export async function registerUser(input: RegisterInput) {
  const existing = await prisma.user.findUnique({
    where: { email: input.email },
  });
  if (existing) {
    throw new AppError(409, "Email sudah terdaftar");
  }

  // Yang disimpan adalah hash, bukan password asli.
  const passwordHash = await bcrypt.hash(input.password, SALT_ROUNDS);

  const user = await prisma.user.create({
    data: { name: input.name, email: input.email, passwordHash },
    select: publicUserSelect,
  });

  return { user, token: signToken(user.id) };
}

export async function loginUser(input: LoginInput) {
  const user = await prisma.user.findUnique({
    where: { email: input.email },
  });

  // Email tidak ada dan password salah diberi pesan yang SAMA,
  // supaya orang tidak bisa menebak email mana yang terdaftar.
  const isPasswordValid = user
    ? await bcrypt.compare(input.password, user.passwordHash)
    : false;

  if (!user || !isPasswordValid) {
    throw new AppError(401, "Email atau password salah");
  }

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
    },
    token: signToken(user.id),
  };
}

export async function getUserById(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: publicUserSelect, // passwordHash tidak ikut
  });

  // Token masih valid tapi user-nya sudah tidak ada di database
  if (!user) {
    throw new AppError(404, "User tidak ditemukan");
  }

  return user;
}