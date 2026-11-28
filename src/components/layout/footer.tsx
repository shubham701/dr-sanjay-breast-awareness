import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import { MedicalDisclaimer } from "@/components/shared/medical-disclaimer";

export function Footer() {
  return (
    <footer className="bg-[#111827] text-[#D1D5DB]">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Clinic Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D7C82] text-white font-bold text-sm">
                SKY
              </div>
              <div>
                <p className="font-heading text-base font-bold text-white">
                  Dr. Sanjay K. Yadav
                </p>
                <p className="text-xs text-[#9CA3AF]">
                  MBBS, MS, MCh (SGPGIMS), FACS, FSSO, FRCS (Glasgow)
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#9CA3AF]">
              {SITE_CONFIG.clinicName} — delivering ethical, affordable,
              evidence-based oncoplastic breast, thyroid, and endocrine surgical
              care in Central India since {SITE_CONFIG.establishedYear}.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Dr. Yadav
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-white transition-colors">
                  Research &amp; Publications
                </Link>
              </li>
              <li>
                <Link href="/podcast" className="hover:text-white transition-colors">
                  P.I.N.K. Podcast
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  Patient FAQs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Appointment
                </Link>
              </li>
            </ul>
          </div>

          {/* Specializations & Awareness */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Care &amp; Awareness
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/services/breast-cancer"
                  className="hover:text-white transition-colors"
                >
                  Breast Cancer &amp; Oncoplastic Care
                </Link>
              </li>
              <li>
                <Link
                  href="/services/thyroid"
                  className="hover:text-white transition-colors"
                >
                  Scarless Thyroid Surgery
                </Link>
              </li>
              <li>
                <Link
                  href="/services/parathyroid"
                  className="hover:text-white transition-colors"
                >
                  Parathyroid &amp; Bone Health
                </Link>
              </li>
              <li>
                <Link
                  href="/services/endocrine"
                  className="hover:text-white transition-colors"
                >
                  Adrenal &amp; Endocrine Surgery
                </Link>
              </li>
              <li>
                <Link
                  href="/awareness"
                  className="text-[#F5D5E0] hover:text-white transition-colors"
                >
                  Breast Cancer Awareness Hub
                </Link>
              </li>
              <li>
                <Link
                  href="/awareness/early-detection"
                  className="text-[#F5D5E0] hover:text-white transition-colors"
                >
                  Early Detection &amp; Self-Exam
                </Link>
              </li>
            </ul>
          </div>

          {/* Clinic Contact */}
          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Clinic Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#9CA3AF]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14A3AA]" />
                <span>{SITE_CONFIG.location.fullAddress}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#14A3AA]" />
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="text-white hover:text-[#14A3AA] transition-colors"
                >
                  {SITE_CONFIG.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#14A3AA]" />
                <div className="flex flex-col">
                  {SITE_CONFIG.contact.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="hover:text-white transition-colors"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#14A3AA]" />
                <span>{SITE_CONFIG.contact.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-8">
          <MedicalDisclaimer
            compact
            className="border-white/10 bg-white/5 text-[#9CA3AF] [&_strong]:text-white"
          />

          <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-[#9CA3AF] sm:flex-row">
            <p>
              © 2026 Dr. Sanjay K. Yadav —{" "}
              {SITE_CONFIG.clinicName}. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <a
                href={SITE_CONFIG.domain}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                breastendocrinecancer.com
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
