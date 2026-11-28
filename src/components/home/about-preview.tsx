"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Globe, HeartPulse } from "lucide-react";
import { SectionContainer } from "@/components/shared/section-container";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/components/providers/language-provider";

export function AboutPreview() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <SectionContainer className="bg-white">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-4">
          <div className="overflow-hidden rounded-3xl border border-[#E5E7EB] bg-[#F9FAFB] shadow-sm">
            <div className="relative aspect-[3/2] w-full bg-[#065A5F]">
              <Image
                src="/images/clinic/dr-sanjay-award.jpg"
                alt="Dr. Sanjay K. Yadav receiving international surgical recognition at congress"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-top"
              />
            </div>
            <div className="p-6 space-y-3">
              <h3 className="text-lg font-bold text-[#111827]">
                {isHi
                  ? "शैक्षणिक एवं क्लिनिकल योग्यता"
                  : "Academic & Clinical Pedigree"}
              </h3>
              <ul className="space-y-2 text-sm text-[#374151]">
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0D7C82]" />
                  <span>
                    <strong>MCh Endocrine Surgery</strong> — SGPGIMS, Lucknow
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0D7C82]" />
                  <span>
                    <strong>Short-Term Training (STT)</strong> — Johns Hopkins
                    University, USA
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0D7C82]" />
                  <span>
                    <strong>Fellowships &amp; Honors</strong> — FACS, FSSO, FRCS
                    Glasgow
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#0D7C82]" />
                  <span>
                    <strong>Faculty &amp; Surgeon</strong> — NSCB Govt. Medical
                    College, Jabalpur
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <Badge variant="teal">
            {isHi ? "हमारे विशेषज्ञ से मिलें" : "Meet Our Expert"}
          </Badge>
          <h2 className="text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            {isHi
              ? "डॉ. संजय के. यादव — मध्य भारत में विश्व-स्तरीय सर्जिकल सेवाएं"
              : "Dr. Sanjay K. Yadav — Bringing Global Surgical Standards to Central India"}
          </h2>
          <p className="text-base text-[#4B5563] leading-relaxed">
            {isHi
              ? "एसजीपीजीआईएमएस लखनऊ और जॉन्स हॉपकिंस (यूएसए) से प्रशिक्षित डॉ. संजय के. यादव ने 2018 में जबलपुर में ब्रेस्ट कैंसर, थायराइड एवं एंडोक्राइन कैंसर क्लिनिक की स्थापना की और साथ ही एनएससीबी शासकीय मेडिकल कॉलेज में सेवाएं दे रहे हैं।"
              : "Trained at SGPGIMS Lucknow and Johns Hopkins (USA), Dr. Sanjay K. Yadav founded the Breast Cancer, Thyroid & Endocrine Cancer Clinic in Jabalpur in 2018 while serving at Netaji Subhash Chandra Bose Government Medical College (NSCBMC)."}
          </p>
          <p className="text-base text-[#4B5563] leading-relaxed">
            {isHi ? (
              <>
                उनका मुख्य उद्देश्य{" "}
                <strong className="text-[#111827]">
                  आधुनिक ऑन्कोप्लास्टिक ब्रेस्ट सर्जरी, स्कारलेस एंडोस्कोपिक
                  थायराइड सर्जरी और मिनिमली इनवेसिव एंडोक्राइन उपचार को आम
                  मरीजों के लिए सुलभ व किफायती बनाना
                </strong>{" "}
                है।
              </>
            ) : (
              <>
                His clinical and academic work centers on{" "}
                <strong className="text-[#111827]">
                  making advanced oncoplastic breast surgery, scarless
                  endoscopic thyroidectomy, and minimally invasive endocrine
                  care affordable
                </strong>{" "}
                and accessible to patients in resource-constrained settings.
              </>
            )}
          </p>

          <div className="grid gap-4 pt-2 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl border border-[#E5E7EB] p-4">
              <HeartPulse
                className="h-5 w-5 shrink-0 text-[#C76E9F]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-[#111827]">
                  {isHi ? "रोगी-केंद्रित नैतिकता" : "Patient-Centric Ethics"}
                </p>
                <p className="text-xs text-[#6B7280]">
                  {isHi
                    ? "हर रोगी के लिए पारदर्शी व प्रमाण-आधारित सर्जिकल परामर्श।"
                    : "Transparent, evidence-based surgical counseling tailored to each patient."}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-[#E5E7EB] p-4">
              <Globe
                className="h-5 w-5 shrink-0 text-[#0D7C82]"
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-[#111827]">
                  {isHi ? "वैश्विक सहयोग" : "Global Collaboration"}
                </p>
                <p className="text-xs text-[#6B7280]">
                  {isHi
                    ? "भारत, यूरोप (ESES), जापान (JAES) और अफ्रीका के साथ सक्रिय शैक्षणिक साझेदारी।"
                    : "Active partnerships across India, Europe (ESES), Japan (JAES) & Africa."}
                </p>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <Link href="/about">
              <Button variant="secondary" className="gap-2">
                {isHi
                  ? "पूरा परिचय एवं योग्यता देखें"
                  : "Read Full Profile & Credentials"}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
