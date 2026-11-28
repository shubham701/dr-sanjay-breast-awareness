import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionContainer } from "@/components/shared/section-container";
import { MedicalDisclaimer } from "@/components/shared/medical-disclaimer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Specialized Treatments & Surgical Services",
  description:
    "Comprehensive Breast Cancer Surgery, Oncoplastic Reconstruction, Scarless Endoscopic Thyroid Surgery, Parathyroid & Adrenal Surgical Oncology in Jabalpur.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-gradient-to-br from-[#E6F5F5] via-white to-[#F9FAFB] py-14 md:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Badge variant="teal">Clinical Services</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
              Specialized Treatments &amp; Surgical Services
            </h1>
            <p className="text-base text-[#4B5563] sm:text-lg leading-relaxed">
              Evidence-based surgical oncology and endocrine care tailored to
              preserve aesthetics, minimize invasiveness, and keep advanced
              treatment accessible.
            </p>
          </div>
        </div>
      </section>

      <SectionContainer className="bg-white">
        <div className="space-y-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="rounded-3xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-8"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-6 md:flex-row md:items-center">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0D7C82]">
                    {service.tagline}
                  </span>
                  <h2 className="mt-1 text-2xl font-bold text-[#111827]">
                    {service.title}
                  </h2>
                  <p className="mt-2 max-w-2xl text-sm text-[#4B5563]">
                    {service.description}
                  </p>
                </div>
                <Link href={service.href} className="shrink-0">
                  <Button className="gap-2">
                    View Detailed Guide
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {service.procedures.map((proc) => (
                  <div
                    key={proc.id}
                    className="rounded-2xl border border-[#E5E7EB] bg-white p-5"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7C82]"
                        aria-hidden="true"
                      />
                      <h3 className="text-sm font-bold text-[#111827]">
                        {proc.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-xs text-[#4B5563] leading-relaxed">
                      {proc.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <MedicalDisclaimer className="mt-10" />
      </SectionContainer>
    </>
  );
}
