import { z } from "zod";

export function getTodayIsoLocal(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export const CONSULTATION_CONCERNS = [
  "Breast Cancer / Breast Lump Evaluation",
  "Oncoplastic / Breast Conservation Surgery",
  "Thyroid Nodule / Scarless Thyroid Surgery",
  "Parathyroid / Calcium / Bone Health",
  "Adrenal / Complex Endocrine Surgery",
  "Second Opinion / Follow-Up",
] as const;

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  "mailinator.com",
  "tempmail.com",
  "yopmail.com",
  "guerrillamail.com",
  "10minutemail.com",
  "trashmail.com",
  "sharklasers.com",
]);

const DUMMY_PHONES = new Set([
  "0123456789",
  "1234567890",
  "9876543210",
  "1122334455",
  "1212121212",
]);

export function isValidRealPhone(raw: string): boolean {
  const cleaned = raw.trim();
  const digits = cleaned.replace(/\D/g, "");

  if (digits.length < 10 || digits.length > 15) return false;

  // Reject all identical digits (e.g. 0000000000) or 7+ repeated digits in a row
  if (/^(\d)\1+$/.test(digits) || /(\d)\1{6,}/.test(digits)) return false;

  const last10 = digits.slice(-10);
  if (DUMMY_PHONES.has(last10)) return false;

  // 10-digit Indian mobile numbers must start with 6, 7, 8, or 9
  if (digits.length === 10) {
    return /^[6-9]\d{9}$/.test(digits);
  }

  // +91 / 91 prefixed 12-digit Indian mobile numbers
  if (digits.length === 12 && digits.startsWith("91")) {
    return /^91[6-9]\d{9}$/.test(digits);
  }

  // International E.164 format (+countrycode...) must not start with 0
  return /^\+[1-9]\d{7,14}$/.test(cleaned.replace(/[\s()-]/g, ""));
}

export function hasSuspiciousLinkOrHtml(text: string): boolean {
  return /(https?:\/\/|www\.|<script|<a\s|javascript:|data:text\/html)/i.test(
    text
  );
}

// === Centralized Reusable Field Validators (Single Source of Truth) ===

export const nameFieldSchema = z
  .string()
  .trim()
  .min(2, "Please enter your full name (at least 2 letters)")
  .max(80, "Name cannot exceed 80 characters")
  .regex(
    /^[a-zA-Z\s.'-]+$/,
    "Please enter a valid name. Numbers and special symbols are not allowed."
  )
  .refine((val) => /[a-zA-Z]{2,}/.test(val.replace(/\s+/g, "")), {
    message: "Please enter a valid full name",
  })
  .refine((val) => !/(.)\1{4,}/.test(val), {
    message: "Please enter a valid real name",
  });

export const NAME_DIGIT_BLOCKED_MSG =
  "Numbers are not allowed. Please enter a valid name using letters only.";

export function filterNameDigits(raw: string): {
  sanitized: string;
  hadDigits: boolean;
} {
  const hadDigits = /\d/.test(raw);
  return {
    sanitized: hadDigits ? raw.replace(/\d+/g, "") : raw,
    hadDigits,
  };
}

export const phoneFieldSchema = z
  .string()
  .trim()
  .refine(isValidRealPhone, {
    message: "Enter a valid mobile number (e.g. +91 98XXXXXXXX).",
  });

export const emailFieldSchema = z
  .string()
  .trim()
  .email("Please enter a valid email address")
  .refine(
    (val) => {
      if (!val) return true;
      const domain = val.split("@")[1]?.toLowerCase();
      return domain ? !DISPOSABLE_EMAIL_DOMAINS.has(domain) : false;
    },
    { message: "Disposable email addresses are not accepted" }
  )
  .optional()
  .or(z.literal(""));

export const preferredDateFieldSchema = z
  .string()
  .optional()
  .or(z.literal(""))
  .refine(
    (val) => {
      if (!val) return true;
      return val >= getTodayIsoLocal();
    },
    { message: "Past dates cannot be selected. Choose today or a future date." }
  )
  .refine(
    (val) => {
      if (!val) return true;
      const [y, m, d] = val.split("-").map(Number);
      const date = new Date(y, m - 1, d);
      return date.getDay() !== 0; // 0 = Sunday
    },
    { message: "Clinic Evening OPD is open Mon–Sat (closed on Sundays)." }
  );

export const messageFieldSchema = z
  .string()
  .trim()
  .min(10, "Please share at least 10 characters about your concern")
  .max(1000, "Message cannot exceed 1000 characters")
  .refine((val) => !hasSuspiciousLinkOrHtml(val), {
    message: "Links or HTML scripts are not allowed in the message.",
  })
  .refine((val) => !/(.)\1{7,}/.test(val), {
    message: "Please enter a clear, genuine message.",
  });

// === Composed Form Schemas ===

export const appointmentSchema = z.object({
  name: nameFieldSchema,
  phone: phoneFieldSchema,
  email: emailFieldSchema,
  concern: z.string().min(1, "Please select a consultation purpose"),
  preferredDate: preferredDateFieldSchema,
  message: messageFieldSchema,
  website: z.string().max(0).optional().or(z.literal("")),
});

export const whatsappQuickSchema = z.object({
  name: nameFieldSchema,
  phone: phoneFieldSchema,
  purpose: z.string().min(1, "Please select your purpose"),
});

export const FIELD_HINTS = {
  name: "Enter letters only, 2–80 characters (e.g., Priya Sharma)",
  phone: "10-digit Indian mobile (starts with 6–9) or +country code",
} as const;

export function buildWhatsAppUrl(params: {
  name: string;
  phone: string;
  purpose: string;
  preferredDate?: string;
  message?: string;
}): string {
  const lines = [
    "Hello Dr. Sanjay K. Yadav's Clinic,",
    `Name: ${params.name}`,
    `Contact: ${params.phone}`,
    `Purpose: ${params.purpose}`,
  ];
  if (params.preferredDate) {
    lines.push(`Preferred Date (Mon-Sat OPD): ${params.preferredDate}`);
  }
  if (params.message) {
    lines.push(`Details: ${params.message}`);
  }
  return `https://wa.me/918127095090?text=${encodeURIComponent(lines.join("\n"))}`;
}
