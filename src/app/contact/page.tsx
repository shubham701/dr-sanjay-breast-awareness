import type { Metadata } from "next";
import { ContactPageContent } from "@/components/contact/contact-page-content";

export const metadata: Metadata = {
  title: "Contact & Appointment",
  description:
    "Book an appointment with Dr. Sanjay K. Yadav at the Breast Cancer, Thyroid & Endocrine Cancer Clinic in Hathital, Jabalpur, MP.",
};

export default function ContactPage() {
  return <ContactPageContent />;
}
