import "dotenv/config"; // memuat .env, karena CLI Prisma tidak lewat env.ts kita
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma", // lokasi schema
  migrations: {
    path: "prisma/migrations", // folder hasil migrasi
  },
  datasource: {
    url: env("DATABASE_URL"), // diambil dari .env
  },
});