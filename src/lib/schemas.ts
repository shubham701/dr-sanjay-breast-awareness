import { z } from "zod";
import type { Language } from "@/components/providers/language-provider";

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

export const CONSULTATION_CONCERN_LABELS: Record<
  (typeof CONSULTATION_CONCERNS)[number],
  { en: string; hi: string }
> = {
  "Breast Cancer / Breast Lump Evaluation": {
    en: "Breast Cancer / Breast Lump Evaluation",
    hi: "स्तन कैंसर / स्तन में गांठ की जांच",
  },
  "Oncoplastic / Breast Conservation Surgery": {
    en: "Oncoplastic / Breast Conservation Surgery",
    hi: "ऑन्कोप्लास्टिक / स्तन संरक्षण सर्जरी",
  },
  "Thyroid Nodule / Scarless Thyroid Surgery": {
    en: "Thyroid Nodule / Scarless Thyroid Surgery",
    hi: "थायरॉइड गांठ / बिना निशान थायरॉइड सर्जरी",
  },
  "Parathyroid / Calcium / Bone Health": {
    en: "Parathyroid / Calcium / Bone Health",
    hi: "पैराथायरॉइड / कैल्शियम / हड्डी स्वास्थ्य",
  },
  "Adrenal / Complex Endocrine Surgery": {
    en: "Adrenal / Complex Endocrine Surgery",
    hi: "एड्रिनल / जटिल एंडोक्राइन सर्जरी",
  },
  "Second Opinion / Follow-Up": {
    en: "Second Opinion / Follow-Up",
    hi: "दूसरी राय (सेकंड ओपिनियन) / फॉलो-अप",
  },
};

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
  "6789012345",
  "7890123456",
  "8901234567",
  "9012345678",
  "9876543210",
  "8765432109",
  "7654321098",
  "6543210987",
  "1122334455",
  "1212121212",
]);

