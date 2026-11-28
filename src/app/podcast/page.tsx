import type { Metadata } from "next";
import Link from "next/link";
import { Mic, Radio, CheckCircle2, ArrowRight } from "lucide-react";
import { PODCAST_EPISODES } from "@/data/testimonials";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeader } from "@/components/shared/section-header";
import { YouTubeEmbed } from "@/components/shared/youtube-embed";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VerificationNote } from "@/components/shared/verification-note";

export const metadata: Metadata = {
  title: "P.I.N.K. Podcast — Insights, News & Knowledge",
  description:
    "Watch Dr. Sanjay K. Yadav's P.I.N.K. Podcast on breast cancer awareness, myth-busting, and patient education.",
};

export default function PodcastPage() {
  const featured = PODCAST_EPISODES[0];
  const otherTopics = PODCAST_EPISODES.slice(1);

  return (
    <>
      <section className="bg-gradient-to-br from-[#FDF0F5] via-white to-[#E6F5F5] py-14 md:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Badge variant="rose">P.I.N.K. Podcast</Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
              Podcast on Insights, News &amp; Knowledge
            </h1>
            <p className="text-base text-[#4B5563] sm:text-lg leading-relaxed">
              Hosted by Dr. Sanjay K. Yadav to empower patients and families
              with clear medical facts, breast cancer awareness, and myth-busting
              conversations.
            </p>
          </div>
        </div>
      </section>

      <SectionContainer className="bg-white">
        {/* Featured Video Episode */}
        {featured.youtubeId && (
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Badge variant="rose">Featured Video Episode</Badge>
                <span className="text-xs font-semibold text-[#6B7280]">
                  {featured.topic}
                </span>
              </div>
            </div>

            <YouTubeEmbed
              videoId={featured.youtubeId}
              title={featured.title}
              watchUrl={featured.youtubeUrl}
            />

            <div className="rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 space-y-3">
              <h2 className="text-2xl font-bold text-[#111827]">
                {featured.title}
              </h2>
              <p className="text-sm text-[#4B5563] leading-relaxed">
                {featured.description}
              </p>
              <ul className="grid gap-2 pt-2 sm:grid-cols-3 text-xs text-[#374151]">
                {featured.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#C76E9F]"
                      aria-hidden="true"
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Additional Discussion Themes */}
        <div className="mt-14">
          <SectionHeader
            eyebrow="More Awareness Topics"
            accent="rose"
            title="Upcoming & Companion Discussions"
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {otherTopics.map((ep) => (
              <article
                key={ep.id}
                className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#FDF0F5]/30 p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Badge variant="rose">Topic {ep.episodeNumber}</Badge>
                    <Radio className="h-4 w-4 text-[#C76E9F]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#111827]">
                    {ep.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                    {ep.description}
                  </p>
                  <ul className="mt-4 space-y-2 text-xs text-[#374151]">
                    {ep.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C76E9F]"
                          aria-hidden="true"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 border-t border-[#E8A0BF]/30 pt-4 text-xs font-semibold text-[#9D4376]">
                  Category: {ep.topic}
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <VerificationNote
            label="Additional Episodes"
            detail="Featured YouTube video (LyIqD9mzVDo) is now live. Additional P.I.N.K. Podcast episode links can be added here as provided by Dr. Yadav."
          />
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/awareness">
            <Button variant="rose" className="gap-2">
              <Mic className="h-4 w-4" aria-hidden="true" />
              Read Awareness Guides
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </SectionContainer>
    </>
  );
}
