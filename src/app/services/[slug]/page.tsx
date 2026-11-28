import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import { SectionContainer } from "@/components/shared/section-container";
import { MedicalDisclaimer } from "@/components/shared/medical-disclaimer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <section className="bg-gradient-to-br from-[#E6F5F5] via-white to-[#FDF0F5] py-14 md:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#0D7C82] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            All Clinical Services
          </Link>
          <div className="max-w-3xl space-y-4">
            <Badge variant={service.accentColor === "rose" ? "rose" : "teal"}>
              {service.tagline}
            </Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
              {service.title}
            </h1>
            <p className="text-base text-[#4B5563] sm:text-lg leading-relaxed">
              {service.description}
            </p>
            <div className="pt-2">
              <Link href="/contact">
                <Button size="lg" className="gap-2">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  Book a Consultation
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SectionContainer className="bg-white">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F3F4F6] shadow-sm">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover"
              />
            </div>

            {service.procedures.map((proc) => (
              <article
                key={proc.id}
                id={proc.id}
                className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 sm:p-7"
              >
                <h2 className="text-xl font-bold text-[#111827]">
                  {proc.title}
                </h2>
                <p className="mt-2 text-sm font-medium text-[#065A5F]">
                  {proc.summary}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-[#374151]">
                  {proc.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#0D7C82]"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}

            <MedicalDisclaimer />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="sticky top-28 rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-[#111827]">
                Other Specialties
              </h3>
              <nav aria-label="Other Services" className="space-y-2">
                {SERVICES.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      item.slug === service.slug
                        ? "bg-[#E6F5F5] text-[#065A5F] font-semibold"
                        : "text-[#374151] hover:bg-[#F3F4F6]"
                    }`}
                  >
                    {item.title}
                  </Link>
                ))}
              </nav>

              <div className="border-t border-[#E5E7EB] pt-4">
                <p className="text-xs text-[#6B7280] mb-3">
                  Have questions about whether a procedure is right for you?
                </p>
                <Link href="/contact">
                  <Button className="w-full">Schedule Evaluation</Button>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </SectionContainer>
    </>
  );
}
