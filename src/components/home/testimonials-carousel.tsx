"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight, Quote, Star, ExternalLink } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import type { PublicReview } from "@/app/api/reviews/route";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeader } from "@/components/shared/section-header";
import { VerificationNote } from "@/components/shared/verification-note";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/providers/language-provider";

const JUSTDIAL_URL =
  "https://www.justdial.com/Jabalpur/Dr-Sanjay-K-Yadav-BreastCancer-Thyroid-and-Endocrine-Cancer-Clinic-Infornt-Of-Suvidha-Hospital-Hathital/9999PX761-X761-210611112533-N3F5_BZDET";

export function TestimonialsCarousel() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [reviews, setReviews] = React.useState<PublicReview[]>(TESTIMONIALS);
  const [sourceMode, setSourceMode] = React.useState<
    "online-live" | "offline-shuffled"
  >("offline-shuffled");
  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    let active = true;
    fetch("/api/reviews", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.reviews?.length) return;
        setReviews(data.reviews);
        setSourceMode(data.source);
        setIndex(0);
      })
      .catch(() => {
        // Keep initial offline reviews if fetch fails
      });
    return () => {
      active = false;
    };
  }, []);

  const current = reviews[index] ?? reviews[0];

  const prev = () =>
    setIndex((i) => (i === 0 ? reviews.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === reviews.length - 1 ? 0 : i + 1));

  return (
    <SectionContainer className="bg-[#F3F4F6]">
      <SectionHeader
        eyebrow={isHi ? "रोगियों एवं सहकर्मियों के अनुभव" : "Patient & Peer Voices"}
        title={
          isHi
            ? "संवेदनशील देखभाल और अकादमिक मार्गदर्शन"
            : "Compassionate Care & Academic Mentorship"
        }
        subtitle={
          isHi
            ? "ऑनलाइन स्रोतों से लाइव सकारात्मक समीक्षाएं, तथा ऑफलाइन होने पर सत्यापित क्लिनिक रिकॉर्ड से रोटेशन द्वारा प्रदर्शित।"
            : "Positive patient reviews loaded live when online sources are available, with automatic shuffled rotation from verified clinic records."
        }
      />

      <div className="mx-auto mt-10 max-w-3xl">
        <div className="relative rounded-3xl border border-[#E5E7EB] bg-white p-8 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-[#D4A843]">
                {Array.from({ length: current.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    className="h-4 w-4 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <Badge variant={sourceMode === "online-live" ? "teal" : "neutral"}>
                {sourceMode === "online-live"
                  ? "Live Google Review"
                  : "Clinic Archive • Shuffled"}
              </Badge>
            </div>
            <Quote
              className="h-8 w-8 text-[#0D7C82]/20"
              aria-hidden="true"
            />
          </div>

          <blockquote className="mt-5 font-serif italic text-lg text-[#1F2937] leading-relaxed sm:text-xl">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E7EB] pt-5">
            <div>
              <p className="font-heading text-base font-bold text-[#111827]">
                {current.name}
              </p>
              <p className="text-xs text-[#6B7280]">{current.role}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D1D5DB] bg-white text-[#374151] hover:bg-[#E6F5F5] hover:text-[#0D7C82] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#D1D5DB] bg-white text-[#374151] hover:bg-[#E6F5F5] hover:text-[#0D7C82] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              {reviews.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`View testimonial ${idx + 1}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${idx === index ? "w-6 bg-[#0D7C82]" : "w-2 bg-[#D1D5DB]"
                    }`}
                />
              ))}
            </div>
            <a
              href={JUSTDIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D7C82] hover:underline"
            >
              View Clinic Profile on Justdial
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>

        {current.requiresConsentVerification !== false && (
          <div className="mt-5 flex justify-center">
            <VerificationNote
              label="Consent & Attribution Review"
              detail="These verbatim testimonials are replicated from the existing site/PDF briefing and require Dr. Yadav's confirmation of documented patient consent before final public launch."
            />
          </div>
        )}
      </div>
    </SectionContainer>
  );
}
