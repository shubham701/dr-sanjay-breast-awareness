"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  ArrowRight,
  Award,
  ShieldCheck,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SITE_CONFIG } from "@/lib/constants";
import { useLanguage } from "@/components/providers/language-provider";

const HERO_BADGES = [
  { label: "MBBS, MS, MCh (SGPGIMS)", detail: "Lucknow" },
  { label: "FACS & FSSO", detail: "USA Fellowships" },
  { label: "FRCS Glasgow", detail: "Royal College UK" },
  { label: "STT Johns Hopkins", detail: "USA Training" },
];

export function Hero() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#E6F5F5] via-white to-[#FDF0F5] pt-10 pb-14 md:pt-16 md:pb-22">
      <div
        className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-60"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Value Proposition & Credentials */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 min-h-[480px] sm:min-h-[420px] lg:min-h-[440px] flex flex-col justify-start">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="teal">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {isHi
                  ? "सर्जिकल ऑन्कोलॉजी एवं एंडोक्राइन सर्जरी"
                  : "Surgical Oncology & Endocrine Surgery"}
              </Badge>
              <Badge variant="rose">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {isHi ? "जबलपुर, मध्य प्रदेश" : "Jabalpur, Madhya Pradesh"}
              </Badge>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl lg:text-[3.1rem] lg:leading-[1.12]">
              {isHi ? (
                <>
                  स्तन, थायराइड एवं{" "}
                  <span className="text-[#0D7C82]">एंडोक्राइन कैंसर</span> की
                  विशेषज्ञ देखभाल
                </>
              ) : (
                <>
                  Expert Breast, Thyroid &amp;{" "}
                  <span className="text-[#0D7C82]">Endocrine Cancer</span> Care
                </>
              )}
            </h1>

            <div className="space-y-1.5">
              <p className="text-lg font-semibold text-[#1F2937] sm:text-xl">
                {isHi ? "डॉ. संजय के. यादव" : SITE_CONFIG.name}{" "}
                <span className="font-normal text-[#4B5563]">
                  {isHi
                    ? "— स्तन, थायराइड एवं एंडोक्राइन कैंसर सर्जन"
                    : "— Breast, Thyroid & Endocrine Surgeon"}
                </span>
              </p>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                {isHi
                  ? "सर्जरी विभाग (स्तन एवं एंडोक्राइन सर्जरी), नेताजी सुभाष चंद्र बोस शासकीय चिकित्सा महाविद्यालय (NSCBMC), जबलपुर"
                  : SITE_CONFIG.academicPosition}
              </p>
            </div>

            <blockquote className="border-l-4 border-[#E8A0BF] pl-4 font-serif italic text-base text-[#374151] sm:text-lg">
              {isHi
                ? "“विश्व-स्तरीय सर्जिकल उपचार केवल विशेषाधिकार प्राप्त लोगों तक सीमित नहीं होना चाहिए।”"
                : "“World-class surgical care should never be a privilege of the privileged.”"}
            </blockquote>

            <div className="flex flex-wrap items-center gap-3 pt-1 sm:gap-4">
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  {isHi ? "अपॉइंटमेंट बुक करें" : "Book Appointment"}
                </Button>
              </Link>
              <Link href="/services">
                <Button variant="secondary" size="lg" className="gap-2">
                  {isHi ? "चिकित्सा सेवाएं देखें" : "Explore Services"}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link
                href="/awareness"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-[#9D4376] hover:text-[#0D7C82] transition-colors"
              >
                {isHi
                  ? "स्तन कैंसर जागरूकता गाइड →"
                  : "Breast Cancer Awareness Guide →"}
              </Link>
            </div>

            {/* Credential Strip */}
            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              {HERO_BADGES.map((badge) => (
                <div
                  key={badge.label}
                  className="rounded-xl border border-[#E5E7EB] bg-white/90 p-3 shadow-2xs transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#065A5F]">
                    <Award
                      className="h-3.5 w-3.5 shrink-0 text-[#D4A843]"
                      aria-hidden="true"
                    />
                    <span>{badge.label}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#6B7280]">
                    {badge.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Authentic LinkedIn Portrait of Dr. Sanjay K. Yadav */}
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="relative mx-auto max-w-md rounded-3xl border border-[#E5E7EB] bg-white p-3.5 shadow-xl sm:p-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#E6F5F5]">
                <Image
                  src="/images/clinic/dr-sanjay-hero.jpg"
                  alt="Dr. Sanjay K. Yadav — Breast, Thyroid & Endocrine Cancer Surgeon"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover object-top"
                />
              </div>
              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 px-1">
                <div>
                  <p className="font-heading text-base font-bold text-[#111827] sm:text-lg">
                    {isHi ? "डॉ. संजय के. यादव" : "Dr. Sanjay K. Yadav"}
                  </p>
                  <p className="text-xs text-[#4B5563]">
                    MBBS, MS, MCh (SGPGIMS) • FACS • FSSO • FRCS Glasgow
                  </p>
                </div>
                <span className="rounded-full bg-[#E6F5F5] px-3 py-1 text-[11px] font-semibold text-[#065A5F]">
                  {isHi
                    ? `स्थापना ${SITE_CONFIG.establishedYear} • जबलपुर`
                    : `Est. ${SITE_CONFIG.establishedYear} • Jabalpur`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
