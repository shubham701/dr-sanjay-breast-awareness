"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/language-provider";

const HI_SERVICE_SHORT: Record<string, string> = {
  "breast-cancer": "स्तन कैंसर देखभाल",
  thyroid: "थायराइड देखभाल",
  parathyroid: "पैराथायराइड व हड्डी",
  endocrine: "एंडोक्राइन सर्जरी",
};

export function Specializations() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [activeId, setActiveId] = React.useState(SERVICES[0].id);
  const activeService = SERVICES.find((s) => s.id === activeId) ?? SERVICES[0];

  return (
    <SectionContainer className="bg-[#F9FAFB]">
      <SectionHeader
        eyebrow={isHi ? "चिकित्सीय विशेषज्ञता" : "Clinical Specializations"}
        title={
          isHi
            ? "स्तन एवं एंडोक्राइन कैंसर की संपूर्ण सर्जिकल देखभाल"
            : "Comprehensive Breast & Endocrine Surgical Oncology"
        }
        subtitle={
          isHi
            ? "प्रत्येक विशेषज्ञता और उससे जुड़ी आधुनिक सर्जिकल प्रक्रियाओं की जानकारी नीचे देखें।"
            : "Explore each specialty interactively below, with visual clinical guides and detailed procedures."
        }
      />

      {/* Interactive Specialty Selector Tabs */}
      <div
        role="tablist"
        aria-label="Surgical Specializations"
        className="mt-8 flex flex-wrap justify-center gap-2.5"
      >
        {SERVICES.map((service) => {
          const isSelected = service.id === activeId;
          return (
            <button
              key={service.id}
              role="tab"
              aria-selected={isSelected}
              type="button"
              onClick={() => setActiveId(service.id)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition-all cursor-pointer",
                isSelected
                  ? "bg-[#0D7C82] text-white shadow-sm"
                  : "border border-[#D1D5DB] bg-white text-[#374151] hover:border-[#0D7C82] hover:text-[#0D7C82]"
              )}
            >
              {isHi
                ? HI_SERVICE_SHORT[service.id] ?? service.shortTitle
                : service.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Interactive Featured Specialty Panel */}
      <div className="mt-8 grid items-center gap-8 rounded-3xl border border-[#E5E7EB] bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-[#F3F4F6]">
            <Image
              src={activeService.image}
              alt={activeService.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0D7C82]">
            {activeService.tagline}
          </span>
          <h3 className="text-2xl font-bold text-[#111827] sm:text-3xl">
            {activeService.title}
          </h3>
          <p className="text-sm text-[#4B5563] leading-relaxed sm:text-base">
            {activeService.description}
          </p>

          <div className="grid gap-2.5 pt-2 sm:grid-cols-2">
            {activeService.procedures.map((proc) => (
              <Link
                key={proc.id}
                href={`${activeService.href}#${proc.id}`}
                className="flex items-start gap-2 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-3 text-xs font-semibold text-[#111827] hover:border-[#0D7C82] hover:bg-[#E6F5F5]/50 transition-colors"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7C82]"
                  aria-hidden="true"
                />
                <span>{proc.title}</span>
              </Link>
            ))}
          </div>

          <div className="pt-2">
            <Link href={activeService.href}>
              <Button className="gap-2">
                {isHi
                  ? `${HI_SERVICE_SHORT[activeService.id] ?? activeService.shortTitle} गाइड देखें`
                  : `View Full ${activeService.shortTitle} Guide`}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* All 4 Specialty Cards Grid */}
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((service) => (
          <Link
            key={service.id}
            href={service.href}
            className="group overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:border-[#0D7C82]/50 hover:shadow-md"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3F4F6]">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 280px"
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-4">
              <h4 className="text-base font-bold text-[#111827] group-hover:text-[#0D7C82] transition-colors">
                {isHi
                ? HI_SERVICE_SHORT[service.id] ?? service.shortTitle
                : service.shortTitle}
              </h4>
              <p className="mt-1 text-xs text-[#6B7280] line-clamp-2">
                {service.tagline}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0D7C82]">
                {service.procedures.length} Procedures →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </SectionContainer>
  );
}
