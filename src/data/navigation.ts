import type { NavItem } from "@/types";

export const MAIN_NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Breast Cancer & Care",
        href: "/services/breast-cancer",
        description:
          "Breast conservation, oncoplastic surgery, reconstruction, SLNB & endoscopic breast surgery",
      },
      {
        label: "Thyroid Care",
        href: "/services/thyroid",
        description:
          "Scarless endoscopic thyroid surgery, microwave ablation & thyroid cancer management",
      },
      {
        label: "Parathyroid & Bone Health",
        href: "/services/parathyroid",
        description:
          "Parathyroid surgery, hypercalcaemia treatment & metabolic bone evaluation",
      },
      {
        label: "Adrenal & Complex Endocrine",
        href: "/services/endocrine",
        description:
          "Laparoscopic & retroperitoneoscopic adrenalectomy, NETs, pancreas & thymus",
      },
    ],
  },
  {
    label: "Awareness",
    href: "/awareness",
    children: [
      {
        label: "Breast Cancer Awareness Hub",
        href: "/awareness",
        description: "Comprehensive patient education, warning signs & screening",
      },
      {
        label: "Early Detection & Self-Exam",
        href: "/awareness/early-detection",
        description: "Step-by-step breast awareness & when to consult a specialist",
      },
      {
        label: "Understanding Treatment Options",
        href: "/awareness/treatment-options",
        description: "Modern oncoplastic, conservation & minimally invasive options",
      },
      {
        label: "Myths vs. Facts",
        href: "/awareness/myths-and-facts",
        description: "Evidence-based answers to common misconceptions",
      },
    ],
  },
  { label: "Research", href: "/research" },
  { label: "Podcast", href: "/podcast" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];
