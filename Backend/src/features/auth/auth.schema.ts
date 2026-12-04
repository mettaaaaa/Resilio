import { z } from "zod";

// Email: dirapikan dulu (spasi dibuang, jadi huruf kecil), baru dicek formatnya.
// Tujuannya supaya "Budi@Mail.com " dan "budi@mail.com" dianggap email yang sama.
const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email("Format email tidak valid"));

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter").max(100, "Nama maksimal 100 karakter"),
  email: emailSchema,
  // Maksimal 72 karena bcrypt hanya memakai 72 byte pertama dari password.
  password: z
    .string()
    .min(8, "Password minimal 8 karakter")
    .max(72, "Password maksimal 72 karakter"),
});

export const loginSchema = z.object({
  email: emailSchema,
  // Saat login cukup cek tidak kosong; aturan panjang hanya berlaku saat membuat akun.
  password: z.string().min(1, "Password wajib diisi"),
});

// Tipe TypeScript otomatis dari schema, dipakai di service nanti.
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;