"use client";

import Link from "next/link";
import { Mic, ArrowRight, Radio } from "lucide-react";
import { PODCAST_EPISODES } from "@/data/testimonials";
import { SectionContainer } from "@/components/shared/section-container";
import { SectionHeader } from "@/components/shared/section-header";
import { YouTubeEmbed } from "@/components/shared/youtube-embed";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/providers/language-provider";

export function PodcastSpotlight() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const featured = PODCAST_EPISODES[0];
  const otherEpisodes = PODCAST_EPISODES.slice(1);

  return (
    <SectionContainer className="bg-white">
      <SectionHeader
        eyebrow={isHi ? "P.I.N.K. पॉडकास्ट" : "P.I.N.K. Podcast"}
        accent="rose"
        title={
          isHi
            ? "अंतर्दृष्टि, समाचार और ज्ञान पर पॉडकास्ट"
            : "Podcast on Insights, News & Knowledge"
        }
        subtitle={
          isHi
            ? "स्तन कैंसर से जुड़े भ्रम दूर करने, वैज्ञानिक तथ्य साझा करने और रोगियों को जागरूक करने हेतु डॉ. संजय के. यादव की वीडियो व ऑडियो श्रृंखला।"
            : "Dr. Sanjay K. Yadav's educational video & audio series dedicated to busting breast cancer myths, sharing medical facts, and empowering patients."
        }
      />

      {/* Featured YouTube Episode */}
      {featured.youtubeId && (
        <div className="mt-10 grid items-center gap-8 rounded-3xl border border-[#E8A0BF]/50 bg-[#FDF0F5]/40 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <YouTubeEmbed
              videoId={featured.youtubeId}
              title={featured.title}
              watchUrl={featured.youtubeUrl}
            />
          </div>
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <Badge variant="rose">Featured Episode</Badge>
              <span className="text-xs font-medium text-[#6B7280]">
                {featured.topic}
              </span>
            </div>
            <h3 className="text-2xl font-bold text-[#111827]">
              {featured.title}
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed">
              {featured.description}
            </p>
            <ul className="space-y-1.5 text-xs text-[#374151]">
              {featured.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C76E9F]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <Link href="/podcast">
                <Button variant="rose" className="gap-2">
                  <Mic className="h-4 w-4" aria-hidden="true" />
                  Open P.I.N.K. Podcast Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Additional Topics */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {otherEpisodes.map((ep) => (
          <div
            key={ep.id}
            className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB] p-6 transition-all hover:border-[#E8A0BF] hover:shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between">
                <Badge variant="rose">Topic {ep.episodeNumber}</Badge>
                <Radio className="h-4 w-4 text-[#C76E9F]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-lg font-bold text-[#111827]">
                {ep.title}
              </h3>
              <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                {ep.description}
              </p>
            </div>
            <div className="mt-4 border-t border-[#E5E7EB] pt-3">
              <p className="text-xs font-semibold text-[#9D4376]">
                Category: {ep.topic}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
