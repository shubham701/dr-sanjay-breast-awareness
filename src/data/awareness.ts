import type { AwarenessArticle } from "@/types";

export const AWARENESS_ARTICLES: AwarenessArticle[] = [
  {
    slug: "what-is-breast-cancer",
    title: "Understanding Breast Cancer: Types, Risk Factors & Symptoms",
    category: "Foundational Education",
    readTime: "5 min read",
    summary:
      "A clear, patient-friendly guide to what breast cancer is, how it develops, common warning signs, and key risk factors.",
    keyTakeaways: [
      "Early-stage breast cancer is highly treatable, and breast conservation is possible in many patients.",
      "Most breast lumps are benign, but every new lump or persistent breast change deserves a clinical evaluation.",
      "Understanding your personal risk helps guide timely screening and prevention.",
    ],
    sections: [
      {
        heading: "What Is Breast Cancer?",
        content: [
          "Breast cancer occurs when cells in the breast tissue begin to grow abnormally and uncontrollably. It most commonly begins in the milk ducts (ductal carcinoma) or the milk-producing lobules (lobular carcinoma).",
          "When detected early—before it spreads to distant organs—modern treatments including breast conservation surgery and oncoplastic techniques offer excellent survival rates while preserving natural appearance.",
        ],
      },
      {
        heading: "Warning Signs to Watch For",
        content: [
          "Not all breast cancers cause pain in the early stages. Schedule a specialist consultation if you notice any of the following:",
        ],
        bullets: [
          "A new, painless lump or thickening in the breast or underarm (axilla)",
          "Change in the size, shape, or contour of one breast",
          "Skin dimpling, puckering, or an 'orange-peel' texture",
          "Nipple inversion (turning inward), scaling, or unexplained blood-stained discharge",
          "Persistent redness, warmth, or swelling of the breast skin",
        ],
      },
      {
        heading: "Key Risk Factors",
        content: [
          "Having one or more risk factors does not mean a person will develop breast cancer, and many women diagnosed have no known risk factors beyond age and gender.",
        ],
        bullets: [
          "Increasing age and female sex",
          "Personal history of breast cancer or certain high-risk benign breast conditions",
          "Family history of breast or ovarian cancer (e.g., BRCA1/BRCA2 genetic mutations)",
          "Reproductive history (early menstruation, late menopause, or late first pregnancy)",
          "Lifestyle factors such as obesity, sedentary habits, and alcohol consumption",
        ],
      },
    ],
  },
  {
    slug: "early-detection",
    title: "Early Detection & Breast Self-Awareness Guide",
    category: "Prevention & Screening",
    readTime: "4 min read",
    summary:
      "Learn how to practice monthly breast self-awareness, what clinical breast exams involve, and when mammography or ultrasound is recommended.",
    keyTakeaways: [
      "Monthly breast self-awareness helps you recognize what is normal for your body.",
      "Perform your check 5–7 days after your menstrual period ends, or on a fixed day each month after menopause.",
      "Triple assessment (clinical exam + imaging + tissue biopsy) is the gold standard for evaluating any breast lump.",
    ],
    sections: [
      {
        heading: "How to Practice Breast Self-Awareness",
        content: [
          "Familiarity with how your breasts normally look and feel makes it easier to spot subtle changes early.",
        ],
        bullets: [
          "Step 1 (Visual Check): Stand before a mirror with arms at your sides, then raised overhead. Look for asymmetry, skin dimpling, or nipple changes.",
          "Step 2 (Lying Down): Use the flat pads of your three middle fingers in small circular motions with light, medium, and firm pressure covering the entire breast from collarbone to ribs and into the underarm.",
          "Step 3 (In the Shower): Wet skin makes it easier to feel subtle tissue changes using the same systematic circular or vertical pattern.",
        ],
      },
      {
        heading: "Clinical Screening & Diagnostic Imaging",
        content: [
          "Self-awareness complements—but never replaces—clinical breast examinations and medical imaging.",
        ],
        bullets: [
          "Clinical Breast Examination (CBE): Performed by a trained surgical oncologist or breast specialist.",
          "Breast Ultrasound: Often the first imaging choice for younger women with denser breast tissue.",
          "Mammography: Low-dose X-ray recommended for screening and diagnostic evaluation, especially above age 40 or based on risk stratification.",
          "Core Needle Biopsy: Safe, accurate tissue sampling when an imaging abnormality is found.",
        ],
      },
    ],
  },
  {
    slug: "treatment-options",
    title: "Modern Treatment Options: Beyond Mastectomy",
    category: "Surgical Care",
    readTime: "6 min read",
    summary:
      "Explore how breast conservation, oncoplastic surgery, sentinel lymph node biopsy, and minimally invasive endoscopic surgery preserve both health and confidence.",
    keyTakeaways: [
      "Breast conservation surgery (lumpectomy) combined with radiation offers survival rates equal to mastectomy for eligible patients.",
      "Oncoplastic surgery reshapes the breast at the time of tumor removal for superior cosmetic results.",
      "Sentinel Lymph Node Biopsy reduces the risk of arm swelling compared to full axillary clearance.",
    ],
    sections: [
      {
        heading: "Breast Conservation & Oncoplastic Surgery",
        content: [
          "Gone are the days when every breast cancer diagnosis automatically meant losing the entire breast. Today, Breast Conservation Surgery (BCS) removes only the tumor with a safe rim of normal tissue.",
          "With Oncoplastic Breast Surgery, Dr. Yadav combines cancer surgery with plastic surgical reshaping techniques, allowing larger tumors to be removed safely while keeping the breast's natural form and symmetry.",
        ],
      },
      {
        heading: "Minimally Invasive Breast Surgery (MIBS)",
        content: [
          "Endoscopic breast surgery uses small, concealed incisions (such as near the underarm or areola) to remove tumors with minimal visible scarring. Dr. Yadav led India's national consensus statement on the safe adoption and training of MIBS.",
        ],
      },
      {
        heading: "Sentinel Lymph Node Biopsy (SLNB)",
        content: [
          "Using specialized dye mapping, SLNB identifies and tests only the first few lymph nodes draining the tumor. If those nodes are clear, patients can avoid complete underarm lymph node removal, dramatically lowering the risk of chronic arm swelling (lymphedema).",
        ],
      },
    ],
  },
  {
    slug: "myths-and-facts",
    title: "Myths vs. Facts About Breast & Thyroid Cancer",
    category: "P.I.N.K. Awareness Series",
    readTime: "5 min read",
    summary:
      "Separating medical evidence from common misconceptions—inspired by Dr. Yadav's P.I.N.K. Podcast.",
    keyTakeaways: [
      "A biopsy does NOT cause cancer to spread.",
      "Painful lumps are less likely to be cancer, while painless lumps must never be ignored.",
      "Breast cancer is not contagious, and men can develop breast cancer too (though rarely).",
    ],
    sections: [
      {
        heading: "Myth 1: A needle biopsy causes cancer to spread.",
        content: [
          "Fact: Core needle biopsy is a safe, standard diagnostic procedure used worldwide. It does not cause cancer cells to spread; rather, it provides essential information about tumor type and hormone receptors so the right treatment can begin immediately.",
        ],
      },
      {
        heading: "Myth 2: If a breast lump doesn't hurt, it isn't cancer.",
        content: [
          "Fact: Early breast cancers are most often painless. Waiting for pain to appear can delay diagnosis. Any new, persistent lump—painful or painless—should be evaluated by a specialist.",
        ],
      },
      {
        heading: "Myth 3: Breast cancer treatment always requires removing the entire breast.",
        content: [
          "Fact: When diagnosed early or treated with pre-operative therapy, many patients are candidates for Breast Conservation Surgery or Oncoplastic Breast Surgery, preserving their natural breast safely.",
        ],
      },
      {
        heading: "Myth 4: Thyroid surgery always leaves a prominent scar on the neck.",
        content: [
          "Fact: Modern Scarless Endoscopic Thyroid Surgery (such as vestibular or remote-access approaches) hides incisions in concealed areas, leaving no visible scar on the neck for eligible patients.",
        ],
      },
    ],
  },
];
