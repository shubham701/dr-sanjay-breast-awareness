"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Globe2, Award } from "lucide-react";
import { PUBLICATIONS } from "@/data/publications";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/providers/language-provider";

export function ResearchHighlights() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const featured = PUBLICATIONS.slice(0, 4);

  return (
    <SectionContainer className="bg-[#F9FAFB] border-t border-[#E5E7EB]">
      <SectionHeader
        eyebrow={
          isHi ? "शोध एवं राष्ट्रीय कंसेंसस नेतृत्व" : "Research & Consensus Leadership"
        }
        accent="blue"
        title={
          isHi
            ? "सुलभ व उन्नत कैंसर सर्जरी के क्षेत्र में शोध योगदान"
            : "Advancing Surgical Oncology for Resource-Constrained Settings"
        }
        subtitle={
          isHi
            ? "पीयर-रिव्यू शोध पत्र, भारत का राष्ट्रीय MIBS कंसेंसस और अंतर्राष्ट्रीय सर्जिकल प्रशिक्षण पहल।"
            : "Peer-reviewed publications, India's national MIBS consensus statement, and international surgical education initiatives."
        }
      />

      {/* Highlight Banner: MIBS Consensus */}
      <div className="mt-10 rounded-3xl border border-blue-200 bg-gradient-to-r from-[#065A5F] to-[#1D4ED8] p-6 text-white shadow-md sm:p-8">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8 space-y-3">
            <Badge variant="gold" className="bg-[#F5E6C4] text-[#78530A]">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              International Journal of Surgery (Impact Factor 9.0)
            </Badge>
            <h3 className="text-2xl font-bold sm:text-3xl">
              India&apos;s Consensus Statement on Minimally Invasive Breast Surgery (MIBS)
            </h3>
            <p className="text-sm text-white/90 leading-relaxed sm:text-base">
              Dr. Yadav co-organized the foundational symposium and led the
              drafting and national coordination of{" "}
              <strong>41 specific recommendations</strong> formulated via a
              modified Delphi process by <strong>28 expert breast surgeons</strong>{" "}
              from India and abroad.
            </p>
          </div>
          <div className="lg:col-span-4 flex flex-col gap-3 rounded-2xl bg-white/10 p-5 backdrop-blur-xs">
            <div className="flex items-center gap-3">
              <Globe2 className="h-5 w-5 text-[#F5D5E0]" aria-hidden="true" />
              <span className="text-sm font-semibold">
                IAESCON 2026 • Jabalpur
              </span>
            </div>
            <p className="text-xs text-white/85 leading-relaxed">
              20 international faculty, 250 delegates across 12 countries, and
              formal MoUs with ESES (Europe) and JAES (Japan).
            </p>
            <Link href="/research" className="mt-1">
              <Button
                variant="outline"
                size="sm"
                className="w-full border-white/30 bg-white text-[#065A5F] hover:bg-[#E6F5F5]"
              >
                Explore Research Portfolio →
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Selected Publications Grid */}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {featured.map((pub) => (
          <div
            key={pub.id}
            className="rounded-2xl border border-[#E5E7EB] border-l-4 border-l-[#2563EB] bg-white p-5 shadow-2xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Badge variant="blue">{pub.topicTag}</Badge>
              {pub.year && (
                <span className="text-xs font-medium text-[#6B7280]">
                  {pub.year}
                </span>
              )}
            </div>
            <h4 className="mt-3 text-base font-bold text-[#111827] leading-snug">
              {pub.title}
            </h4>
            <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#4B5563]">
              <BookOpen className="h-3.5 w-3.5 text-[#2563EB]" aria-hidden="true" />
              <span>
                {pub.journal}
                {pub.volume ? ` • ${pub.volume}` : ""}
              </span>
            </p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <Link href="/research">
          <Button variant="secondary" className="gap-2">
            View All Documented Publications
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </Link>
      </div>
    </SectionContainer>
  );
}
