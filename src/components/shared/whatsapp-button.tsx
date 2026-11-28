"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MessageCircle, X, Send, Info } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import {
  CONSULTATION_CONCERNS,
  CONSULTATION_CONCERN_LABELS,
  LOCALIZED_FIELD_HINTS,
  NAME_DIGIT_BLOCKED_MESSAGES,
  PHONE_CHAR_BLOCKED_MESSAGES,
  filterNameDigits,
  filterPhoneInput,
  whatsappQuickSchema,
  createWhatsappQuickSchema,
  buildWhatsAppUrl,
} from "@/lib/schemas";
import { useLanguage } from "@/components/providers/language-provider";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

type QuickFormValues = z.infer<typeof whatsappQuickSchema>;

function openSmartGmailCompose() {
  const to = SITE_CONFIG.contact.primaryEmail;
  const subject = encodeURIComponent(
    "Consultation Inquiry - Dr. Sanjay K. Yadav"
  );
  const body = encodeURIComponent(
    "Hello Dr. Sanjay K. Yadav's Clinic,\n\nI would like to inquire about a consultation.\n\nName:\nContact Number:\nPurpose:"
  );

  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);

  if (isIOS) {
    window.location.href = `googlegmail:///co?to=${to}&subject=${subject}&body=${body}`;
    setTimeout(() => {
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    }, 500);
    return;
  }

  if (isAndroid) {
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
    return;
  }

  const gmailWebUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    to
  )}&su=${subject}&body=${body}`;
  window.open(gmailWebUrl, "_blank", "noopener,noreferrer");
}

export function WhatsAppButton() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [waOpen, setWaOpen] = React.useState(false);
  const [nameDigitNotice, setNameDigitNotice] = React.useState(false);
  const [phoneCharNotice, setPhoneCharNotice] = React.useState(false);

  const resolver = React.useMemo(
    () => zodResolver(createWhatsappQuickSchema(lang)),
    [lang]
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    reset,
    formState: { errors, isSubmitted },
  } = useForm<QuickFormValues>({
    resolver,
    mode: "onChange",
    defaultValues: {
      name: "",
      phone: "",
      purpose: CONSULTATION_CONCERNS[0],
    },
  });

  const nameValue = watch("name") ?? "";
  const phoneValue = watch("phone") ?? "";

  React.useEffect(() => {
    if (!waOpen) return;
    if (isSubmitted) {
      void trigger();
      return;
    }
    if (nameValue.trim() !== "") void trigger("name");
    if (phoneValue.trim() !== "") void trigger("phone");
  }, [lang, waOpen, isSubmitted, nameValue, phoneValue, trigger]);

  const showNameError =
    nameDigitNotice ||
    Boolean(errors.name && (isSubmitted || nameValue.trim() !== ""));
  const nameErrorText = nameDigitNotice
    ? NAME_DIGIT_BLOCKED_MESSAGES[lang]
    : errors.name?.message;

  const showPhoneError =
    phoneCharNotice ||
    Boolean(errors.phone && (isSubmitted || phoneValue.trim() !== ""));
  const phoneErrorText = phoneCharNotice
    ? PHONE_CHAR_BLOCKED_MESSAGES[lang]
    : errors.phone?.message;

  const hints = LOCALIZED_FIELD_HINTS[lang];

  const onWhatsAppSubmit = (data: QuickFormValues) => {
    const url = buildWhatsAppUrl({
      name: data.name,
      phone: data.phone,
      purpose: data.purpose,
    });
    window.open(url, "_blank", "noopener,noreferrer");
    setWaOpen(false);
    setNameDigitNotice(false);
    setPhoneCharNotice(false);
    reset();
  };

  return (
    <>
      {/* Right-Side Floating Quick Connect Dock */}
      <aside
        aria-label="Quick Connect Options"
        className="fixed right-3 bottom-5 z-40 flex flex-col items-end gap-2.5 sm:right-5"
      >
        <button
          type="button"
          onClick={openSmartGmailCompose}
          aria-label="Email Dr. Sanjay K. Yadav via Gmail"
          className="group flex items-center gap-2.5 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#111827] shadow-md transition-all duration-200 hover:-translate-x-1 hover:border-[#EA4335] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7C82] cursor-pointer"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-red-50 text-[#EA4335]">
            <Mail className="h-4 w-4" aria-hidden="true" />
          </span>
          <span className="hidden sm:inline">Gmail</span>
        </button>

        <a
          href={SITE_CONFIG.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Connect with Dr. Sanjay K. Yadav on LinkedIn"
          className="group flex items-center gap-2.5 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#111827] shadow-md transition-all duration-200 hover:-translate-x-1 hover:border-[#0A66C2] hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7C82]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-[#0A66C2]">
            <LinkedInIcon className="h-4 w-4" />
          </span>
          <span className="hidden sm:inline">LinkedIn</span>
        </a>

        <button
          type="button"
          onClick={() => {
            setNameDigitNotice(false);
            setPhoneCharNotice(false);
            reset();
            setWaOpen(true);
          }}
          aria-label="Connect on WhatsApp with Name, Contact and Purpose"
          className="flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-xs font-semibold text-white shadow-lg transition-all duration-200 hover:-translate-x-1 hover:bg-[#1fb858] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7C82] cursor-pointer"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp</span>
        </button>
      </aside>

      {/* WhatsApp Pre-Connect Modal */}
      {waOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="wa-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#F3F4F6] pb-3">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]/15 text-[#1fb858]">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3
                  id="wa-modal-title"
                  className="font-heading text-base font-bold text-[#111827]"
                >
                  {isHi ? "व्हाट्सएप से जुड़ें" : "Connect via WhatsApp"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setWaOpen(false)}
                aria-label="Close WhatsApp dialog"
                className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form
              onSubmit={handleSubmit(onWhatsAppSubmit)}
              noValidate
              className="mt-4 space-y-3.5"
            >
              <div>
                <label
                  htmlFor="wa-name"
                  className="mb-1 block text-xs font-semibold text-[#374151]"
                >
                  {isHi ? "आपका नाम" : "Your Name"}{" "}
                  <span className="text-red-600">*</span>
                </label>
                <Input
                  id="wa-name"
                  placeholder={
                    isHi ? "अपना पूरा नाम दर्ज करें" : "Enter your full name"
                  }
                  aria-invalid={showNameError}
                  {...register("name", {
                    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                      const { sanitized, hadDigits } = filterNameDigits(
                        e.target.value
                      );
                      if (hadDigits) {
                        e.target.value = sanitized;
                        setValue("name", sanitized, { shouldValidate: true });
                        setNameDigitNotice(true);
                      } else {
                        setNameDigitNotice(false);
                      }
                    },
                  })}
                />
                {showNameError ? (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {nameErrorText}
                  </p>
                ) : (
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-[#6B7280]">
                    <Info className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{hints.name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="wa-phone"
                  className="mb-1 block text-xs font-semibold text-[#374151]"
                >
                  {isHi ? "संपर्क नंबर" : "Contact Number"}{" "}
                  <span className="text-red-600">*</span>
                </label>
                <Input
                  id="wa-phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="+91 98XXXXXXXX"
                  aria-invalid={showPhoneError}
                  {...register("phone", {
                    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                      const { sanitized, hadInvalidChars } = filterPhoneInput(
                        e.target.value
                      );
                      if (hadInvalidChars) {
                        e.target.value = sanitized;
                        setValue("phone", sanitized, { shouldValidate: true });
                        setPhoneCharNotice(true);
                      } else {
                        setPhoneCharNotice(false);
                      }
                    },
                  })}
                />
                {showPhoneError ? (
                  <p role="alert" className="mt-1 text-xs text-red-600">
                    {phoneErrorText}
                  </p>
                ) : (
                  <p className="mt-1 flex items-center gap-1 text-[11px] text-[#6B7280]">
                    <Info className="h-3 w-3 shrink-0" aria-hidden="true" />
                    <span>{hints.phone}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="wa-purpose"
                  className="mb-1 block text-xs font-semibold text-[#374151]"
                >
                  {isHi ? "परामर्श का उद्देश्य" : "Purpose of Consultation"}{" "}
                  <span className="text-red-600">*</span>
                </label>
                <select
                  id="wa-purpose"
                  className="flex h-11 w-full rounded-lg border border-[#D1D5DB] bg-white px-3 text-sm text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7C82]"
                  {...register("purpose")}
                >
                  {CONSULTATION_CONCERNS.map((c) => (
                    <option key={c} value={c}>
                      {CONSULTATION_CONCERN_LABELS[c][lang]}
                    </option>
                  ))}
                </select>
                {errors.purpose && (
                  <p className="mt-1 text-xs text-red-600">
                    {errors.purpose.message}
                  </p>
                )}
              </div>

              <Button type="submit" variant="whatsapp" className="w-full gap-2">
                <Send className="h-4 w-4" aria-hidden="true" />
                {isHi ? "व्हाट्सएप पर आगे बढ़ें" : "Continue to WhatsApp"}
              </Button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
