import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";
import { env } from "./env.js";

// Adapter = "jembatan" antara Prisma dan driver PostgreSQL (pg).
// URL database diambil dari env.ts yang sudah tervalidasi.
const adapter = new PrismaPg({ connectionString: env.DATABASE_URL });

// Satu instance ini di-import oleh semua service yang butuh akses database.
export const prisma = new PrismaClient({ adapter });