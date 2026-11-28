"use client";

import { Building2, FileText, Globe2, Award } from "lucide-react";
import { VerificationNote } from "@/components/shared/verification-note";
import { useLanguage } from "@/components/providers/language-provider";

const VERIFIED_STATS = {
  en: [
    {
      icon: Building2,
      value: "Since 2018",
      label: "Specialized Clinic in Jabalpur",
      sub: "Hathital (Near Suvidha Hospital)",
    },
    {
      icon: FileText,
      value: "41 Statements",
      label: "India MIBS Consensus Lead",
      sub: "Int. J. Surgery (Impact Factor 9.0)",
    },
    {
      icon: Globe2,
      value: "12 Countries",
      label: "IAESCON 2026 Global Reach",
      sub: "20 Intl. Faculty • 250 Delegates",
    },
    {
      icon: Award,
      value: "ESES & JAES",
      label: "International Academic MoUs",
      sub: "Europe & Japan Endocrine Societies",
    },
  ],
  hi: [
    {
      icon: Building2,
      value: "2018 से",
      label: "जबलपुर में विशेषज्ञ क्लिनिक",
      sub: "हाथीताल (सुविधा अस्पताल के पास)",
    },
    {
      icon: FileText,
      value: "41 अनुशंसाएं",
      label: "भारत MIBS कंसेंसस नेतृत्व",
      sub: "Int. J. Surgery (इम्पैक्ट फैक्टर 9.0)",
    },
    {
      icon: Globe2,
      value: "12 देश",
      label: "IAESCON 2026 वैश्विक सम्मेलन",
      sub: "20 अंतर्राष्ट्रीय फैकल्टी • 250 प्रतिनिधि",
    },
    {
      icon: Award,
      value: "ESES एवं JAES",
      label: "अंतर्राष्ट्रीय अकादमिक समझौते",
      sub: "यूरोप व जापान एंडोक्राइन सोसाइटी",
    },
  ],
};

export function TrustIndicators() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const stats = VERIFIED_STATS[lang];

  return (
    <section
      aria-label="Verified Clinical and Academic Highlights"
      className="border-y border-[#E5E7EB] bg-white py-10"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex items-start gap-3.5 rounded-xl p-2"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E6F5F5] text-[#0D7C82]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-heading text-lg font-bold text-[#111827]">
                    {stat.value}
                  </p>
                  <p className="text-sm font-medium text-[#374151]">
                    {stat.label}
                  </p>
                  <p className="text-xs text-[#6B7280]">{stat.sub}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex justify-center">
          <VerificationNote
            label={isHi ? "सत्यापन टिप्पणी" : "Metrics Verification Note"}
            detail={
              isHi
                ? "पुरानी वेबसाइट के कुछ आंकड़े ('1K+ Happy Patients', '100+ Successful Surgeries', '25+ Awards & Achievements') और कुल प्रकाशन संख्या ('150+') डॉ. यादव की पुष्टि के बाद ही प्रमुखता से प्रदर्शित किए जाएंगे।"
                : "Previous site metrics ('1K+ Happy Patients', '100+ Successful Surgeries', '25+ Awards & Achievements') and total publication count ('150+') are withheld from prominent display until confirmed by Dr. Yadav."
            }
          />
        </div>
      </div>
    </section>
  );
}