export function isValidRealPhone(raw: string): boolean {
  const cleaned = raw.trim();
  if (!cleaned) return false;
  // Disallow any letters or unexpected symbols even if digits happen to look valid
  if (/[^0-9+\s()-]/.test(cleaned)) return false;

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

// === Input Sanitizers & Instant Blocked-Character Notices ===

export const NAME_DIGIT_BLOCKED_MESSAGES: Record<Language, string> = {
  en: "Numbers are not allowed. Please enter a valid name using letters only.",
  hi: "नाम में अंक अनुमत नहीं हैं। कृपया केवल अक्षरों में मान्य नाम दर्ज करें।",
};

export const NAME_DIGIT_BLOCKED_MSG = NAME_DIGIT_BLOCKED_MESSAGES.en;

export function filterNameDigits(raw: string): {
  sanitized: string;
  hadDigits: boolean;
} {
  const sanitized = raw.replace(/[\d\p{N}]+/gu, "");
  return {
    sanitized,
    hadDigits: sanitized !== raw,
  };
}

export const PHONE_CHAR_BLOCKED_MESSAGES: Record<Language, string> = {
  en: "Letters and invalid characters are not allowed. Enter a valid mobile number (e.g. +91 98XXXXXXXX).",
  hi: "फ़ोन नंबर में अक्षर या अमान्य चिह्न अनुमत नहीं हैं। कृपया मान्य मोबाइल नंबर दर्ज करें (उदा. +91 98XXXXXXXX)।",
};

export const PHONE_CHAR_BLOCKED_MSG = PHONE_CHAR_BLOCKED_MESSAGES.en;

export function filterPhoneInput(raw: string): {
  sanitized: string;
  hadInvalidChars: boolean;
} {
  let sanitized = raw.replace(/[^0-9+\s()-]/g, "");
  if (sanitized.includes("+")) {
    const leadingPlus = sanitized.startsWith("+") ? "+" : "";
    sanitized = leadingPlus + sanitized.replace(/\+/g, "");
  }
  return {
    sanitized,
    hadInvalidChars: sanitized !== raw,
  };
}

// === Centralized Localized Validation Messages ===

const VALIDATION_MESSAGES: Record<
  Language,
  {
    nameMin: string;
    nameMax: string;
    nameRegex: string;
    nameLetters: string;
    nameReal: string;
    phoneInvalid: string;
    emailInvalid: string;
    emailMax: string;
    emailDisposable: string;
    concernRequired: string;
    datePast: string;
    dateSunday: string;
    messageMin: string;
    messageMax: string;
    messageHtml: string;
    messageGenuine: string;
    purposeRequired: string;
  }
> = {
  en: {
    nameMin: "Please enter your full name (at least 2 letters)",
    nameMax: "Name cannot exceed 80 characters",
    nameRegex:
      "Please enter a valid name. Numbers and special symbols are not allowed.",
    nameLetters: "Please enter a valid full name",
    nameReal: "Please enter a valid real name",
    phoneInvalid: "Enter a valid mobile number (e.g. +91 98XXXXXXXX).",
    emailInvalid: "Please enter a valid email address",
    emailMax: "Email address cannot exceed 120 characters",
    emailDisposable: "Disposable email addresses are not accepted",
    concernRequired: "Please select a consultation purpose",
    datePast: "Past dates cannot be selected. Choose today or a future date.",
    dateSunday: "Clinic Evening OPD is open Mon–Sat (closed on Sundays).",
    messageMin: "Please share at least 10 characters about your concern",
    messageMax: "Message cannot exceed 1000 characters",
    messageHtml: "Links or HTML scripts are not allowed in the message.",
    messageGenuine: "Please enter a clear, genuine message.",
    purposeRequired: "Please select your purpose",
  },
  hi: {
    nameMin: "कृपया अपना पूरा नाम दर्ज करें (कम से कम 2 अक्षर)",
    nameMax: "नाम 80 अक्षरों से अधिक नहीं हो सकता",
    nameRegex: "कृपया मान्य नाम दर्ज करें। अंक और विशेष चिह्न अनुमत नहीं हैं।",
    nameLetters: "कृपया अपना मान्य पूरा नाम दर्ज करें",
    nameReal: "कृपया एक मान्य वास्तविक नाम दर्ज करें",
    phoneInvalid: "मान्य मोबाइल नंबर दर्ज करें (उदा. +91 98XXXXXXXX)।",
    emailInvalid: "कृपया एक मान्य ईमेल पता दर्ज करें",
    emailMax: "ईमेल पता 120 अक्षरों से अधिक नहीं हो सकता",
    emailDisposable: "अस्थायी (डिस्पोजेबल) ईमेल पते स्वीकार नहीं किए जाते",
    concernRequired: "कृपया परामर्श का विषय चुनें",
    datePast: "पिछली तारीख नहीं चुनी जा सकती। आज या आगे की तारीख चुनें।",
    dateSunday: "क्लिनिक की शाम की ओपीडी सोम–शनि खुली रहती है (रविवार बंद)।",
    messageMin: "कृपया अपनी समस्या के बारे में कम से कम 10 अक्षर लिखें",
    messageMax: "संदेश 1000 अक्षरों से अधिक नहीं हो सकता",
    messageHtml: "संदेश में लिंक या HTML स्क्रिप्ट की अनुमति नहीं है।",
    messageGenuine: "कृपया स्पष्ट और सही संदेश दर्ज करें।",
    purposeRequired: "कृपया अपना उद्देश्य चुनें",
  },
};

// === Centralized Reusable Field Schema Builders (Single Source of Truth) ===

export function createNameFieldSchema(lang: Language = "en") {
  const m = VALIDATION_MESSAGES[lang];
  return z
    .string()
    .trim()
    .min(2, m.nameMin)
    .max(80, m.nameMax)
    .regex(/^[\p{L}\s.'-]+$/u, m.nameRegex)
    .refine((val) => /[\p{L}]{2,}/u.test(val.replace(/\s+/g, "")), {
      message: m.nameLetters,
    })
    .refine((val) => !/(.)\1{4,}/.test(val), {
      message: m.nameReal,
    });
}

export function createPhoneFieldSchema(lang: Language = "en") {
  const m = VALIDATION_MESSAGES[lang];
  return z.string().trim().refine(isValidRealPhone, {
    message: m.phoneInvalid,
  });
}

export function createEmailFieldSchema(lang: Language = "en") {
  const m = VALIDATION_MESSAGES[lang];
  return z
    .string()
    .trim()
    .max(120, m.emailMax)
    .email(m.emailInvalid)
    .refine(
      (val) => {
        if (!val) return true;
        const domain = val.split("@")[1]?.toLowerCase();
        return domain ? !DISPOSABLE_EMAIL_DOMAINS.has(domain) : false;
      },
      { message: m.emailDisposable }
    )
    .optional()
    .or(z.literal(""));
}

export function createPreferredDateFieldSchema(lang: Language = "en") {
  const m = VALIDATION_MESSAGES[lang];
  return z
    .string()
    .optional()
    .or(z.literal(""))
    .refine(
      (val) => {
        if (!val) return true;
        return val >= getTodayIsoLocal();
      },
      { message: m.datePast }
    )
    .refine(
      (val) => {
        if (!val) return true;
        const [y, mo, d] = val.split("-").map(Number);
        const date = new Date(y, mo - 1, d);
        return date.getDay() !== 0; // 0 = Sunday
      },
      { message: m.dateSunday }
    );
}

export function createMessageFieldSchema(lang: Language = "en") {
  const m = VALIDATION_MESSAGES[lang];
  return z
    .string()
    .trim()
    .min(10, m.messageMin)
    .max(1000, m.messageMax)
    .refine((val) => !hasSuspiciousLinkOrHtml(val), {
      message: m.messageHtml,
    })
    .refine((val) => !/(.)\1{7,}/.test(val), {
      message: m.messageGenuine,
    });
}

export function createAppointmentSchema(lang: Language = "en") {
  const m = VALIDATION_MESSAGES[lang];
  return z.object({
    name: createNameFieldSchema(lang),
    phone: createPhoneFieldSchema(lang),
    email: createEmailFieldSchema(lang),
    concern: z.string().min(1, m.concernRequired),
    preferredDate: createPreferredDateFieldSchema(lang),
    message: createMessageFieldSchema(lang),
    website: z.string().max(0).optional().or(z.literal("")),
  });
}

export function createWhatsappQuickSchema(lang: Language = "en") {
  const m = VALIDATION_MESSAGES[lang];
  return z.object({
    name: createNameFieldSchema(lang),
    phone: createPhoneFieldSchema(lang),
    purpose: z.string().min(1, m.purposeRequired),
  });
}

// Default English schemas for API route & static inference
export const nameFieldSchema = createNameFieldSchema("en");
export const phoneFieldSchema = createPhoneFieldSchema("en");
export const emailFieldSchema = createEmailFieldSchema("en");
export const preferredDateFieldSchema = createPreferredDateFieldSchema("en");
export const messageFieldSchema = createMessageFieldSchema("en");
export const appointmentSchema = createAppointmentSchema("en");
export const whatsappQuickSchema = createWhatsappQuickSchema("en");

export const LOCALIZED_FIELD_HINTS: Record<
  Language,
  { name: string; phone: string }
> = {
  en: {
    name: "Enter letters only, 2–80 characters (e.g., Priya Sharma)",
    phone: "10-digit Indian mobile (starts with 6–9) or +country code",
  },
  hi: {
    name: "केवल अक्षर दर्ज करें, 2–80 वर्ण (उदा., प्रिया शर्मा)",
    phone: "10 अंकों का भारतीय मोबाइल नंबर (6–9 से शुरू) या +देश कोड",
  },
};

export const FIELD_HINTS = LOCALIZED_FIELD_HINTS.en;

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
