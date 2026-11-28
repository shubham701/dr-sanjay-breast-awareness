"use client";

import * as React from "react";
import { BookOpen, Globe2, Award, Search } from "lucide-react";
import { PUBLICATIONS, ACADEMIC_INITIATIVES } from "@/data/publications";
import { SITE_CONFIG } from "@/lib/constants";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { VerificationNote } from "@/components/shared/verification-note";

const CATEGORIES = [
  "All",
  "Breast Oncology",
  "Endocrine Surgery",
  "Surgical Education",
  "Telemedicine & LMIC",
  "General Surgery",
] as const;

export default function ResearchPage() {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");
  const [query, setQuery] = React.useState("");

  const filtered = PUBLICATIONS.filter((pub) => {
    const matchesCat =
      selectedCategory === "All" || pub.category === selectedCategory;
    const matchesQuery =
      !query.trim() ||
      pub.title.toLowerCase().includes(query.toLowerCase()) ||
      pub.journal.toLowerCase().includes(query.toLowerCase()) ||
      pub.topicTag.toLowerCase().includes(query.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <>
      <section className="bg-gradient-to-br from-[#E6F5F5] via-white to-blue-50 py-14 md:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Badge variant="blue">Research &amp; Academic Portfolio</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
              Publications, Consensus &amp; Global Surgery
            </h1>
            <p className="text-base text-[#4B5563] sm:text-lg leading-relaxed">
              Peer-reviewed research focused on adapting advanced breast and
              endocrine surgical techniques, telemedicine, and surgical residency
              training to resource-constrained settings.
            </p>
          </div>
        </div>
      </section>

      {/* Academic Initiatives */}
      <SectionContainer className="bg-white">
        <SectionHeader
          eyebrow="Academic Leadership"
          accent="blue"
          title="National Consensus & International Initiatives"
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {ACADEMIC_INITIATIVES.map((init) => (
            <div
              key={init.id}
              className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 space-y-3"
            >
              <Globe2 className="h-6 w-6 text-[#2563EB]" aria-hidden="true" />
              <h2 className="text-lg font-bold text-[#111827]">{init.title}</h2>
              <p className="text-xs font-semibold text-[#0D7C82]">
                {init.subtitle}
              </p>
              <ul className="space-y-2 pt-2 text-sm text-[#374151]">
                {init.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <blockquote className="mx-auto mt-10 max-w-3xl rounded-2xl border border-[#E5E7EB] bg-[#E6F5F5]/40 p-6 text-center font-serif italic text-lg text-[#1F2937]">
          &ldquo;{SITE_CONFIG.verifiedQuotes.iaescon}&rdquo;
          <footer className="mt-2 font-sans text-xs not-italic font-semibold text-[#065A5F]">
            — Dr. Sanjay K. Yadav, on hosting IAESCON 2026 in Jabalpur
          </footer>
        </blockquote>
      </SectionContainer>

      {/* Publications List */}
      <SectionContainer className="bg-[#F9FAFB] border-t border-[#E5E7EB]">
        <SectionHeader
          eyebrow="Documented Portfolio"
          accent="blue"
          title="Peer-Reviewed Publications"
          subtitle="Search and filter the publications documented in the Executive Briefing Report."
        />

        <div className="mx-auto mt-8 max-w-4xl space-y-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search
                className="absolute left-3.5 top-3.5 h-4 w-4 text-[#6B7280]"
                aria-hidden="true"
              />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search publications by title, journal, or topic..."
                className="pl-10"
                aria-label="Search publications"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#2563EB] text-white"
                    : "border border-[#D1D5DB] bg-white text-[#374151] hover:bg-[#F3F4F6]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filtered.map((pub) => (
              <article
                key={pub.id}
                className="rounded-2xl border border-[#E5E7EB] border-l-4 border-l-[#2563EB] bg-white p-6 shadow-2xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="blue">{pub.category}</Badge>
                    <Badge variant="neutral">{pub.topicTag}</Badge>
                  </div>
                  {pub.year && (
                    <span className="text-xs font-semibold text-[#6B7280]">
                      {pub.year}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#111827]">
                  {pub.title}
                </h3>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-medium text-[#4B5563]">
                  <BookOpen
                    className="h-4 w-4 shrink-0 text-[#2563EB]"
                    aria-hidden="true"
                  />
                  <span>
                    {pub.journal}
                    {pub.volume ? ` • ${pub.volume}` : ""}
                  </span>
                </p>
                {pub.highlight && (
                  <p className="mt-3 rounded-xl bg-blue-50/70 p-3 text-xs text-blue-900 leading-relaxed flex items-start gap-2">
                    <Award
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]"
                      aria-hidden="true"
                    />
                    <span>{pub.highlight}</span>
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="flex justify-center pt-2">
            <VerificationNote
              label="Full CV Pending"
              detail="External directories cite 150+ total peer-reviewed publications. Currently displaying the 11 studies/consensus items explicitly documented in the briefing PDF until Dr. Yadav provides his complete bibliography."
            />
          </div>
        </div>
      </SectionContainer>
    </>
  );
}
