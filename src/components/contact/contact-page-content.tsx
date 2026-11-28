"use client";

import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { SectionContainer } from "@/components/shared/section-container";
import { ContactForm } from "@/components/forms/contact-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";

export function ContactPageContent() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <>
      <section className="bg-gradient-to-br from-[#E6F5F5] via-white to-[#F9FAFB] py-14 md:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Badge variant="teal">
              {isHi ? "अपॉइंटमेंट और क्लिनिक जानकारी" : "Appointments & Clinic Info"}
            </Badge>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
              {isHi
                ? "संपर्क और अपॉइंटमेंट अनुरोध"
                : "Contact & Appointment Request"}
            </h1>
            <p className="text-base text-[#4B5563] sm:text-lg leading-relaxed">
              {isHi ? (
                <>
                  हाथीताल, जबलपुर स्थित{" "}
                  <strong>{SITE_CONFIG.clinicName}</strong> में शाम के ओपीडी
                  परामर्श के लिए समय निर्धारित करें।
                </>
              ) : (
                <>
                  Schedule an evening OPD consultation at{" "}
                  <strong>{SITE_CONFIG.clinicName}</strong> in Hathital,
                  Jabalpur.
                </>
              )}
            </p>
          </div>
        </div>
      </section>

      <SectionContainer className="bg-white">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-[#F9FAFB]">
              <div className="relative aspect-[16/10] w-full bg-[#E5E7EB]">
                <Image
                  src="/images/clinic/clinic-exterior.jpg"
                  alt="Breast Cancer, Thyroid & Endocrine Cancer Clinic exterior in Hathital, Jabalpur"
                  fill
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover"
                />
              </div>

              <div className="p-6 space-y-5">
                <h2 className="text-xl font-bold text-[#111827]">
                  {isHi ? "क्लिनिक की जानकारी" : "Clinic Information"}
                </h2>
                <ul className="space-y-4 text-sm text-[#374151]">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7C82]" />
                    <span>{SITE_CONFIG.location.fullAddress}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-[#0D7C82]" />
                    <a
                      href={SITE_CONFIG.contact.phoneHref}
                      className="font-semibold text-[#111827] hover:text-[#0D7C82]"
                    >
                      {SITE_CONFIG.contact.phone}
                    </a>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7C82]" />
                    <div className="flex flex-col">
                      {SITE_CONFIG.contact.emails.map((email) => (
                        <span key={email} className="break-all select-all">
                          {email}
                        </span>
                      ))}
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0D7C82]" />
                    <span>
                      {isHi
                        ? "सोमवार – शनिवार: शाम 5:30 – रात 8:30 | रविवार बंद"
                        : SITE_CONFIG.contact.hours}
                    </span>
                  </li>
                </ul>

                <div className="grid gap-3 sm:grid-cols-2">
                  <a
                    href={SITE_CONFIG.contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="whatsapp" className="w-full gap-2">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      {isHi ? "व्हाट्सएप" : "WhatsApp"}
                    </Button>
                  </a>
                  <a
                    href={SITE_CONFIG.location.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="secondary" className="w-full gap-2">
                      <Navigation className="h-4 w-4" aria-hidden="true" />
                      {isHi ? "दिशा-निर्देश प्राप्त करें" : "Get Directions"}
                    </Button>
                  </a>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] shadow-sm">
              <iframe
                title="Clinic Location Map — Hathital, Jabalpur"
                src={SITE_CONFIG.location.mapEmbedUrl}
                loading="lazy"
                className="h-64 w-full border-0"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </SectionContainer>
    </>
  );
}
