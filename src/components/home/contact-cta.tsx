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
import { SectionHeader } from "@/components/shared/section-header";
import { ContactForm } from "@/components/forms/contact-form";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/language-provider";

export function ContactCTA() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <SectionContainer className="bg-gradient-to-b from-white to-[#E6F5F5]/50 border-t border-[#E5E7EB]">
      <SectionHeader
        eyebrow={
          isHi ? "क्लिनिक लोकेशन एवं अपॉइंटमेंट" : "Clinic Location & Appointments"
        }
        title={
          isHi
            ? "जबलपुर में हमारे विशेषज्ञ क्लिनिक में पधारें"
            : "Visit Our Specialized Clinic in Jabalpur"
        }
        subtitle={
          isHi
            ? "हाथीताल, जबलपुर स्थित क्लिनिक में शाम की ओपीडी के लिए अपॉइंटमेंट बुक करें या सीधे कॉल / व्हाट्सएप करें।"
            : "Book an evening OPD consultation at our clinic in Hathital, Jabalpur, or reach out directly via phone or WhatsApp."
        }
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <ContactForm compact />
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
            {/* Authentic Clinic Building Photo */}
            <div className="relative aspect-[16/10] w-full bg-[#F3F4F6]">
              <Image
                src="/images/clinic/clinic-exterior.jpg"
                alt="Breast Cancer, Thyroid & Endocrine Cancer Clinic exterior in Hathital, Jabalpur"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>

            <div className="p-6 space-y-5">
              <h3 className="text-xl font-bold text-[#111827]">
                {SITE_CONFIG.clinicName}
              </h3>

              <ul className="space-y-3.5 text-sm text-[#374151]">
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
                  <span>{SITE_CONFIG.contact.hours}</span>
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
                    WhatsApp
                  </Button>
                </a>
                <a
                  href={SITE_CONFIG.location.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="secondary" className="w-full gap-2">
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    {isHi ? "दिशा-निर्देश" : "Directions"}
                  </Button>
                </a>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm">
            <iframe
              title="Clinic Location Map — Hathital, Jabalpur"
              src={SITE_CONFIG.location.mapEmbedUrl}
              loading="lazy"
              className="h-52 w-full border-0"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
