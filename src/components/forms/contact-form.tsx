"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Loader2, Send, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { SITE_CONFIG } from "@/lib/constants";
import {
  appointmentSchema,
  CONSULTATION_CONCERNS,
  FIELD_HINTS,
  NAME_DIGIT_BLOCKED_MSG,
  filterNameDigits,
  getTodayIsoLocal,
  buildWhatsAppUrl,
} from "@/lib/schemas";
import { useLanguage } from "@/components/providers/language-provider";

type ContactFormValues = z.infer<typeof appointmentSchema>;

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [submitted, setSubmitted] = React.useState(false);
  const [serverError, setServerError] = React.useState<string | null>(null);
  const [nameDigitNotice, setNameDigitNotice] = React.useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    getValues,
    trigger,
    reset,
    formState: { errors, isSubmitting, isSubmitted },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(appointmentSchema),
    mode: "onChange",
    defaultValues: {
      name: "",
      phone: "",
      concern: CONSULTATION_CONCERNS[0],
      preferredDate: "",
      website: "",
    },
  });

  const nameValue = watch("name") ?? "";
  const phoneValue = watch("phone") ?? "";
  const showNameError =
    nameDigitNotice ||
    Boolean(errors.name && (isSubmitted || nameValue.trim() !== ""));
  const nameErrorText = nameDigitNotice
    ? NAME_DIGIT_BLOCKED_MSG
    : errors.name?.message;
  const showPhoneError = Boolean(
    errors.phone && (isSubmitted || phoneValue.trim() !== "")
  );

  const onSubmit = async (data: ContactFormValues) => {
    setServerError(null);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Unable to submit request");
      }
      setSubmitted(true);
      reset();
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call or WhatsApp the clinic directly."
      );
    }
  };

  const handleWhatsAppConnect = async () => {
    const valid = await trigger(["name", "phone", "concern", "preferredDate"]);
    if (!valid) return;
    const values = getValues();
    const url = buildWhatsAppUrl({
      name: values.name,
      phone: values.phone,
      purpose: values.concern,
      preferredDate: values.preferredDate || undefined,
      message: values.message?.trim() || undefined,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 text-center">
        <CheckCircle2
          className="mx-auto h-12 w-12 text-emerald-600"
          aria-hidden="true"
        />
        <h3 className="mt-4 text-xl font-bold text-[#111827]">
          Appointment Request Received
        </h3>
        <p className="mt-2 text-sm text-[#4B5563] max-w-md mx-auto">
          Thank you for reaching out. Our clinic team will contact you shortly
          to confirm your evening OPD slot. For urgent queries, please call{" "}
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="font-semibold text-[#0D7C82] underline"
          >
            {SITE_CONFIG.contact.phone}
          </a>
          .
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Button variant="secondary" onClick={() => setSubmitted(false)}>
            Submit Another Request
          </Button>
          <a
            href={SITE_CONFIG.contact.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="whatsapp">
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Message on WhatsApp
            </Button>
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-sm"
    >
      {/* Hidden anti-bot honeypot field */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-sm font-medium text-[#374151]"
          >
            Full Name <span className="text-red-600">*</span>
          </label>
          <Input
            id="contact-name"
            placeholder="Your full name"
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
            <p className="mt-1 text-xs text-red-600">{nameErrorText}</p>
          ) : (
            <p className="mt-1 text-[11px] text-[#6B7280]">
              {FIELD_HINTS.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-sm font-medium text-[#374151]"
          >
            Phone / WhatsApp Number <span className="text-red-600">*</span>
          </label>
          <Input
            id="contact-phone"
            type="tel"
            placeholder="+91 98XXXXXXXX"
            aria-invalid={showPhoneError}
            {...register("phone")}
          />
          {showPhoneError ? (
            <p className="mt-1 text-xs text-red-600">{errors.phone?.message}</p>
          ) : (
            <p className="mt-1 text-[11px] text-[#6B7280]">
              {FIELD_HINTS.phone}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-sm font-medium text-[#374151]"
          >
            Email Address (Optional)
          </label>
          <Input
            id="contact-email"
            type="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            {...register("email")}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-concern"
            className="mb-1.5 block text-sm font-medium text-[#374151]"
          >
            Area of Consultation <span className="text-red-600">*</span>
          </label>
          <select
            id="contact-concern"
            className="flex h-12 w-full rounded-lg border border-[#D1D5DB] bg-white px-3 text-sm text-[#111827] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D7C82]"
            {...register("concern")}
          >
            {CONSULTATION_CONCERNS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.concern && (
            <p className="mt-1 text-xs text-red-600">{errors.concern.message}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-date"
          className="mb-1.5 block text-sm font-medium text-[#374151]"
        >
          Preferred Date (Mon–Sat Evening OPD)
        </label>
        <Input
          id="contact-date"
          type="date"
          onFocus={(e) => {
            e.currentTarget.min = getTodayIsoLocal();
          }}
          aria-invalid={!!errors.preferredDate}
          {...register("preferredDate")}
        />
        {errors.preferredDate && (
          <p className="mt-1 text-xs text-red-600">
            {errors.preferredDate.message}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-sm font-medium text-[#374151]"
        >
          Brief Message or Symptoms <span className="text-red-600">*</span>
        </label>
        <Textarea
          id="contact-message"
          rows={compact ? 3 : 4}
          placeholder="Briefly share your reason for consultation or preferred evening time..."
          aria-invalid={!!errors.message}
          {...register("message")}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
        )}
      </div>

      {serverError && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-700">
          {serverError}
        </div>
      )}

      <div className="grid gap-3 sm:grid-cols-2">
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              {isHi ? "अनुरोध भेजा जा रहा है..." : "Sending Request..."}
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              {isHi ? "अपॉइंटमेंट अनुरोध भेजें" : "Request Appointment"}
            </>
          )}
        </Button>

        <Button
          type="button"
          variant="whatsapp"
          size="lg"
          className="w-full"
          onClick={handleWhatsAppConnect}
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          {isHi ? "व्हाट्सएप पर भेजें" : "Send via WhatsApp"}
        </Button>
      </div>

      <p className="text-center text-xs text-[#6B7280]">
        Please do not share sensitive diagnostic reports in this form; bring
        them during your clinic consultation.
      </p>
    </form>
  );
}
