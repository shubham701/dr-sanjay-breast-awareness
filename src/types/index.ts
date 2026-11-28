export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavItem[];
}

export interface Credential {
  id: string;
  abbr: string;
  title: string;
  institution: string;
  year?: string;
  category: "degree" | "fellowship" | "training" | "affiliation";
  verified: boolean;
}

export interface Procedure {
  id: string;
  title: string;
  summary: string;
  details: string[];
  indications?: string[];
  benefits?: string[];
}

export interface ServiceCategory {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  iconName: "ribbon" | "thyroid" | "bone" | "endocrine" | "minimally-invasive";
  accentColor: "teal" | "rose" | "blue" | "gold";
  image: string;
  imageAlt: string;
  procedures: Procedure[];
  href: string;
}

export interface AwarenessArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    content: string[];
    bullets?: string[];
  }[];
  disclaimerNote?: string;
}

export interface Publication {
  id: string;
  title: string;
  journal: string;
  year?: string;
  volume?: string;
  category:
    | "Telemedicine & LMIC"
    | "Surgical Education"
    | "Endocrine Surgery"
    | "Breast Oncology"
    | "General Surgery";
  topicTag: string;
  highlight?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  requiresConsentVerification: boolean;
  source: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category:
    | "Breast Cancer & Surgery"
    | "Thyroid & Endocrine"
    | "Appointments & Clinic"
    | "Awareness & Screening";
}

export interface PodcastEpisode {
  id: string;
  episodeNumber: number;
  title: string;
  topic: string;
  description: string;
  duration: string;
  highlights: string[];
  youtubeId?: string;
  youtubeUrl?: string;
}
