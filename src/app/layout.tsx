import type { Metadata } from "next";
import { plusJakartaSans, inter, lora } from "@/styles/fonts";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { WhatsAppButton } from "@/components/shared/whatsapp-button";
import { LanguageProvider } from "@/components/providers/language-provider";
import { SITE_CONFIG } from "@/lib/constants";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default:
      "Dr. Sanjay K. Yadav | Breast Cancer, Thyroid & Endocrine Cancer Surgeon in Jabalpur",
    template: "%s | Dr. Sanjay K. Yadav",
  },
  description:
    "Specialized Breast Cancer, Oncoplastic Breast Surgery, Scarless Endoscopic Thyroid Surgery, Parathyroid & Endocrine Surgical Oncology by Dr. Sanjay K. Yadav (MBBS, MS, MCh SGPGIMS, FACS, FSSO, FRCS Glasgow) in Jabalpur, MP.",
  keywords: [
    "Dr. Sanjay K. Yadav",
    "Breast Cancer Surgeon Jabalpur",
    "Oncoplastic Breast Surgery",
    "Scarless Thyroid Surgery",
    "Endocrine Surgeon Madhya Pradesh",
    "Breast Cancer Awareness India",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.domain,
    siteName: SITE_CONFIG.clinicName,
    title: "Dr. Sanjay K. Yadav — Breast, Thyroid & Endocrine Cancer Care",
    description:
      "Evidence-based breast cancer awareness, oncoplastic surgery, and scarless endocrine surgical care in Jabalpur.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} ${lora.variable} h-full overflow-x-hidden antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden bg-[#F9FAFB] text-[#111827]">
        <LanguageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#0D7C82] focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </LanguageProvider>
      </body>
    </html>
  );
}
