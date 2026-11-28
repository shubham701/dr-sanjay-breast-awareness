import type { Credential } from "@/types";

export const CREDENTIALS: Credential[] = [
  {
    id: "mbbs",
    abbr: "MBBS",
    title: "Bachelor of Medicine & Bachelor of Surgery",
    institution: "Medical Graduation (Institution details pending verification)",
    category: "degree",
    verified: true,
  },
  {
    id: "ms",
    abbr: "MS",
    title: "Master of Surgery (General Surgery)",
    institution: "Postgraduate Surgical Training",
    category: "degree",
    verified: true,
  },
  {
    id: "mch",
    abbr: "MCh",
    title: "Magister Chirurgiae (Endocrine Surgery)",
    institution: "Sanjay Gandhi Postgraduate Institute of Medical Sciences (SGPGIMS), Lucknow",
    category: "degree",
    verified: true,
  },
  {
    id: "facs",
    abbr: "FACS",
    title: "Fellow of the American College of Surgeons",
    institution: "American College of Surgeons (USA)",
    category: "fellowship",
    verified: true,
  },
  {
    id: "fsso",
    abbr: "FSSO",
    title: "Fellow of the Society of Surgical Oncology",
    institution: "Society of Surgical Oncology",
    category: "fellowship",
    verified: true,
  },
  {
    id: "frcs",
    abbr: "FRCS Glasgow",
    title: "Recognition from the Royal College of Physicians and Surgeons of Glasgow",
    institution: "Royal College of Physicians and Surgeons of Glasgow (UK)",
    category: "fellowship",
    verified: true,
  },
  {
    id: "stt",
    abbr: "STT (Johns Hopkins)",
    title: "Specialized Short-Term Training",
    institution: "Johns Hopkins University, USA",
    category: "training",
    verified: true,
  },
];

export const PROFESSIONAL_AFFILIATIONS = [
  {
    name: "Association of Surgeons of India (ASI)",
    detail: "Member since June 2014 – Present",
  },
  {
    name: "American Society of Clinical Oncology (ASCO)",
    detail: "Member",
  },
  {
    name: "Indian Association of Endocrine Surgeons (IAES)",
    detail: "Active Member & IAESCON 2026 Core Organizer",
  },
  {
    name: "International Association of Endocrine Surgeons (IAES)",
    detail: "Member",
  },
  {
    name: "Union for International Cancer Control (UICC)",
    detail: "Member",
  },
];

export const TIMELINE_MILESTONES = [
  {
    period: "2014 – Present",
    title: "Association of Surgeons of India (ASI)",
    subtitle: "Active surgical member & contributor",
    description:
      "Continuous engagement with national surgical standards, training, and clinical research across India.",
  },
  {
    period: "Super-Specialty Training",
    title: "MCh in Endocrine Surgery — SGPGIMS, Lucknow",
    subtitle: "Premier tertiary referral & academic center",
    description:
      "Completed super-specialty surgical residency in Breast & Endocrine Surgery at SGPGIMS, Lucknow, alongside global curriculum and epidemiological research.",
  },
  {
    period: "2018",
    title: "Founded Breast Cancer, Thyroid & Endocrine Cancer Clinic",
    subtitle: "Hathital, Jabalpur (Near Suvidha Hospital)",
    description:
      "Established a specialized one-stop facility in Jabalpur to bring affordable, high-precision oncoplastic and scarless endocrine surgery to Central India.",
  },
  {
    period: "Academic Leadership",
    title: "Netaji Subhash Chandra Bose Government Medical College (NSCBMC)",
    subtitle: "Department of Surgery, Jabalpur",
    description:
      "Serving at NSCBMC Jabalpur, mentoring surgical trainees, advancing low-cost surgical innovations, and leading regional oncology care.",
  },
  {
    period: "National & Global Consensus",
    title: "India MIBS Consensus Lead & International Fellowships",
    subtitle: "FACS, FSSO, FRCS Glasgow, STT (Johns Hopkins, USA)",
    description:
      "Led drafting and national coordination of India's consensus on Minimally Invasive Breast Surgery (41 recommendations by 28 expert surgeons, Int. J. Surgery, IF 9.0).",
  },
  {
    period: "2026",
    title: "Core Organizer — IAESCON 2026, Jabalpur",
    subtitle: '"Equity, Excellence and Innovation in Endocrine Oncology"',
    description:
      "Hosted 20 international faculty and 250 delegates across 12 countries; facilitated formal MoUs with ESES (Europe) and JAES (Japan) and coordinated hands-on Breast Oncoplasty training for 100+ global delegates.",
  },
];
