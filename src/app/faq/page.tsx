"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown, HelpCircle } from "lucide-react";
import { FAQ_ITEMS } from "@/data/testimonials";
import { SectionContainer } from "@/components/shared/section-container";
import { MedicalDisclaimer } from "@/components/shared/medical-disclaimer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const FAQ_CATEGORIES = [
  "All",
  "Breast Cancer & Surgery",
  "Thyroid & Endocrine",
  "Awareness & Screening",
  "Appointments & Clinic",
] as const;

export default function FAQPage() {
  const [category, setCategory] = React.useState<string>("All");
  const [openId, setOpenId] = React.useState<string | null>(FAQ_ITEMS[0].id);

  const filtered = FAQ_ITEMS.filter(
    (item) => category === "All" || item.category === category
  );

  return (
    <>
      <section className="bg-gradient-to-br from-[#E6F5F5] via-white to-[#FDF0F5] py-14 md:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Badge variant="teal">Patient FAQs</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="text-base text-[#4B5563] sm:text-lg leading-relaxed">
              Clear answers to common questions about breast lumps, oncoplastic
              surgery, scarless thyroidectomy, screening, and clinic visits.
            </p>
          </div>
        </div>
      </section>

      <SectionContainer className="bg-white">
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="flex flex-wrap gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  category === cat
                    ? "bg-[#0D7C82] text-white"
                    : "border border-[#D1D5DB] bg-[#F9FAFB] text-[#374151] hover:bg-[#E6F5F5]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filtered.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-heading text-base font-bold text-[#111827] hover:bg-[#E6F5F5]/40 transition-colors cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      <HelpCircle
                        className="h-5 w-5 shrink-0 text-[#0D7C82]"
                        aria-hidden="true"
                      />
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#6B7280] transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#0D7C82]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#E5E7EB] bg-white px-5 py-4 text-sm text-[#374151] leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-[#E6F5F5]/50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-[#111827]">
                Still have a specific question?
              </h2>
              <p className="text-sm text-[#4B5563]">
                Reach out to Dr. Yadav&apos;s clinic for an individualized
                consultation.
              </p>
            </div>
            <Link href="/contact" className="shrink-0">
              <Button>Book Appointment</Button>
            </Link>
          </div>

          <MedicalDisclaimer />
        </div>
      </SectionContainer>
    </>
  );
}
