"use client";

import * as React from "react";
import { CheckCircle2, Eye, Hand, Droplets, RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/language-provider";

const SELF_EXAM_STEPS = {
  en: [
    {
      step: 1,
      title: "Visual Check in a Mirror",
      timing: "5–7 days after period ends",
      icon: Eye,
      instruction:
        "Stand in front of a mirror with your shoulders straight and arms at your sides, then raise both arms overhead.",
      lookFor: [
        "Visible asymmetry or change in breast size/shape",
        "Skin dimpling, puckering, or redness",
        "Nipple inversion (turning inward) or discharge",
      ],
    },
    {
      step: 2,
      title: "Lying Down Examination",
      timing: "Using flat pads of 3 middle fingers",
      icon: Hand,
      instruction:
        "Lie flat with a pillow under your right shoulder and right arm behind your head. Use your left hand to examine the right breast in small circular motions, then switch sides.",
      lookFor: [
        "Use light, medium, and firm pressure at each spot",
        "Cover from collarbone to ribs, and from center to underarm",
        "Note any new, persistent lump or thickened area",
      ],
    },
    {
      step: 3,
      title: "In-Shower Check",
      timing: "Monthly routine",
      icon: Droplets,
      instruction:
        "Soapy, wet skin helps fingers glide smoothly over breast tissue. Move systematically in vertical strips or concentric circles, including the underarm.",
      lookFor: [
        "Most lumps are benign, but every new lump deserves clinical review",
        "Self-awareness complements—never replaces—clinical exams",
        "Book a specialist visit promptly if any change persists",
      ],
    },
  ],
  hi: [
    {
      step: 1,
      title: "आईने के सामने दृश्य जांच",
      timing: "मासिक धर्म समाप्त होने के 5–7 दिन बाद",
      icon: Eye,
      instruction:
        "सीधे कंधों के साथ आईने के सामने खड़े हों, पहले दोनों हाथ बगल में रखें और फिर दोनों हाथ सिर के ऊपर उठाकर देखें।",
      lookFor: [
        "स्तन के आकार या बनावट में कोई नया बदलाव या असमानता",
        "त्वचा में गड्ढा पड़ना, सिकुड़न या लालिमा",
        "निप्पल का अंदर मुड़ना या असामान्य स्राव",
      ],
    },
    {
      step: 2,
      title: "लेटकर स्पर्श जांच",
      timing: "बीच की 3 उंगलियों के सपाट हिस्से से",
      icon: Hand,
      instruction:
        "दाएं कंधे के नीचे तकिया रखकर लेटें और दायां हाथ सिर के पीछे रखें। बाएं हाथ की उंगलियों से छोटे गोल घुमाव में दाएं स्तन की जांच करें, फिर दूसरी ओर दोहराएं।",
      lookFor: [
        "हल्का, मध्यम और गहरा दबाव क्रमशः प्रयोग करें",
        "कॉलरबोन से पसलियों तक और बगल (अंडरआर्म) तक जांच करें",
        "किसी भी नई या लगातार बनी हुई गांठ पर ध्यान दें",
      ],
    },
    {
      step: 3,
      title: "स्नान के समय जांच",
      timing: "मासिक नियमित जांच",
      icon: Droplets,
      instruction:
        "गीली और साबुन लगी त्वचा पर उंगलियां आसानी से फिसलती हैं। ऊपर से नीचे या गोल घेरे में बगल सहित पूरे स्तन की जांच करें।",
      lookFor: [
        "अधिकांश गांठें सामान्य होती हैं, फिर भी हर नई गांठ की जांच जरूरी है",
        "स्व-जांच क्लिनिकल जांच का विकल्प नहीं, बल्कि सहयोगी है",
        "कोई भी बदलाव दिखने पर तुरंत विशेषज्ञ से परामर्श लें",
      ],
    },
  ],
};

const MYTH_CARDS = {
  en: [
    {
      myth: "A needle biopsy causes breast cancer to spread.",
      fact: "Core needle biopsy is a safe, global gold-standard test. It does NOT spread cancer; it provides vital receptor details to plan the exact right treatment.",
    },
    {
      myth: "If a breast lump is painless, it cannot be cancer.",
      fact: "Early breast cancers are usually painless. Any new, persistent lump—painful or painless—should be evaluated by a specialist.",
    },
    {
      myth: "Breast cancer always means losing the entire breast.",
      fact: "With Breast Conservation & Oncoplastic Surgery, eligible patients safely preserve their natural breast shape and symmetry.",
    },
    {
      myth: "Thyroid surgery always leaves a prominent neck scar.",
      fact: "Scarless Endoscopic Thyroid Surgery uses concealed incisions, leaving no visible scar on the front of the neck for eligible patients.",
    },
  ],
  hi: [
    {
      myth: "सुई से बायोप्सी कराने पर कैंसर शरीर में फैल जाता है।",
      fact: "सत्य: कोर नीडल बायोप्सी पूरी तरह सुरक्षित और मानक जांच है। इससे कैंसर नहीं फैलता, बल्कि सही इलाज तय करने के लिए जरूरी जानकारी मिलती है।",
    },
    {
      myth: "अगर स्तन की गांठ में दर्द नहीं है, तो वह कैंसर नहीं हो सकती।",
      fact: "सत्य: शुरुआती स्तन कैंसर में अक्सर दर्द नहीं होता। दर्द रहित हो या दर्द वाली, हर नई गांठ की विशेषज्ञ से जांच कराना आवश्यक है।",
    },
    {
      myth: "स्तन कैंसर के इलाज में हमेशा पूरा स्तन हटाना पड़ता है।",
      fact: "सत्य: ब्रेस्ट कंजर्वेशन और ऑन्कोप्लास्टिक सर्जरी द्वारा कई रोगियों में स्तन के प्राकृतिक आकार को सुरक्षित रूप से बचाया जा सकता है।",
    },
    {
      myth: "थायराइड सर्जरी से गर्दन पर हमेशा बड़ा निशान रह जाता है।",
      fact: "सत्य: स्कारलेस एंडोस्कोपिक थायराइड सर्जरी से गर्दन के सामने कोई दिखाई देने वाला निशान नहीं रहता।",
    },
  ],
};

export function InteractiveSelfExam() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [activeStep, setActiveStep] = React.useState(0);
  const steps = SELF_EXAM_STEPS[lang];
  const current = steps[activeStep] ?? steps[0];
  const Icon = current.icon;

  return (
    <div className="rounded-3xl border border-[#E8A0BF]/50 bg-white p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3F4F6] pb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#9D4376]">
            {isHi ? "इंटरैक्टिव गाइड" : "Interactive Guide"}
          </span>
          <h3 className="mt-1 text-xl font-bold text-[#111827]">
            {isHi
              ? "3-चरणीय मासिक स्तन स्व-जागरूकता गाइड"
              : "3-Step Monthly Breast Self-Awareness"}
          </h3>
        </div>
        <div className="flex gap-2">
          {steps.map((s, idx) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setActiveStep(idx)}
              className={cn(
                "min-w-[68px] rounded-full px-3.5 py-1.5 text-center text-xs font-semibold transition-colors cursor-pointer",
                activeStep === idx
                  ? "bg-[#C76E9F] text-white shadow-xs"
                  : "bg-[#FDF0F5] text-[#9D4376] hover:bg-[#F5D5E0]"
              )}
            >
              {isHi ? `चरण ${s.step}` : `Step ${s.step}`}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-12 items-start">
        <div className="md:col-span-7 space-y-3">
          <div className="inline-flex items-center gap-2 rounded-xl bg-[#FDF0F5] px-3 py-1.5 text-xs font-semibold text-[#9D4376]">
            <Icon className="h-4 w-4" aria-hidden="true" />
            {current.timing}
          </div>
          <h4 className="text-lg font-bold text-[#111827]">
            {isHi ? `चरण ${current.step}: ` : `Step ${current.step}: `}
            {current.title}
          </h4>
          <p className="text-sm text-[#4B5563] leading-relaxed">
            {current.instruction}
          </p>
        </div>

        <div className="md:col-span-5 rounded-2xl bg-[#FDF0F5]/60 p-4 space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#9D4376]">
            {isHi ? "किन बातों पर ध्यान दें" : "What to Check"}
          </p>
          <ul className="space-y-2 text-xs text-[#374151]">
            {current.lookFor.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C76E9F]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function InteractiveMythCards() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const [revealed, setRevealed] = React.useState<Record<number, boolean>>({});
  const cards = MYTH_CARDS[lang];

  const toggle = (idx: number) =>
    setRevealed((prev) => ({ ...prev, [idx]: !prev[idx] }));

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {cards.map((card, idx) => {
        const isFact = !!revealed[idx];
        return (
          <button
            key={idx}
            type="button"
            onClick={() => toggle(idx)}
            className={cn(
              "group flex min-h-[128px] flex-col justify-between rounded-2xl border p-5 text-left transition-colors duration-200 cursor-pointer",
              isFact
                ? "border-[#0D7C82] bg-[#E6F5F5]/60 shadow-sm"
                : "border-[#E8A0BF]/50 bg-white hover:border-[#C76E9F] hover:shadow-xs"
            )}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider",
                    isFact
                      ? "bg-[#0D7C82] text-white"
                      : "bg-[#FDF0F5] text-[#9D4376]"
                  )}
                >
                  {isFact
                    ? isHi
                      ? "चिकित्सीय सत्य"
                      : "Medical Fact"
                    : isHi
                      ? "प्रचलित भ्रम"
                      : "Common Myth"}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6B7280]">
                  <RotateCw className="h-3 w-3" aria-hidden="true" />
                  {isFact
                    ? isHi
                      ? "भ्रम देखें"
                      : "Show Myth"
                    : isHi
                      ? "सत्य जानने के लिए क्लिक करें"
                      : "Click to Reveal Fact"}
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold text-[#111827] leading-relaxed">
                {isFact ? card.fact : card.myth}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
