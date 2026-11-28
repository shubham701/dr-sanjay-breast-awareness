import type { ServiceCategory } from "@/types";

export const SERVICES: ServiceCategory[] = [
  {
    id: "breast-cancer",
    slug: "breast-cancer",
    title: "Breast Cancer & Breast Care",
    shortTitle: "Breast Cancer Care",
    tagline: "Aesthetic preservation meets oncologic precision",
    description:
      "Comprehensive breast cancer management combining evidence-based oncology with advanced oncoplastic, breast-conserving, and minimally invasive surgical techniques designed to preserve body image and quality of life.",
    iconName: "ribbon",
    accentColor: "rose",
    image: "/images/clinic/breast-care.jpg",
    imageAlt: "Breast cancer awareness and specialized breast care",
    href: "/services/breast-cancer",
    procedures: [
      {
        id: "breast-cancer-treatment",
        title: "Comprehensive Breast Cancer Treatment",
        summary:
          "Individualized, multidisciplinary surgical planning tailored to tumor biology, stage, and patient preferences.",
        details: [
          "Evidence-based surgical oncology aligned with international guidelines and adapted for accessible care.",
          "Coordinated evaluation of benign breast conditions (including breast pain) and malignant breast tumors.",
        ],
      },
      {
        id: "breast-conservation",
        title: "Breast Conservation Surgery (Lumpectomy)",
        summary:
          "Partial breast and tumor removal that safely clears cancer while preserving the natural breast.",
        details: [
          "Removes only the tumor with a clear margin of healthy tissue rather than the entire breast.",
          "Ideal for eligible early and down-staged breast cancers.",
        ],
      },
      {
        id: "oncoplastic-surgery",
        title: "Oncoplastic Breast Surgery",
        summary:
          "Integrates plastic surgery reshaping techniques directly into cancer removal to preserve natural breast aesthetics.",
        details: [
          "Allows larger tumors to be removed safely while maintaining symmetry and cosmetic contour.",
          "Avoids deformities and reduces the need for mastectomy in many cases.",
        ],
      },
      {
        id: "breast-reconstruction",
        title: "Breast Reconstruction & Reduction",
        summary:
          "Restoration of breast shape and symmetry following mastectomy or for symptomatic macromastia.",
        details: [
          "Includes flap-based reconstruction strategies and symmetrizing reduction procedures.",
          "Focused on restoring physical comfort, posture, and confidence.",
        ],
      },
      {
        id: "sentinel-lymph-node",
        title: "Breast Biopsy & Sentinel Lymph Node Biopsy (SLNB)",
        summary:
          "Accurate diagnosis and dye-based lymph node spread evaluation that avoids unnecessary full axillary dissection.",
        details: [
          "Image-guided and minimally invasive breast biopsy techniques for rapid, accurate diagnosis.",
          "Dye-based SLNB identifies the first draining lymph nodes, minimizing arm swelling (lymphedema) risk.",
        ],
      },
      {
        id: "endoscopic-breast",
        title: "Endoscopic Breast Surgery (MIBS)",
        summary:
          "Minimally invasive cancer removal through concealed incisions for reduced scarring and faster recovery.",
        details: [
          "Guided by India's MIBS Consensus Statement (41 recommendations led by Dr. Yadav).",
          "Concealed incision placement offers superior cosmetic outcomes without compromising oncologic safety.",
        ],
      },
      {
        id: "breast-microwave-ablation",
        title: "Microwave Ablation of Breast Lumps",
        summary:
          "Non-surgical thermal ablation option for select benign breast lumps under imaging guidance.",
        details: [
          "Minimally invasive outpatient-compatible technique using controlled thermal energy.",
          "Avoids open surgical incisions for appropriately selected benign lesions.",
        ],
      },
    ],
  },
  {
    id: "thyroid",
    slug: "thyroid",
    title: "Thyroid Care & Scarless Surgery",
    shortTitle: "Thyroid Care",
    tagline: "Concealed incisions & precision nerve preservation",
    description:
      "Specialized surgical and non-surgical management of benign thyroid nodules, goiters, and primary or advanced thyroid cancers, including scarless endoscopic approaches.",
    iconName: "thyroid",
    accentColor: "teal",
    image: "/images/clinic/thyroid-care.jpg",
    imageAlt: "Thyroid cancer diagnosis, care, and scarless endoscopic surgery",
    href: "/services/thyroid",
    procedures: [
      {
        id: "scarless-thyroid",
        title: "Scarless Endoscopic Thyroid Surgery",
        summary:
          "Concealed endoscopic incision techniques (such as vestibular/remote-access approaches) leaving no visible neck scar.",
        details: [
          "High-definition magnified visualization protects the recurrent laryngeal nerves and parathyroid glands.",
          "Eliminates visible neck scarring while achieving complete thyroid resection.",
        ],
      },
      {
        id: "thyroid-ablation",
        title: "Microwave Ablation for Thyroid Nodules",
        summary:
          "Targeted thermal ablation of benign thyroid nodules without open surgery.",
        details: [
          "Preserves surrounding healthy thyroid function and avoids lifelong hormone replacement in benign cases.",
          "Short recovery time with minimal discomfort.",
        ],
      },
      {
        id: "thyroid-cancer",
        title: "Primary & Advanced Thyroid Cancer Treatment",
        summary:
          "Targeted surgical management of differentiated, medullary, and complex thyroid malignancies.",
        details: [
          "Includes total thyroidectomy, central and lateral neck lymph node dissections, and short-stay surgical protocols where appropriate.",
        ],
      },
    ],
  },
  {
    id: "parathyroid",
    slug: "parathyroid",
    title: "Parathyroid & Metabolic Bone Health",
    shortTitle: "Parathyroid & Bone",
    tagline: "Targeted relief for calcium & bone disorders",
    description:
      "Expert diagnostic evaluation and surgical management of parathyroid disorders, elevated blood calcium (hypercalcaemia), and metabolic bone deficits.",
    iconName: "bone",
    accentColor: "blue",
    image: "/images/clinic/scarless-surgery.jpg",
    imageAlt: "Comparison of open versus scarless parathyroid and neck surgery",
    href: "/services/parathyroid",
    procedures: [
      {
        id: "parathyroid-treatment",
        title: "Parathyroid Treatment & Focused Parathyroidectomy",
        summary:
          "Surgical removal and management of abnormal parathyroid glands causing primary hyperparathyroidism.",
        details: [
          "Precision localization and gland preservation to restore normal calcium balance.",
        ],
      },
      {
        id: "hypercalcaemia",
        title: "Hypercalcaemia Evaluation & Management",
        summary:
          "Comprehensive clinical workup and treatment of elevated blood calcium levels.",
        details: [
          "Prevents long-term kidney stones, bone fragility, and systemic symptoms.",
        ],
      },
      {
        id: "poor-bone-mass",
        title: "Poor Bone Mass Evaluation",
        summary:
          "Assessment of metabolic bone loss and secondary osteoporosis linked to endocrine disorders.",
        details: [
          "Identifies reversible endocrine causes of low bone density and fractures.",
        ],
      },
    ],
  },
  {
    id: "endocrine",
    slug: "endocrine",
    title: "Adrenal & Complex Endocrine Surgery",
    shortTitle: "Endocrine Surgery",
    tagline: "Minimally invasive precision for complex glands",
    description:
      "Comprehensive diagnostic workup and minimally invasive surgical care for adrenal tumors, hormone-driven hypertension, neuroendocrine tumors, pancreas, thymus, and metabolic conditions.",
    iconName: "endocrine",
    accentColor: "gold",
    image: "/images/clinic/endocrine-care.jpg",
    imageAlt: "Adrenal and complex endocrine surgical care",
    href: "/services/endocrine",
    procedures: [
      {
        id: "secondary-hypertension",
        title: "Secondary Hypertension Evaluation",
        summary:
          "Diagnostic workup for hormone-driven hypertension (such as pheochromocytoma or Conn's syndrome).",
        details: [
          "Identifies surgically curable endocrine causes of resistant or early-onset high blood pressure.",
        ],
      },
      {
        id: "adrenal-surgery",
        title: "Adrenal Mass, Cancer & Laparoscopic / Retroperitoneoscopic Surgery",
        summary:
          "Minimally invasive retroperitoneal and laparoscopic adrenalectomies for benign and malignant suprarenal masses.",
        details: [
          "Retroperitoneoscopic approach accesses the adrenal gland directly from the back without entering the abdominal cavity.",
          "Results in reduced post-operative pain and faster recovery.",
        ],
      },
      {
        id: "neuroendocrine",
        title: "Neuroendocrine Tumour (NET) Treatment",
        summary:
          "Specialized surgical resection and multidisciplinary coordination for neuroendocrine neoplasms.",
        details: [
          "Tailored management of functional and non-functional neuroendocrine tumors.",
        ],
      },
      {
        id: "pancreas-thymus-obesity",
        title: "Pancreas, Thymus & Obesity/Weight Loss Surgery",
        summary:
          "Surgical management of pancreatic lesions, thymic tumors, and bariatric/metabolic procedures.",
        details: [
          "Evidence-based surgical interventions for complex endocrine and metabolic conditions.",
        ],
      },
    ],
  },
];
