import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock, ShieldCheck } from "lucide-react";
import { AWARENESS_ARTICLES } from "@/data/awareness";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeader } from "@/components/shared/section-header";
import { AwarenessRibbon } from "@/components/shared/awareness-ribbon";
import { MedicalDisclaimer } from "@/components/shared/medical-disclaimer";
import {
  InteractiveSelfExam,
  InteractiveMythCards,
} from "@/components/awareness/interactive-awareness";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Breast Cancer Awareness Hub",
  description:
    "Patient-friendly breast cancer awareness resources: warning signs, self-examination guide, modern conservation treatment options, and myths vs. facts.",
};

export default function AwarenessHubPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-[#FDF0F5] via-white to-[#E6F5F5] py-14 md:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="flex items-center gap-3">
              <AwarenessRibbon className="h-10 w-8" />
              <Badge variant="rose">Patient Education &amp; Awareness</Badge>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
              Breast Cancer Awareness Hub
            </h1>
            <p className="text-base text-[#4B5563] sm:text-lg leading-relaxed">
              Clear, compassionate, evidence-based guidance to help you
              understand breast health, recognize early warning signs, and
              explore modern surgical options without fear.
            </p>
          </div>
        </div>
      </section>

      <SectionContainer className="bg-white space-y-12">
        <div className="grid items-center gap-8 rounded-3xl border border-[#E8A0BF]/40 bg-[#FDF0F5]/40 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5 relative aspect-[16/11] w-full overflow-hidden rounded-2xl bg-white">
            <Image
              src="/images/clinic/breast-care.jpg"
              alt="Breast cancer awareness and early detection guidance"
              fill
              sizes="(max-width: 1024px) 100vw, 440px"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-7 space-y-3">
            <Badge variant="rose">Why Early Awareness Matters</Badge>
            <h2 className="text-2xl font-bold text-[#111827]">
              Understanding Your Body &amp; Seeking Timely Care
            </h2>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              Early-stage breast cancer is highly treatable, and modern
              oncoplastic and breast-conserving techniques allow many patients
              to preserve their natural breast safely. Use the interactive
              guides below to learn what to watch for.
            </p>
          </div>
        </div>

        <InteractiveSelfExam />

        <div className="space-y-4">
          <SectionHeader
            eyebrow="Interactive Myth Buster"
            accent="rose"
            title="Common Myths vs. Medical Facts"
            subtitle="Click any card to reveal the evidence-based medical fact."
          />
          <InteractiveMythCards />
        </div>

        <div>
          <SectionHeader
            eyebrow="Educational Guides"
            accent="rose"
            title="Knowledge Empowers Early Detection"
            subtitle="Select a topic below to read detailed, patient-friendly information."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
          {AWARENESS_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/awareness/${article.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-[#E8A0BF]/40 bg-[#FDF0F5]/30 p-6 transition-all hover:-translate-y-1 hover:border-[#C76E9F] hover:bg-white hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="rose">{article.category}</Badge>
                  <span className="inline-flex items-center gap-1 text-xs text-[#6B7280]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="mt-4 text-xl font-bold text-[#111827] group-hover:text-[#9D4376] transition-colors">
                  {article.title}
                </h2>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  {article.summary}
                </p>
                <ul className="mt-4 space-y-1.5 text-xs text-[#374151]">
                  {article.keyTakeaways.slice(0, 2).map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <ShieldCheck
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C76E9F]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-[#9D4376]">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Read Complete Guide
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </div>
            </Link>
          ))}
        </div>
        </div>

        <div className="mt-12 rounded-3xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-bold text-[#111827]">
              Noticed a breast lump or persistent change?
            </h3>
            <p className="mt-1 text-sm text-[#4B5563]">
              Most lumps are benign, but early specialist evaluation gives you
              clarity and peace of mind.
            </p>
          </div>
          <Link href="/contact" className="shrink-0">
            <Button size="lg">Book Specialist Evaluation</Button>
          </Link>
        </div>

        <MedicalDisclaimer className="mt-8" />
      </SectionContainer>
    </>
  );
}
