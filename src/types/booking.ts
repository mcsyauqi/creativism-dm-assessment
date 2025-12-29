export interface BookingFormData {
  // Personal Info
  name: string;
  email: string;
  whatsapp: string;

  // Company Info
  company: string;
  website?: string;
  instagram?: string;
  industry: string;
  employees: string;
  budget: string;

  // Challenges & Goals
  challenges: string[];
  challengeOther?: string;
  goals: string[];
  goalOther?: string;
}

export interface BookingSlot {
  date: Date;
  time: string;
  formattedDate: string;
  formattedTime: string;
}

export interface BookingSubmission extends BookingFormData {
  timestamp: string;
  selectedDate: string;
  selectedTime: string;
  source: string;
  qualified: boolean;
  sessionType: "Basic Session" | "Standard Session" | "Priority Session";
}

export type BookingStep = "landing" | "form" | "calendar" | "confirmation";

export const INDUSTRIES = [
  "E-commerce / Online Shop",
  "F&B (Food & Beverage)",
  "Fashion & Beauty",
  "Properti / Real Estate",
  "Jasa Profesional (Hukum, Konsultan, dll)",
  "Kesehatan / Healthcare",
  "Pendidikan / Edtech",
  "Travel & Hospitality",
  "Teknologi / SaaS",
  "Manufacturing / B2B",
  "Retail",
  "Lainnya",
];

export const EMPLOYEE_COUNTS = [
  { value: "1-5", label: "1-5 karyawan" },
  { value: "6-20", label: "6-20 karyawan" },
  { value: "21-50", label: "21-50 karyawan" },
  { value: "50+", label: "50+ karyawan" },
];

export const BUDGET_RANGES = [
  { value: "<5jt", label: "< 5 juta/bulan" },
  { value: "5-10jt", label: "5-10 juta/bulan" },
  { value: "10-25jt", label: "10-25 juta/bulan" },
  { value: ">25jt", label: "> 25 juta/bulan" },
];

export const CHALLENGES = [
  { value: "no-traffic", label: "Tidak ada traffic/leads" },
  { value: "low-engagement", label: "Engagement rendah" },
  { value: "dont-know-start", label: "Tidak tahu mulai dari mana" },
  { value: "tried-failed", label: "Sudah coba tapi tidak berhasil" },
  { value: "need-scale", label: "Butuh scale up" },
  { value: "other", label: "Lainnya" },
];

export const GOALS = [
  { value: "brand-awareness", label: "Meningkatkan brand awareness" },
  { value: "more-leads", label: "Mendapatkan lebih banyak leads" },
  { value: "increase-sales", label: "Meningkatkan penjualan" },
  { value: "online-presence", label: "Membangun presence online" },
  { value: "other", label: "Lainnya" },
];
