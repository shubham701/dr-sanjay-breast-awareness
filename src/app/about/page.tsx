import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  Calendar,
  CheckCircle2,
  GraduationCap,
  Users,
} from "lucide-react";
import {
  CREDENTIALS,
  PROFESSIONAL_AFFILIATIONS,
  TIMELINE_MILESTONES,
} from "@/data/credentials";
import { SITE_CONFIG } from "@/lib/constants";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VerificationNote } from "@/components/shared/verification-note";

export const metadata: Metadata = {
  title: "About Dr. Sanjay K. Yadav",
  description:
    "Profile, surgical credentials (MBBS, MS, MCh SGPGIMS, FACS, FSSO, FRCS Glasgow, STT Johns Hopkins), academic leadership, and clinical mission of Dr. Sanjay K. Yadav in Jabalpur.",
};

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-[#E6F5F5] via-white to-[#FDF0F5] py-14 md:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Badge variant="teal">Doctor Profile &amp; Credentials</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
              {SITE_CONFIG.name}
            </h1>
            <p className="text-lg font-medium text-[#065A5F]">
              MBBS, MS, MCh (SGPGIMS, Lucknow) • FACS • FSSO • FRCS Glasgow •
              STT (Johns Hopkins, USA)
            </p>
            <p className="text-base text-[#4B5563] leading-relaxed">
              {SITE_CONFIG.academicPosition}. Founder of the{" "}
              <strong>{SITE_CONFIG.clinicName}</strong> (est.{" "}
              {SITE_CONFIG.establishedYear}) in Hathital, Jabalpur.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/contact">
                <Button className="gap-2">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book Consultation
                </Button>
              </Link>
              <Link href="/research">
                <Button variant="secondary">View Research &amp; Consensus</Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Clinical Philosophy */}
      <SectionContainer className="bg-white">
        <div className="grid gap-10 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <SectionHeader
              align="left"
              eyebrow="Clinical Mission"
              title="Making Excellence Accessible"
            />
            <blockquote className="rounded-2xl border border-[#E8A0BF]/40 bg-[#FDF0F5]/50 p-6 font-serif italic text-lg text-[#1F2937] leading-relaxed">
              &ldquo;{SITE_CONFIG.verifiedQuotes.mission}&rdquo;
            </blockquote>
            <p className="text-sm text-[#4B5563]">
              — Dr. Sanjay K. Yadav, reflecting on his FRCS Glasgow recognition
              and clinical mission at NSCBMC Jabalpur.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-[#065A5F]">
              <Building2 className="h-5 w-5" aria-hidden="true" />
              <h3 className="text-lg font-bold">Practice Overview</h3>
            </div>
            <ul className="space-y-3 text-sm text-[#374151]">
              <li>
                <strong>Clinic:</strong> {SITE_CONFIG.clinicName} (Est. 2018)
              </li>
              <li>
                <strong>Location:</strong> {SITE_CONFIG.location.fullAddress}
              </li>
              <li>
                <strong>Academic Role:</strong> Department of Surgery, NSCB
                Government Medical College, Jabalpur
              </li>
              <li>
                <strong>Clinical Focus:</strong> Oncoplastic breast surgery,
                scarless endoscopic thyroid surgery, microwave ablation, SLNB,
                and retroperitoneoscopic adrenal surgery.
              </li>
            </ul>
            <VerificationNote
              label="Timeline Note"
              detail="External sources cite '6 years focused Clinical Oncology experience' and '10+ years cumulative experience' as well as MBBS from KMC Mangalore and Dr. B.C. Roy Young Talent Award — pending final confirmation from Dr. Yadav's CV."
            />
          </div>
        </div>
      </SectionContainer>

      {/* Credentials Grid */}
      <SectionContainer className="bg-[#F9FAFB] border-y border-[#E5E7EB]">
        <SectionHeader
          eyebrow="Qualifications & Fellowships"
          title="Verified Academic Credentials"
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CREDENTIALS.map((cred) => (
            <div
              key={cred.id}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-2xs"
            >
              <div className="flex items-center justify-between">
                <Badge variant="teal">{cred.abbr}</Badge>
                <GraduationCap
                  className="h-5 w-5 text-[#0D7C82]"
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-4 text-base font-bold text-[#111827]">
                {cred.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#4B5563]">{cred.institution}</p>
            </div>
          ))}
        </div>
      </SectionContainer>

      {/* Journey Timeline */}
      <SectionContainer className="bg-white">
        <SectionHeader
          eyebrow="Career & Milestones"
          title="Professional Journey"
        />
        <div className="mx-auto mt-10 max-w-3xl space-y-6">
          {TIMELINE_MILESTONES.map((item) => (
            <div
              key={item.title}
              className="relative rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 pl-8"
            >
              <span
                className="absolute left-3 top-7 h-3 w-3 rounded-full bg-[#0D7C82]"
                aria-hidden="true"
              />
              <span className="text-xs font-bold uppercase tracking-wider text-[#0D7C82]">
                {item.period}
              </span>
              <h3 className="mt-1 text-lg font-bold text-[#111827]">
                {item.title}
              </h3>
              <p className="text-sm font-medium text-[#4B5563]">
                {item.subtitle}
              </p>
              <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </SectionContainer>

      {/* Affiliations */}
      <SectionContainer className="bg-[#F3F4F6] border-t border-[#E5E7EB]">
        <SectionHeader
          eyebrow="Professional Memberships"
          title="National & International Organizations"
        />
        <div className="mx-auto mt-8 grid max-w-4xl gap-4 sm:grid-cols-2">
          {PROFESSIONAL_AFFILIATIONS.map((aff) => (
            <div
              key={aff.name}
              className="flex items-start gap-3 rounded-xl border border-[#E5E7EB] bg-white p-4"
            >
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7C82]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-bold text-[#111827]">{aff.name}</p>
                <p className="text-xs text-[#6B7280]">{aff.detail}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs text-[#4B5563] border border-[#E5E7EB]">
            <Users className="h-4 w-4 text-[#0D7C82]" aria-hidden="true" />
            <span>
              IAESCON 2026 Strategic MoUs: European Society of Endocrine Surgeons
              (ESES) &amp; Japanese Association of Endocrine Surgeons (JAES)
            </span>
          </div>
        </div>
      </SectionContainer>
    </>
  );
}
