"use client";

import Link from "next/link";
import { ArrowRight, Eye, SearchCheck, Stethoscope } from "lucide-react";
import { SectionContainer } from "@/components/shared/section-container";
import { AwarenessRibbon } from "@/components/shared/awareness-ribbon";
import {
  InteractiveSelfExam,
  InteractiveMythCards,
} from "@/components/awareness/interactive-awareness";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";

const AWARENESS_PILLARS = {
  en: [
    {
      icon: Eye,
      title: "Know the Warning Signs",
      description:
        "Recognize painless lumps, skin dimpling, nipple inversion, or unexplained discharge early.",
      href: "/awareness/what-is-breast-cancer",
    },
    {
      icon: SearchCheck,
      title: "Self-Awareness & Screening",
      description:
        "Step-by-step monthly self-awareness guide, clinical exams, ultrasound & mammography.",
      href: "/awareness/early-detection",
    },
    {
      icon: Stethoscope,
      title: "Modern Conservation Care",
      description:
        "Learn how oncoplastic & minimally invasive surgery preserve natural appearance safely.",
      href: "/awareness/treatment-options",
    },
  ],
  hi: [
    {
      icon: Eye,
      title: "चेतावनी के लक्षण पहचानें",
      description:
        "दर्द रहित गांठ, त्वचा में सिकुड़न, निप्पल का अंदर मुड़ना या असामान्य स्राव को समय पर पहचानें।",
      href: "/awareness/what-is-breast-cancer",
    },
    {
      icon: SearchCheck,
      title: "स्व-जांच और स्क्रीनिंग",
      description:
        "मासिक स्व-जांच गाइड, क्लिनिकल जांच, अल्ट्रासाउंड और मैमोग्राफी की पूरी जानकारी।",
      href: "/awareness/early-detection",
    },
    {
      icon: Stethoscope,
      title: "आधुनिक कंजर्वेशन सर्जरी",
      description:
        "जानें कि ऑन्कोप्लास्टिक और मिनिमली इनवेसिव सर्जरी कैसे सुरक्षित रूप से स्तन का आकार बचाती हैं।",
      href: "/awareness/treatment-options",
    },
  ],
};

export function AwarenessSpotlight() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const pillars = AWARENESS_PILLARS[lang];

  return (
    <SectionContainer className="relative overflow-hidden bg-gradient-to-br from-[#FDF0F5] via-[#FDF6F9] to-white">
      <div
        className="pointer-events-none absolute inset-0 bg-rose-pattern opacity-70"
        aria-hidden="true"
      />
      <div className="relative space-y-10">
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <AwarenessRibbon className="mb-3" />
          <span className="mb-3 inline-flex items-center rounded-full border border-[#E8A0BF]/50 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#9D4376]">
            {isHi ? "स्तन कैंसर जागरूकता" : "Breast Cancer Awareness"}
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            {isHi
              ? "समय पर पहचान जीवन बचाती है।"
              : "Early Detection Saves Lives."}
          </h2>
          <p className="mt-3 text-base text-[#4B5563] sm:text-lg">
            {isHi
              ? "मध्य भारत की महिलाओं और परिवारों को डर और भ्रम से मुक्त, सटीक व वैज्ञानिक स्तन स्वास्थ्य शिक्षा से सशक्त बनाना।"
              : "Interactive tools and clear, evidence-based breast health education to empower women and families across Central India."}
          </p>
        </div>

        <InteractiveSelfExam />

        <div className="space-y-4">
          <div className="text-center">
            <h3 className="text-xl font-bold text-[#111827]">
              {isHi
                ? "चिकित्सीय सत्य जानने के लिए किसी भी कार्ड पर क्लिक करें"
                : "Tap Any Card to Separate Myths from Medical Facts"}
            </h3>
          </div>
          <InteractiveMythCards />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.title}
                href={pillar.href}
                className="group rounded-2xl border border-[#E8A0BF]/40 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#C76E9F] hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FDF0F5] text-[#9D4376] group-hover:bg-[#C76E9F] group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#111827]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  {pillar.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#9D4376]">
                  {isHi ? "गाइड पढ़ें" : "Read Guide"}
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/awareness">
            <Button variant="rose" size="lg" className="gap-2">
              {isHi ? "जागरूकता हब देखें" : "Explore Awareness Hub"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
          <Link href="/awareness/myths-and-facts">
            <Button variant="outline" size="lg">
              {isHi ? "सभी भ्रम बनाम सत्य पढ़ें" : "Read All Myths vs. Facts"}
            </Button>
          </Link>
        </div>
      </div>
    </SectionContainer>
  );
}
