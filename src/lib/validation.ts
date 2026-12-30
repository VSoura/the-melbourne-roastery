import { z } from "zod";

export const RESERVATION_TIME_SLOTS = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
] as const;

/** Current date in Kolkata (IST, UTC+5:30) formatted as YYYY-MM-DD */
export function getKolkataTodayISO(): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(new Date());
}

/** Current time in Kolkata (IST, UTC+5:30) formatted as HH:MM */
export function getKolkataNowTime(): string {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return formatter.format(new Date());
}

export function formatTime12Hour(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(":");
  const h = Number(hStr);
  if (Number.isNaN(h)) return hhmm;
  const suffix = h >= 12 ? "PM" : "AM";
  const displayH = h % 12 === 0 ? 12 : h % 12;
  return `${displayH}:${mStr} ${suffix}`;
}

export const reservationInputSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please enter your full name (at least 2 characters).")
      .max(80, "Name must be 80 characters or fewer."),
    phone: z
      .string()
      .trim()
      .regex(
        /^[+]?[\d\s\-()]{10,16}$/,
        "Please enter a valid 10–15 digit phone number (e.g. +91 97487 70363)."
      ),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .max(120, "Email must be 120 characters or fewer."),
    date: z
      .string()
      .trim()
      .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid reservation date."),
    time: z
      .string()
      .trim()
      .refine((v) => (RESERVATION_TIME_SLOTS as readonly string[]).includes(v), {
        message: "Please choose a seating time between 9:00 AM and 10:00 PM.",
      }),
    guests: z.coerce
      .number()
      .int("Guest count must be a whole number.")
      .min(1, "Please book for at least 1 guest.")
      .max(12, "For parties larger than 12, please call or WhatsApp the café directly."),
    specialRequests: z
      .string()
      .trim()
      .max(400, "Special requests must be 400 characters or fewer.")
      .optional()
      .default(""),
  })
  .superRefine((data, ctx) => {
    const today = getKolkataTodayISO();
    if (data.date < today) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["date"],
        message: "Reservations cannot be made for a past date.",
      });
    } else if (data.date === today) {
      const nowTime = getKolkataNowTime();
      if (data.time <= nowTime) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["time"],
          message: "Please choose a future seating time for today (IST).",
        });
      }
    }
  });

export type ReservationInput = z.infer<typeof reservationInputSchema>;

export const reservationStatusSchema = z.enum(["pending", "confirmed", "cancelled"]);
export type ReservationStatus = z.infer<typeof reservationStatusSchema>;

export const contactInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email must be 120 characters or fewer."),
  phone: z
    .string()
    .trim()
    .max(20, "Phone number is too long.")
    .optional()
    .default(""),
  subject: z
    .string()
    .trim()
    .min(2, "Please select or enter a subject.")
    .max(100, "Subject must be 100 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters in your message.")
    .max(1000, "Message must be 1000 characters or fewer."),
});

export type ContactInput = z.infer<typeof contactInputSchema>;
