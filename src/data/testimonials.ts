import type { Testimonial, PodcastEpisode, FAQItem } from "@/types";

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: "Anurag Yadav",
    role: "Patient Testimonial",
    quote:
      "We are lucky that a such high level clinic is now in Jabalpur. Dr. Sanjay, whose thoughts and findings have been appreciated in no. of international and Indian journals, doing wonderful service for patients of Jabalpur and nearby areas.",
    rating: 5,
    requiresConsentVerification: true,
    source: "NotebookLM Briefing / Existing Website",
  },
  {
    id: "t2",
    name: "Ankita Yadav",
    role: "Patient Testimonial",
    quote:
      "Dr. Sanjay K Yadav is an exceptional physician, specializing in breast cancer, thyroid, and endocrine cancer care. His dedication to his patients is truly remarkable, always ensuring their comfort and well-being throughout their treatment journey. Dr. Yadav's expertise and compassion shine through in his personalized approach, providing tailored care that addresses each patient's unique needs.",
    rating: 5,
    requiresConsentVerification: true,
    source: "NotebookLM Briefing / Existing Website",
  },
  {
    id: "t3",
    name: "Biswaranjan Dash",
    role: "Patient Testimonial",
    quote:
      "Dr Sanjay is a renowned and result oriented surgeon with wide experience. Always goes extra mile to help patients with professional guidance and motivation. A rare and selfless surgeon personified.",
    rating: 5,
    requiresConsentVerification: true,
    source: "NotebookLM Briefing / Existing Website",
  },
  {
    id: "t4",
    name: "Lakshmi",
    role: "Patient Testimonial",
    quote:
      "With due respect I would like to say that my experience regarding your operating skill is really good and your helping nature is really appreciating and I am hoping for your great career in future ahead.",
    rating: 5,
    requiresConsentVerification: true,
    source: "NotebookLM Briefing / Existing Website",
  },
  {
    id: "t5",
    name: "Dr. Bharath S",
    role: "Delegate & Surgical Fellow (IAESCON 2026)",
    quote:
      "A heartfelt shout-out to my alma mater, Department of Surgery, NSCB Medical College, Jabalpur... Immense gratitude to my mentors... and my Guru Dr. Sanjay Kumar Yadav Sir for their vision, dedication and warmth in making this conference such a grand success... Some conferences add to your knowledge; some become a part of your story. IAESCON 2026 was definitely the latter!",
    rating: 5,
    requiresConsentVerification: true,
    source: "NotebookLM Briefing",
  },
];

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: "pink-1",
    episodeNumber: 1,
    title: "P.I.N.K. Podcast — Breast Cancer Insights, News & Knowledge",
    topic: "Awareness & Early Detection",
    description:
      "Dr. Sanjay K. Yadav addresses breast cancer awareness, busting common myths, and sharing evidence-based insights on modern oncoplastic and breast-conserving care.",
    duration: "Featured Video Episode",
    youtubeId: "LyIqD9mzVDo",
    youtubeUrl: "https://youtu.be/LyIqD9mzVDo?si=3g45jtJlW4HNlAHa",
    highlights: [
      "Busting common breast cancer myths in India",
      "Importance of early detection & timely specialist evaluation",
      "Modern breast conservation & oncoplastic options",
    ],
  },
  {
    id: "pink-2",
    episodeNumber: 2,
    title: "Oncoplastic & Scarless Surgery: Modern Surgical Care",
    topic: "Surgical Advances",
    description:
      "How oncoplastic breast surgery and endoscopic techniques preserve natural appearance without compromising oncologic safety.",
    duration: "Episode Feature",
    highlights: [
      "Breast conservation vs. mastectomy",
      "Sentinel Lymph Node Biopsy explained",
      "Scarless endoscopic thyroid surgery",
    ],
  },
  {
    id: "pink-3",
    episodeNumber: 3,
    title: "Understanding Thyroid & Parathyroid Disorders",
    topic: "Endocrine Health",
    description:
      "Recognizing thyroid nodules, hypercalcaemia, and hormone-driven hypertension—and when minimally invasive surgery helps.",
    duration: "Episode Feature",
    highlights: [
      "Thermal microwave ablation for benign nodules",
      "Calcium, bone health, and parathyroid glands",
      "Post-surgical remote continuity of care",
    ],
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: "faq-1",
    category: "Breast Cancer & Surgery",
    question: "Does every breast lump mean breast cancer?",
    answer:
      "No. Most breast lumps—especially in younger women—are benign conditions such as fibroadenomas or cysts. However, any new or persistent lump should be evaluated by a breast specialist using a clinical exam and appropriate imaging (ultrasound or mammography) to be completely certain.",
  },
  {
    id: "faq-2",
    category: "Breast Cancer & Surgery",
    question: "What is Oncoplastic Breast Surgery and how is it different from a standard lumpectomy?",
    answer:
      "Oncoplastic Breast Surgery combines safe cancer removal (oncologic surgery) with plastic surgery reshaping techniques. It allows larger tumors to be removed with clear margins while preserving natural breast contour and symmetry, often avoiding the need for complete breast removal (mastectomy).",
  },
  {
    id: "faq-3",
    category: "Breast Cancer & Surgery",
    question: "What is Sentinel Lymph Node Biopsy (SLNB)?",
    answer:
      "SLNB is a targeted dye-based technique used to identify and test the first few lymph nodes draining the breast tumor. If those sentinel nodes are free of cancer, patients can safely avoid removal of all underarm lymph nodes, significantly reducing the risk of long-term arm swelling (lymphedema).",
  },
  {
    id: "faq-4",
    category: "Thyroid & Endocrine",
    question: "What is Scarless Endoscopic Thyroid Surgery?",
    answer:
      "Scarless endoscopic thyroid surgery (such as vestibular or remote-access approaches) removes thyroid nodules or lobes through concealed incisions rather than a cut on the front of the neck. This leaves no visible neck scar while maintaining high-definition visualization of nerves and parathyroid glands.",
  },
  {
    id: "faq-5",
    category: "Thyroid & Endocrine",
    question: "Can benign breast or thyroid nodules be treated without open surgery?",
    answer:
      "For appropriately selected benign nodules, Microwave Ablation offers a minimally invasive thermal treatment option that shrinks nodules under imaging guidance without open incisions.",
  },
  {
    id: "faq-6",
    category: "Awareness & Screening",
    question: "When should I seek urgent evaluation for a breast change?",
    answer:
      "Consult a specialist promptly if you notice a new painless lump in the breast or underarm, skin dimpling or redness, sudden breast asymmetry, nipple inversion, or unexplained blood-stained nipple discharge.",
  },
  {
    id: "faq-7",
    category: "Appointments & Clinic",
    question: "Where is Dr. Sanjay K. Yadav's clinic located and how do I book an appointment?",
    answer:
      "The Breast Cancer, Thyroid & Endocrine Cancer Clinic is located near Suvidha Hospital, Hathital, Jabalpur, Madhya Pradesh 482002. You can request an appointment online via our Contact page, call +91-8127095090, or message via WhatsApp. Clinic hours are Monday to Saturday (Evening OPD).",
  },
];
