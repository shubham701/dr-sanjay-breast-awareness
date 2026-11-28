import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, CheckCircle2, Clock } from "lucide-react";
import { AWARENESS_ARTICLES } from "@/data/awareness";
import { SectionContainer } from "@/components/shared/section-container";
import { MedicalDisclaimer } from "@/components/shared/medical-disclaimer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return AWARENESS_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = AWARENESS_ARTICLES.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.summary,
  };
}

export default async function AwarenessArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = AWARENESS_ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  return (
    <>
      <section className="bg-gradient-to-br from-[#FDF0F5] via-white to-[#F9FAFB] py-14 md:py-18 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Link
            href="/awareness"
            className="mb-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#9D4376] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Awareness Hub
          </Link>
          <div className="max-w-3xl space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="rose">{article.category}</Badge>
              <span className="inline-flex items-center gap-1 text-xs text-[#6B7280]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readTime}
              </span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              {article.title}
            </h1>
            <p className="text-base text-[#4B5563] sm:text-lg leading-relaxed">
              {article.summary}
            </p>
          </div>
        </div>
      </section>

      <SectionContainer className="bg-white">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-2xl border border-[#E8A0BF]/50 bg-[#FDF0F5]/50 p-6">
              <h2 className="text-base font-bold text-[#9D4376] uppercase tracking-wider">
                Key Takeaways
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-[#1F2937]">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C76E9F]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {article.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-2xl font-bold text-[#111827]">
                  {section.heading}
                </h2>
                {section.content.map((p) => (
                  <p key={p} className="text-base text-[#374151] leading-relaxed">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2 pl-1 pt-1 text-sm text-[#374151]">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C76E9F]"
                          aria-hidden="true"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <MedicalDisclaimer />
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="sticky top-28 rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 space-y-4">
              <h3 className="text-lg font-bold text-[#111827]">
                More Awareness Guides
              </h3>
              <nav aria-label="Awareness Articles" className="space-y-2">
                {AWARENESS_ARTICLES.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/awareness/${item.slug}`}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      item.slug === article.slug
                        ? "bg-[#FDF0F5] text-[#9D4376] font-semibold"
                        : "bg-white text-[#374151] hover:bg-[#F3F4F6]"
                    }`}
                  >
                    {item.title}
                  </Link>
                ))}
              </nav>
              <div className="border-t border-[#E5E7EB] pt-4">
                <Link href="/contact">
                  <Button className="w-full gap-2">
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    Consult Dr. Yadav
                  </Button>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </SectionContainer>
    </>
  );
}
