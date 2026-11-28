import { Hero } from "@/components/home/hero";
import { TrustIndicators } from "@/components/home/trust-indicators";
import { Specializations } from "@/components/home/specializations";
import { AwarenessSpotlight } from "@/components/home/awareness-spotlight";
import { AboutPreview } from "@/components/home/about-preview";
import { TestimonialsCarousel } from "@/components/home/testimonials-carousel";
import { PodcastSpotlight } from "@/components/home/podcast-spotlight";
import { ResearchHighlights } from "@/components/home/research-highlights";
import { ContactCTA } from "@/components/home/contact-cta";
import { SITE_CONFIG } from "@/lib/constants";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: `${SITE_CONFIG.name} — ${SITE_CONFIG.clinicName}`,
    url: SITE_CONFIG.domain,
    telephone: SITE_CONFIG.contact.phone,
    email: SITE_CONFIG.contact.primaryEmail,
    medicalSpecialty: ["SurgicalOncology", "EndocrineSurgery"],
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.location.street,
      addressLocality: SITE_CONFIG.location.city,
      addressRegion: SITE_CONFIG.location.state,
      postalCode: SITE_CONFIG.location.postalCode,
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <TrustIndicators />
      <Specializations />
      <AwarenessSpotlight />
      <AboutPreview />
      <TestimonialsCarousel />
      <PodcastSpotlight />
      <ResearchHighlights />
      <ContactCTA />
    </>
  );
}
