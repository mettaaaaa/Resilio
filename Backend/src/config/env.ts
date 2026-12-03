import { z } from "zod";

// Memuat isi file .env ke process.env (fitur bawaan Node, tanpa paket dotenv).
// try/catch supaya tidak crash kalau .env tidak ada (mis. di Docker/production,
// di mana variabel diberikan langsung oleh sistem).
try {
  process.loadEnvFile();
} catch {
  // .env tidak ditemukan -> pakai environment variable dari sistem
}

// Aturan validasi: semua nilai dari .env awalnya string,
// jadi PORT diubah (coerce) menjadi angka.
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.coerce.number().int().positive().default(3000),
  CORS_ORIGIN: z.string().default("http://localhost:5173"),
  DATABASE_URL: z.string().startsWith("postgresql://"),
});

const parsed = envSchema.safeParse(process.env);

// Kalau ada nilai yang tidak valid, hentikan server dengan pesan yang jelas
if (!parsed.success) {
  console.error("Environment variable tidak valid:", parsed.error.issues);
  process.exit(1);
}

// Objek inilah yang di-import oleh file lain
export const env = parsed.data;