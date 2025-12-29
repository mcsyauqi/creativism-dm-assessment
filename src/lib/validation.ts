import { z } from "zod";

export const bookingFormSchema = z.object({
  // Personal Info
  name: z
    .string()
    .min(2, "Nama minimal 2 karakter")
    .max(100, "Nama maksimal 100 karakter"),
  email: z.string().email("Email tidak valid"),
  whatsapp: z
    .string()
    .min(10, "Nomor WhatsApp minimal 10 digit")
    .max(15, "Nomor WhatsApp maksimal 15 digit")
    .regex(/^[0-9+\-\s]+$/, "Format nomor WhatsApp tidak valid"),

  // Company Info
  company: z
    .string()
    .min(2, "Nama perusahaan minimal 2 karakter")
    .max(100, "Nama perusahaan maksimal 100 karakter"),
  website: z
    .string()
    .url("URL website tidak valid")
    .optional()
    .or(z.literal("")),
  instagram: z.string().optional(),
  industry: z.string().min(1, "Pilih industri Anda"),
  employees: z.string().min(1, "Pilih jumlah karyawan"),
  budget: z.string().min(1, "Pilih range budget"),

  // Challenges & Goals
  challenges: z
    .array(z.string())
    .min(1, "Pilih minimal satu tantangan"),
  challengeOther: z.string().optional(),
  goals: z.array(z.string()).min(1, "Pilih minimal satu goals"),
  goalOther: z.string().optional(),
});

export type BookingFormSchema = z.infer<typeof bookingFormSchema>;

export function getSessionType(
  budget: string
): "Basic Session" | "Standard Session" | "Priority Session" {
  if (budget === "<5jt") {
    return "Basic Session";
  } else if (budget === "5-10jt" || budget === "10-25jt") {
    return "Standard Session";
  } else {
    return "Priority Session";
  }
}

export function isQualified(budget: string): boolean {
  return budget !== "<5jt";
}
