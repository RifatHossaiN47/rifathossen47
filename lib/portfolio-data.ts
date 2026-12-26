// Centralized Portfolio Data & Configuration Hub (v2.1 — Visual Proof & Verifiable Credentials Edition)
// Canonical Single Source of Truth for Md. Rifat Hossen's engineering portfolio, research, and ventures.

export interface SectionConfigItem {
  enabled: boolean;
  title: string;
  navLabel: string;
  id: string;
}

export interface NavRouteItem {
  label: string;
  href: string;
}

export interface SiteConfig {
  navItems: NavRouteItem[];
  sections: {
    hero: SectionConfigItem;
    experience: SectionConfigItem;
    projects: SectionConfigItem;
    publications: SectionConfigItem;
    skills: SectionConfigItem;
    credentials: SectionConfigItem;
    creative: SectionConfigItem;
    contact: SectionConfigItem;
  };
  personal: {
    name: string;
    romanizedName: string;
    headline: string;
    titles: string[];
    shortPitch: string;
    bio: string;
    summary: string;
    email: string;
    academicEmail: string;
    location: string;
    cvUrl: string;
    telemetry: { value: string; label: string; detail: string }[];
    social: {
      github: string;
      linkedin: string;
      scholar: string;
      researchgate: string;
      orcid: string;
      youtube: string;
      facebook: string;
      reveken: string;
    };
  };
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  badge: string;
  company: string;
  location: string;
  type: "Venture" | "Startup" | "Industrial Attachment" | "Research";
  period: string;
  description: string;
  highlights: string[];
  techStack: string[];
  logo?: string;
  logoAlt?: string;
  website?: string;
  projectUrl?: string;
  projectLabel?: string;
  verifyUrl?: string;
  verifyLabel?: string;
}

export type PublicationDomain = "NLP" | "Vision & XAI" | "Multimodal" | "Poster";

export interface PublicationItem {
  id: string;
  code: string;
  title: string;
  authors: string;
  roleBadge: string;
  publisher: "Springer Nature" | "IEEE" | "ResearchGate";
  venue: string;
  venueType: "Q2 Journal" | "Conference" | "Book Series" | "Poster";
  year: string;
  domain: PublicationDomain;
  doi: string;
  paperUrl: string;
  arxivUrl?: string;
  codeUrl?: string;
  demoUrl?: string;
  metrics: string[];
  dataset: string;
  summary: string;
  bibtex: string;
  featured: boolean;
}

export type ProjectCategory = "Full-Stack" | "AI & ML" | "Mobile & IoT";

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  tier: "flagship" | "archive";
  status: string;
  category: ProjectCategory;
  image: string;
  imageBg?: "light" | "dark";
  logo?: string;
  iconKey?: "bus" | "food" | "fruit" | "monitor" | "mail" | "film";
  description: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
  tech: string[];
  featured: boolean;
  links: {
    live?: string;
    api?: string;
    github?: string;
    githubFrontend?: string;
    githubBackend?: string;
    download?: string;
    figma?: string;
    demo?: string;
  };
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface CompetitiveProgrammingPlatform {
  name: string;
  username: string;
  profileUrl: string;
  badge: string;
  logo: string;
  logoAlt: string;
  stats: { label: string; value: string }[];
}

export interface EducationItem {
  index: string;
  monogram: string;
  logo: string;
  logoAlt: string;
  degree: string;
  institution: string;
  duration: string;
  location: string;
  gradeBadge: string;
  details: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  year: string;
  score?: string;
  verifyId?: string;
  verifyUrl: string;
  logo?: string;
  logoAlt?: string;
  featured?: boolean;
  category: "Development" | "Programming" | "Data & AI" | "Conferences";
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  badge: string;
  logo?: string;
  logoAlt?: string;
  description: string;
  highlights: string[];
  verifyUrl?: string;
  verifyLabel?: string;
}

export interface YouTubeVideoItem {
  id: string;
  title: string;
  banglaTitle?: string;
  location: string;
  year: string;
  youtubeId: string;
  thumbnailUrl?: string;
  duration: string;
  description: string;
  url: string;
}

export interface DesignWorkItem {
  title: string;
  category: string;
  clientOrContext: string;
  tools: string;
  image: string;
  sourceUrl: string;
  description: string;
}

export interface DesignCategoryItem {
  name: string;
  folder: string;
  description: string;
  highlights: string;
  url: string;
}

export interface CreativeData {
  youtube: {
    channelName: string;
    channelHandle: string;
    channelUrl: string;
    focus: string;
    description: string;
    categories: string[];
    featuredVideos: YouTubeVideoItem[];
    skills: { name: string; tools: string }[];
  };
  design: {
    description: string;
    tools: string[];
    githubUrl: string;
    featuredWorks: DesignWorkItem[];
    categories: DesignCategoryItem[];
  };
  hobbies: {
    title: string;
    subtitle: string;
    iconKey: "chess" | "compass";
    description: string;
    highlights: { label: string; value: string }[];
    link: string;
    linkText: string;
  }[];
}

export const CERTIFICATIONS_REPO_URL =
  "https://github.com/RifatHossaiN47/professional-certifications";

const CERTS_BLOB_BASE = `${CERTIFICATIONS_REPO_URL}/blob/main`;
const DESIGN_REPO_URL = "https://github.com/RifatHossaiN47/Graphic-Design";

export interface CorePillarItem {
  id: string;
  title: string;
  accent: "blue" | "violet" | "teal";
  metric: string;
  description: string;
  skills: string[];
}

export const corePillars: CorePillarItem[] = [
  {
    id: "systems",
    title: "Web & Product Engineering",
    accent: "blue",
    metric: "4 Live Products",
    description:
      "Building clean, fast web apps, study platforms, and secure document tools that people actually use every day.",
    skills: ["Next.js 16", "TypeScript", "React 19", "Firebase", "Cloudflare Workers"],
  },
  {
    id: "research",
    title: "Applied AI & Research",
    accent: "violet",
    metric: "6 Published Papers",
    description:
      "Working on Bengali NLP, computer vision, and explainable AI—with six peer-reviewed papers in Springer Nature and IEEE.",
    skills: ["PyTorch", "BanglaBERT", "Grad-CAM XAI", "SHAP", "Gemini API"],
  },
  {
    id: "iot-dsa",
    title: "Mobile Apps, IoT & DSA",
    accent: "teal",
    metric: "834+ Users · 500+ DSA",
    description:
      "Connecting ESP32 GPS hardware to Android apps and backing everything with solid data structures and algorithms.",
    skills: ["React Native", "Expo", "ESP32 / MQTT", "C++ & DSA", "PostgreSQL"],
  },
];

export interface InstitutionBadgeItem {
  id: string;
  name: string;
  role: string;
  logo: string;
  logoAlt: string;
  logoClass?: string;
  href?: string;
}

export const institutionStrip: InstitutionBadgeItem[] = [
  {
    id: "cuet",
    name: "CUET",
    role: "B.Sc. in CSE",
    logo: "/logos/cuet-logo.svg",
    logoAlt: "CUET Official Crest",
    href: "/experience#education",
  },
  {
    id: "dhaka-college",
    name: "Dhaka College",
    role: "HSC · Science",
    logo: "/logos/dhaka-college-logo.svg",
    logoAlt: "Dhaka College Official Seal",
    href: "/experience#education",
  },
  {
    id: "shksc",
    name: "SHKSC",
    role: "SSC · Science",
    logo: "/logos/shksc-logo.webp",
    logoAlt: "Shamsul Hoque Khan School & College Official Crest",
    href: "/experience#education",
  },
  {
    id: "springer",
    name: "Springer Nature",
    role: "Q2 Journal Author",
    logo: "/logos/springer-nature-logo.svg",
    logoAlt: "Springer Nature Logo",
    logoClass: "w-16 h-6",
    href: "/research",
  },
  {
    id: "ieee",
    name: "IEEE",
    role: "Conference Author",
    logo: "/logos/ieee-logo.svg",
    logoAlt: "IEEE Official Logo",
    logoClass: "w-12 h-7",
    href: "/research",
  },
  {
    id: "reveken",
    name: "REVEKEN",
    role: "Founder",
    logo: "/logos/reveken-crest-black.svg",
    logoAlt: "The REVEKEN Crest",
    href: "/experience#experience",
  },
  {
    id: "krems",
    name: "KREMS · ITBI",
    role: "Co-Founder",
    logo: "/logos/krems-logo.webp",
    logoAlt: "KREMS Technologies Logo",
    href: "/experience#experience",
  },
];

export interface LifeMilestoneItem {
  year: string;
  emoji: string;
  logo: string;
  logoAlt: string;
  title: string;
  place: string;
  summary: string;
}

export const lifeMilestones: LifeMilestoneItem[] = [
  {
    year: "2018",
    emoji: "🎓",
    logo: "/logos/shksc-logo.webp",
    logoAlt: "SHKSC Official Crest",
    title: "School Years",
    place: "Shamsul Hoque Khan School & College",
    summary: "Built a strong base in math and science along with the discipline to study consistently.",
  },
  {
    year: "2020",
    emoji: "🏛️",
    logo: "/logos/dhaka-college-logo.svg",
    logoAlt: "Dhaka College Official Seal",
    title: "Dhaka College",
    place: "HSC · Science",
    summary: "Two formative years in Dhaka before earning a place in computer science & engineering.",
  },
  {
    year: "2022–26",
    emoji: "💻",
    logo: "/logos/cuet-logo.svg",
    logoAlt: "CUET Official Crest",
    title: "University & Building",
    place: "B.Sc. in CSE, CUET",
    summary: "Solved 500+ coding problems, served as DCAC General Secretary, and built MyCUETBus for 834+ students.",
  },
  {
    year: "2025",
    emoji: "📄",
    logo: "/logos/ieee-logo.svg",
    logoAlt: "IEEE Official Logo",
    title: "Research & KREMS",
    place: "IEEE, Springer & CUET ITBI",
    summary: "Published five international AI papers and won the CUET ITBI Startup Pitch Grant with our team.",
  },
  {
    year: "2026",
    emoji: "🚀",
    logo: "/logos/reveken-crest-black.svg",
    logoAlt: "The REVEKEN Crest",
    title: "Q2 Journal & REVEKEN",
    place: "Springer Q2 & Live Products",
    summary: "Published in SN Computer Science (Q2) and launched Shonkolpo, Biddankur, and CXR-Sentinel.",
  },
];

// ==========================================
// 1. MASTER SITE CONFIGURATION
// ==========================================
export const siteConfig: SiteConfig = {
  navItems: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "Research", href: "/research" },
    { label: "Experience", href: "/experience" },
    { label: "Blog", href: "/blog" },
    { label: "Studio", href: "/studio" },
    { label: "Contact", href: "/contact" },
  ],
  sections: {
    hero: { enabled: true, title: "Overview", navLabel: "Home", id: "overview" },
    experience: { enabled: true, title: "Experience", navLabel: "Experience", id: "experience" },
    projects: { enabled: true, title: "Projects", navLabel: "Projects", id: "projects" },
    publications: { enabled: true, title: "Research", navLabel: "Research", id: "research" },
    skills: { enabled: true, title: "Skills", navLabel: "Skills", id: "skills" },
    credentials: { enabled: true, title: "Credentials", navLabel: "Credentials", id: "credentials" },
    creative: { enabled: true, title: "Studio", navLabel: "Studio", id: "studio" },
    contact: { enabled: true, title: "Contact", navLabel: "Contact", id: "contact" },
  },
  personal: {
    name: "Md. Rifat Hossen",
    romanizedName: "Md. Rifat Hossen",
    headline: "Software Engineer · AI Researcher · Founder of REVEKEN",
    titles: [
      "Software Engineer",
      "AI Researcher (Springer Nature & IEEE)",
      "Founder of REVEKEN",
    ],
    shortPitch:
      "I'm a software engineer, AI researcher, and founder of REVEKEN based in Dhaka. I enjoy building fast, practical software—from campus transit and study apps to explainable medical AI—and exploring Bangladesh's hills with a camera whenever I step away from the screen.",
    bio: "Software engineer and AI researcher based in Dhaka building practical web apps, mobile GPS transit tools, and explainable deep learning projects.",
    summary:
      "Co-author of 6 peer-reviewed papers in Springer Nature and IEEE across Bengali NLP, computer vision, and explainable AI.",
    email: "rifat8851@gmail.com",
    academicEmail: "u2004129@student.cuet.ac.bd",
    location: "Dhaka, Bangladesh",
    cvUrl: "/Rifat_Hossen_CV.pdf",
    telemetry: [
      { value: "06", label: "Published Papers", detail: "Springer Nature Q2 & IEEE" },
      { value: "834+", label: "Active App Users", detail: "MyCUETBus Campus App" },
      { value: "04", label: "Live Products", detail: "Web, Mobile IoT & Clinical AI" },
      { value: "500+", label: "Problems Solved", detail: "CF · LeetCode · CodeChef" },
    ],
    social: {
      github: "https://github.com/RifatHossaiN47",
      linkedin: "https://linkedin.com/in/rifathossain47",
      scholar: "https://scholar.google.com/citations?user=kJRow6AAAAAJ&hl=en",
      researchgate: "https://www.researchgate.net/profile/Md-Rifat-Hossen-3",
      orcid: "https://orcid.org/0009-0004-7835-3794",
      youtube: "https://youtube.com/@RifatHossaiNBro",
      facebook: "https://www.facebook.com/rifathossain4777",
      reveken: "https://reveken.web.app",
    },
  },
};

// ==========================================
// 2. VENTURES & ENGINEERING EXPERIENCE
// ==========================================
export const experiences: ExperienceItem[] = [
  {
    id: "reveken",
    index: "01",
    role: "Founder & Lead Engineer",
    badge: "Independent Venture",
    company: "REVEKEN",
    location: "Dhaka, Bangladesh",
    type: "Venture",
    period: "2026 – Present",
    logo: "/logos/reveken-crest-black.svg",
    logoAlt: "The REVEKEN Crest — Boundless Wings",
    description:
      "My independent software studio and research initiative focused on clean, fast study platforms, practical healthcare AI demos, and everyday web tools.",
    highlights: [
      "Built and launched four live products—Shonkolpo, Biddankur, MyCUETBus, and CXR-Sentinel—hosted cleanly on zero-cost static & edge infrastructure.",
      "Designed REVEKEN's custom vector brand system and product guidelines from scratch.",
      "Set up Cloudflare Worker document protection, Firebase security rules, and accessible UI standards across builds.",
    ],
    techStack: ["Next.js 16", "TypeScript", "React 19", "Cloudflare Workers", "Firebase", "Applied AI"],
    website: "https://reveken.web.app",
    projectUrl: "https://shonkolpo.web.app",
    projectLabel: "Flagship: Shonkolpo OS",
  },
  {
    id: "krems",
    index: "02",
    role: "Co-Founder & Technical Lead",
    badge: "CUET ITBI Incubator",
    company: "KREMS Technologies",
    location: "CUET IT Business Incubator · Level-3",
    type: "Startup",
    period: "2025 – Present",
    logo: "/logos/krems-logo.webp",
    logoAlt: "KREMS Technologies Logo",
    description:
      "Co-founded a university-incubated AI software startup at CUET IT Business Incubator (Level-3), directing full-stack architecture and delivery across a 5-engineer team.",
    highlights: [
      "Delivered client software platforms including HealthPort (AI healthcare workflow) and RChatbot (RAG assistant).",
      "Led system scalability, database schema architecture, and production code reviews across web and AI pipelines.",
      "Awarded CUET ITBI Startup Pitch Fest 2026 Level-3 Grant and official incubator office space.",
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "Python", "RAG", "MongoDB"],
    website: "https://krems.vercel.app",
    verifyUrl: `${CERTS_BLOB_BASE}/05_Leadership_and_Competitions/ITBI-Incubation-Offer-Letter-2026.pdf`,
    verifyLabel: "ITBI Offer Letter (PDF)",
  },
  {
    id: "w3eden",
    index: "03",
    role: "Full-Stack Web Developer",
    badge: "Industrial Attachment",
    company: "W3 Eden",
    location: "Chattogram, Bangladesh",
    type: "Industrial Attachment",
    period: "2024 · Intensive",
    logo: "/logos/w3eden-logo.webp",
    logoAlt: "W3 Eden Official Logo",
    description:
      "Completed an intensive production engineering attachment building MERN-stack applications with role-based JWT security and payment integration.",
    highlights: [
      "Architected CUET FoodExpress end-to-end with React, Express.js, MongoDB aggregation pipelines, and Stripe Checkout.",
      "Implemented Firebase authentication paired with dual server middleware guards for customer and kitchen admin roles.",
    ],
    techStack: ["React 18", "Node.js", "Express.js", "MongoDB", "Stripe", "Firebase"],
    website: "https://w3eden.com/",
    projectUrl: "https://cuet-foodexpress-w3.web.app",
    projectLabel: "CUET FoodExpress",
  },
];

// ==========================================
// 3. PEER-REVIEWED PUBLICATIONS & RESEARCH
// ==========================================
export const publications: PublicationItem[] = [
  {
    id: "banglasentnet-journal",
    code: "J1",
    title:
      "BanglaSentNet: An Explainable Hybrid Deep Learning Framework for Multi-Aspect Sentiment Analysis with Cross-Domain Transfer Learning",
    authors: "Ariful Islam, Md Rifat Hossen, Tanvir Mahmud",
    roleBadge: "Co-Author · Scopus Q2 Journal",
    publisher: "Springer Nature",
    venue: "SN Computer Science, Vol. 7, Issue 5, Article 446",
    venueType: "Q2 Journal",
    year: "2026",
    domain: "NLP",
    doi: "10.1007/s42979-026-05053-x",
    paperUrl: "https://doi.org/10.1007/s42979-026-05053-x",
    codeUrl: "https://github.com/RifatHossaiN47/journal-banglasentnet",
    metrics: ["85.0% Accuracy", "0.880 Weighted F1", "23.2 ms GPU Latency", "9.4/10 XAI Score"],
    dataset: "8,755 Annotated Bengali Reviews",
    summary:
      "Dynamic length-adaptive ensemble uniting LSTM, BiLSTM, GRU, and BanglaBERT across 8,755 manually annotated Bengali e-commerce reviews with SHAP explainability and 90–95% few-shot cross-domain recovery.",
    bibtex: `@article{islam2026banglasentnet,
  author    = {Islam, Ariful and Hossen, Md Rifat and Mahmud, Tanvir},
  title     = {BanglaSentNet: An Explainable Hybrid Deep Learning Framework for Multi-Aspect Sentiment Analysis with Cross-Domain Transfer Learning},
  journal   = {SN Computer Science},
  volume    = {7},
  number    = {5},
  pages     = {446},
  year      = {2026},
  publisher = {Springer Nature},
  doi       = {10.1007/s42979-026-05053-x}
}`,
    featured: true,
  },
  {
    id: "semiconductor-wafer",
    code: "C1",
    title:
      "Advancing Semiconductor Fabrication: A CNN-Based Wafer Defect Detection with XAI Insights",
    authors: "Md Rifat Hossen, Md Nahian Abdullah",
    roleBadge: "First Author",
    publisher: "IEEE",
    venue: "4th IEEE International Conference on Electrical, Computer and Communication Engineering (ECCE 2025), pp. 1–6",
    venueType: "Conference",
    year: "2025",
    domain: "Vision & XAI",
    doi: "10.1109/ECCE64574.2025.11013292",
    paperUrl: "https://doi.org/10.1109/ECCE64574.2025.11013292",
    codeUrl: "https://github.com/RifatHossaiN47/conference_semiconductor",
    metrics: ["94.08% Accuracy", "0.9405 Macro F1", "811,457 Wafer Maps", "9 Defect Classes"],
    dataset: "WM-811K Fab Benchmark",
    summary:
      "Deep convolutional architecture benchmarked on WM-811K semiconductor wafer maps with layer-wise Grad-CAM visual attribution validating microscopic fabrication defect signatures.",
    bibtex: `@inproceedings{hossen2025wafer,
  author    = {Hossen, Md Rifat and Abdullah, Md Nahian},
  title     = {Advancing Semiconductor Fabrication: A CNN-Based Wafer Defect Detection with XAI Insights},
  booktitle = {2025 International Conference on Electrical, Computer and Communication Engineering (ECCE)},
  pages     = {1--6},
  year      = {2025},
  publisher = {IEEE},
  doi       = {10.1109/ECCE64574.2025.11013292}
}`,
    featured: true,
  },
  {
    id: "fruit-freshness-xai",
    code: "C2",
    title:
      "A Multi Task Deep Learning Model for Fruit Detection and Freshness Classification with GradCAM Explainability",
    authors: "Md Rifat Hossen, Md Nahian Abdullah, MD Nahin Farhan, Nino Chakma, Denesh Barua Pantho",
    roleBadge: "First Author",
    publisher: "IEEE",
    venue: "28th IEEE International Conference on Computer and Information Technology (ICCIT 2025), pp. 347–352",
    venueType: "Conference",
    year: "2025",
    domain: "Vision & XAI",
    doi: "10.1109/ICCIT68739.2025.11491294",
    paperUrl: "https://doi.org/10.1109/ICCIT68739.2025.11491294",
    codeUrl: "https://github.com/RifatHossaiN47/conference-fruit-freshness-xai",
    demoUrl: "https://huggingface.co/spaces/nahinfarhan/fruit-classifier",
    metrics: ["99.64% Variety Acc", "97.27% Freshness Acc", "30,357 Images", "0.998 ROC-AUC"],
    dataset: "30,357 Fruit Images",
    summary:
      "Single-forward-pass multi-task ResNet152V2 network outperforming DenseNet121 and Vision Transformer baselines with dual-head Grad-CAM feature disentanglement for automated quality inspection.",
    bibtex: `@inproceedings{hossen2025fruit,
  author    = {Hossen, Md Rifat and Abdullah, Md Nahian and Farhan, MD Nahin and Chakma, Nino and Pantho, Denesh Barua},
  title     = {A Multi Task Deep Learning Model for Fruit Detection and Freshness Classification with GradCAM Explainability},
  booktitle = {2025 28th International Conference on Computer and Information Technology (ICCIT)},
  pages     = {347--352},
  year      = {2025},
  publisher = {IEEE},
  doi       = {10.1109/ICCIT68739.2025.11491294}
}`,
    featured: true,
  },
  {
    id: "bangla-aste",
    code: "C3",
    title:
      "BanglaASTE: A Novel Framework for Aspect-Sentiment-Opinion Extraction in Bangla E-Commerce Reviews Using Ensemble Deep Learning",
    authors: "Ariful Islam, Md Rifat Hossen, Abir Ahmed, B M Taslimul Haque",
    roleBadge: "Corresponding Author",
    publisher: "IEEE",
    venue: "IEEE SPICSCON 2025, pp. 738–743",
    venueType: "Conference",
    year: "2025",
    domain: "NLP",
    doi: "10.1109/SPICSCON69221.2025.11504105",
    paperUrl: "https://doi.org/10.1109/SPICSCON69221.2025.11504105",
    codeUrl: "https://github.com/RifatHossaiN47/conference_BanglaASTE",
    metrics: ["89.9% Sentiment Acc", "85.3% Triplet F1", "7,694 Triplets"],
    dataset: "3,345 Daraz & Rokomari Reviews",
    summary:
      "Four-stage Bengali Aspect-Sentiment Triplet Extraction pipeline pairing BanglaBERT contextual representations, CRF span tagging, syntactic dependency graphs, and XGBoost polarity classification.",
    bibtex: `@inproceedings{islam2025banglaaste,
  author    = {Islam, Ariful and Hossen, Md Rifat and Ahmed, Abir and Haque, B M Taslimul},
  title     = {BanglaASTE: A Novel Framework for Aspect-Sentiment-Opinion Extraction in Bangla E-commerce Reviews Using Ensemble Deep Learning},
  booktitle = {2025 IEEE International Conference on Signal Processing, Information, Communication and Systems (SPICSCON)},
  pages     = {738--743},
  year      = {2025},
  publisher = {IEEE},
  doi       = {10.1109/SPICSCON69221.2025.11504105}
}`,
    featured: true,
  },
  {
    id: "bangla-mm-disaster",
    code: "C4",
    title:
      "BanglaMM-Disaster: A Multimodal Transformer-Based Deep Learning Framework for Multiclass Disaster Classification in Bangla",
    authors: "Ariful Islam, Md Rifat Hossen, Md. Mahmudul Arif, Abdullah Al Noman, Md Arifur Rahman",
    roleBadge: "Co-Author · 3MT Finalist",
    publisher: "IEEE",
    venue: "IEEE SPICSCON 2025, pp. 189–194",
    venueType: "Conference",
    year: "2025",
    domain: "Multimodal",
    doi: "10.1109/SPICSCON69221.2025.11504189",
    paperUrl: "https://doi.org/10.1109/SPICSCON69221.2025.11504189",
    arxivUrl: "https://arxiv.org/abs/2511.21364",
    codeUrl: "https://github.com/RifatHossaiN47/conference_BanglaMM-Disaster",
    metrics: ["83.76% Accuracy", "+16.91% vs Unimodal", "5,037 Samples", "9 Disaster Classes"],
    dataset: "5,037 Multimodal Social Posts",
    summary:
      "Early-fusion multimodal architecture joining BanglaBERT linguistic representations with ResNet50 visual features for rapid multiclass crisis triage in low-resource Bengali feeds.",
    bibtex: `@inproceedings{islam2025banglamm,
  author    = {Islam, Ariful and Hossen, Md Rifat and Arif, Md. Mahmudul and Noman, Abdullah Al and Rahman, Md Arifur},
  title     = {BanglaMM-Disaster: A Multimodal Transformer-Based Deep Learning Framework for Multiclass Disaster Classification in Bangla},
  booktitle = {2025 IEEE International Conference on Signal Processing, Information, Communication and Systems (SPICSCON)},
  pages     = {189--194},
  year      = {2025},
  publisher = {IEEE},
  doi       = {10.1109/SPICSCON69221.2025.11504189}
}`,
    featured: true,
  },
  {
    id: "banglasentnet-conference",
    code: "C5",
    title:
      "BanglaSentNet: A Hybrid Deep Learning Framework for Multi-Aspect Sentiment Analysis in Bangla E-Commerce Reviews",
    authors: "Ariful Islam, Md Rifat Hossen",
    roleBadge: "Co-Author · Springer CCIS",
    publisher: "Springer Nature",
    venue: "ICDSAIA 2025, Springer CCIS Vol. 2682, pp. 283–300",
    venueType: "Book Series",
    year: "2025",
    domain: "NLP",
    doi: "10.1007/978-3-032-11352-8_20",
    paperUrl: "https://doi.org/10.1007/978-3-032-11352-8_20",
    codeUrl: "https://github.com/RifatHossaiN47/conference_BanglaSentNet",
    metrics: ["0.88 Weighted F1", "8,755 Reviews", "Dual-Embedding Fusion"],
    dataset: "8,755 Verified Bengali Reviews",
    summary:
      "Foundational dual-embedding architecture pairing static GloVe and FastText vectors with contextual BanglaBERT representations for commercial review intelligence.",
    bibtex: `@inproceedings{islam2025banglasentnet_ccis,
  author    = {Islam, Ariful and Hossen, Md Rifat},
  title     = {BanglaSentNet: A Hybrid Deep Learning Framework for Multi-Aspect Sentiment Analysis in Bangla E-Commerce Reviews},
  booktitle = {Data Science, AI and Applications},
  series    = {Communications in Computer and Information Science},
  volume    = {2682},
  pages     = {283--300},
  year      = {2025},
  publisher = {Springer Nature Switzerland},
  doi       = {10.1007/978-3-032-11352-8_20}
}`,
    featured: true,
  },
  {
    id: "evoting-poster",
    code: "P1",
    title: "E-Voting Systems: The Future of Secure & Transparent Elections",
    authors: "Md Rifat Hossen",
    roleBadge: "Lead Author · Research Poster",
    publisher: "ResearchGate",
    venue: "CUET CSE Academic Research Poster Showcase & Symposium",
    venueType: "Poster",
    year: "2024",
    domain: "Poster",
    doi: "10.13140/RG.2.2.12065.16483/1",
    paperUrl: "https://doi.org/10.13140/RG.2.2.12065.16483/1",
    codeUrl: "https://github.com/RifatHossaiN47/research-poster-collection",
    metrics: ["Blockchain Audit", "Homomorphic Tallying", "Verifiable Ballot"],
    dataset: "Decentralized Election Protocol Architectures",
    summary:
      "Architectural synthesis examining permissioned blockchain audit trails, homomorphic encryption, and biometric identity binding for end-to-end verifiable digital elections.",
    bibtex: `@misc{hossen2024evoting,
  author    = {Hossen, Md Rifat},
  title     = {E-Voting Systems: The Future of Secure & Transparent Elections},
  year      = {2024},
  publisher = {ResearchGate},
  doi       = {10.13140/RG.2.2.12065.16483/1}
}`,
    featured: false,
  },
];

// ==========================================
// 4. CURATED PROJECTS (4 FLAGSHIP + 6 ARCHIVE)
// ==========================================
export const projects: ProjectItem[] = [
  {
    id: "shonkolpo",
    index: "01",
    title: "Shonkolpo",
    subtitle: "Structured Examination & Knowledge Preparation OS",
    tier: "flagship",
    status: "LIVE · REVEKEN SYSTEMS",
    category: "Full-Stack",
    image: "/projects/shonkolpo.webp?v=2.2",
    logo: "/logos/shonkolpo-icon.svg",
    description:
      "A study and exam prep web app built for competitive exams in Bangladesh—bringing together native Bijoy 52 Bangla typing practice, Obsidian note revision, and timed MCQ mock tests.",
    highlights: [
      "Native Bijoy 52 typing engine supporting both Unicode and classic SutonnyMJ pre-kar input with word-aligned accuracy scoring.",
      "Dual-Vault Obsidian Markdown sync with KaTeX rendering and D1–D120 active-recall scheduling.",
      "Timed negative-marking MCQ simulator, mistake graduation bank, and interactive spreadsheet formula labs.",
    ],
    metrics: [
      { label: "Modules", value: "06 Integrated" },
      { label: "Typing Engine", value: "Bijoy 52 Native" },
      { label: "Architecture", value: "Local-First Edge" },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Firebase"],
    featured: true,
    links: {
      live: "https://shonkolpo.web.app",
    },
  },
  {
    id: "biddankur",
    index: "02",
    title: "Biddankur",
    subtitle: "Class 8–12 Science & ICT Academic Platform",
    tier: "flagship",
    status: "LIVE · REVEKEN SYSTEMS",
    category: "Full-Stack",
    image: "/projects/biddankur.webp?v=2.2",
    logo: "/logos/biddankur-icon.svg",
    description:
      "A clean bilingual learning platform for Class 8, SSC, and HSC Science & ICT students—with chapter libraries, watermarked PDF viewing through Cloudflare Workers, and an admin panel.",
    highlights: [
      "Protected PDF.js canvas reader backed by a Cloudflare Worker proxy with document-navigation blocking and dynamic watermarking.",
      "Structured curriculum library spanning Class 8, SSC, and HSC with Light, Sepia, and Dark reader presets.",
      "Zero-cost static CMS supporting granular class, subject, and individual student access grants.",
    ],
    metrics: [
      { label: "Curriculum", value: "Class 8–12" },
      { label: "Reader Engine", value: "Canvas PDF.js" },
      { label: "Edge Security", value: "CF Worker Proxy" },
    ],
    tech: ["Next.js", "React 19", "TypeScript", "PDF.js", "Cloudflare Workers", "Firebase"],
    featured: true,
    links: {
      live: "https://biddankur.web.app",
    },
  },
  {
    id: "mycuetbus",
    index: "03",
    title: "MyCUETBus",
    subtitle: "Real-Time IoT & Mobile Transit Telemetry Platform",
    tier: "flagship",
    status: "LIVE · 834+ USERS",
    category: "Mobile & IoT",
    image: "/projects/mycuetbus.webp",
    imageBg: "light",
    iconKey: "bus",
    description:
      "A live campus bus tracking app for CUET students that connects ESP32 GPS devices to a real-time Android map so students don't miss buses or wait in the dark.",
    highlights: [
      "Adopted by 834+ verified CUET students via institutional email onboarding.",
      "Custom native Android ABI build optimization reduced release APK size by 60%.",
      "Hardware-to-cloud MQTT telemetry bridge streams live coordinates with sub-2-second map updates.",
    ],
    metrics: [
      { label: "Active Base", value: "834+ Verified" },
      { label: "Sync Latency", value: "< 2 Seconds" },
      { label: "Binary Size", value: "-60% Optimized" },
    ],
    tech: ["React Native", "Expo Router", "Mapbox GL", "MQTT / ESP32", "Firebase"],
    featured: true,
    links: {
      live: "https://mycuetbus.web.app/",
      download: "https://github.com/RifatHossaiN47/MyCUETBus/releases/download/v5.0.0/MyCUETBusV5.apk",
      figma: "https://www.figma.com/design/vQ2w1PHp8utaXXKp5U1dHc/MyCUETBus-Design",
      github: "https://github.com/RifatHossaiN47/MyCUETBus",
    },
  },
  {
    id: "cxr-sentinel",
    index: "04",
    title: "CXR-Sentinel",
    subtitle: "Uncertainty-Aware Multimodal Clinical Radiology Triage",
    tier: "flagship",
    status: "LIVE · APPLIED AI",
    category: "AI & ML",
    image: "/projects/cxr-sentinel.webp?v=2.2",
    logo: "/logos/cxr-logo.webp",
    description:
      "An experimental chest X-ray screening tool that checks 14 lung conditions with RAD-DINO and Gemini, and automatically flags uncertain scans for a human doctor to review.",
    highlights: [
      "Dual uncertainty gating (< 0.35 composite score automated-ready vs. mandatory radiologist over-read).",
      "Pre-flight visual guardrail rejecting non-radiograph images before inference.",
      "Streaming structured impression synthesis paired with interpretable region-of-interest cues.",
    ],
    metrics: [
      { label: "Findings", value: "14 Pathologies" },
      { label: "Mean AUC", value: "0.988" },
      { label: "Safety Gate", value: "< 0.35 Entropy" },
    ],
    tech: ["Next.js 16", "TypeScript", "PyTorch", "RAD-DINO", "Gemini API", "Tailwind CSS"],
    featured: true,
    links: {
      live: "https://cxr-sentinal.vercel.app",
      github: "https://github.com/RifatHossaiN47/cxr-sentinal",
    },
  },
  {
    id: "cuet-foodexpress",
    index: "05",
    title: "CUET FoodExpress",
    subtitle: "Multi-Role Campus Cafeteria Ordering Platform",
    tier: "archive",
    status: "PRODUCTION ARCHIVE",
    category: "Full-Stack",
    image: "/projects/cuet-foodexpress.webp",
    logo: "/logos/w3eden-logo.webp",
    iconKey: "food",
    description:
      "End-to-end food ordering system built during industrial attachment at W3 Eden featuring Firebase auth, JWT-protected Express APIs, MongoDB revenue pipelines, and Stripe Checkout.",
    highlights: [
      "Dual middleware RBAC isolating customer cart flows from kitchen dispatch analytics.",
      "MongoDB aggregation pipelines compute daily category turnover and settlement logs.",
    ],
    metrics: [
      { label: "Payments", value: "Stripe Checkout" },
      { label: "Auth", value: "Firebase + JWT" },
      { label: "Database", value: "MongoDB Atlas" },
    ],
    tech: ["React 18", "Node.js", "Express.js", "MongoDB", "Stripe", "Firebase"],
    featured: false,
    links: {
      live: "https://cuet-foodexpress-w3.web.app",
      api: "https://cuet-foodexpress-server.vercel.app",
      githubFrontend: "https://github.com/RifatHossaiN47/cuet-foodexpress-frontend",
      githubBackend: "https://github.com/RifatHossaiN47/cuet-foodexpress-backend",
    },
  },
  {
    id: "fruit-classifier",
    index: "06",
    title: "Multi-Task Fruit & Freshness XAI",
    subtitle: "IEEE ICCIT 2025 First-Author System",
    tier: "archive",
    status: "PUBLISHED · IEEE",
    category: "AI & ML",
    image: "/projects/fruit-xai.webp?v=2.2",
    iconKey: "fruit",
    description:
      "Unified ResNet152V2 multi-task network performing simultaneous 9-class fruit recognition and freshness grading with dual-head Grad-CAM explainability on 30,357 images.",
    highlights: [
      "Attained 99.64% variety accuracy and 97.27% freshness accuracy (0.998 ROC-AUC).",
      "Deployed live interactive Hugging Face Space demo alongside open training scripts.",
    ],
    metrics: [
      { label: "Variety Acc", value: "99.64%" },
      { label: "Freshness Acc", value: "97.27%" },
      { label: "ROC-AUC", value: "0.998" },
    ],
    tech: ["Python", "TensorFlow", "ResNet152V2", "Grad-CAM", "Hugging Face"],
    featured: false,
    links: {
      live: "https://huggingface.co/spaces/nahinfarhan/fruit-classifier",
      github: "https://github.com/RifatHossaiN47/conference-fruit-freshness-xai",
    },
  },
  {
    id: "krems-portal",
    index: "07",
    title: "KREMS Technologies Platform",
    subtitle: "AI Agency & Incubator Web Presence",
    tier: "archive",
    status: "LIVE",
    category: "Full-Stack",
    image: "/projects/krems-portal.webp",
    logo: "/logos/krems-logo.webp",
    description:
      "Corporate Next.js platform engineered for KREMS Technologies at CUET ITBI Level-3 showcasing RAG automation pipelines, client delivery workflows, and EmailJS lead intake.",
    highlights: [
      "Static App Router delivery with strict TypeScript data schemas and responsive grid layout.",
    ],
    metrics: [
      { label: "Stack", value: "Next.js 16" },
      { label: "Incubator", value: "CUET ITBI L3" },
    ],
    tech: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "EmailJS"],
    featured: false,
    links: {
      live: "https://krems.vercel.app/",
      github: "https://github.com/RifatHossaiN47/krems",
    },
  },
  {
    id: "siyam-it-center",
    index: "08",
    title: "Siyam IT Center",
    subtitle: "Multilingual Agency Web Platform",
    tier: "archive",
    status: "CLIENT DELIVERY",
    category: "Full-Stack",
    image: "/projects/siyam-it.webp?v=2.2",
    iconKey: "monitor",
    description:
      "Production multilingual IT services site engineered with Next.js App Router, clean component abstractions, and edge CI/CD deployment.",
    highlights: [
      "Structured bilingual service catalog with mobile-first navigation and fast static delivery.",
    ],
    metrics: [
      { label: "Framework", value: "Next.js App Router" },
      { label: "Deployment", value: "Edge CI/CD" },
    ],
    tech: ["Next.js", "React 19", "TypeScript", "Tailwind CSS"],
    featured: false,
    links: {
      live: "https://siyamitcenter.vercel.app",
      github: "https://github.com/RifatHossaiN47/siyam-it-center",
    },
  },
  {
    id: "email-spam-classifier",
    index: "09",
    title: "Email & SMS Spam Classifier",
    subtitle: "Low-Latency NLP Filtering Pipeline",
    tier: "archive",
    status: "LIVE DEMO",
    category: "AI & ML",
    image: "/projects/email-spam.webp",
    iconKey: "mail",
    description:
      "Multinomial Naive Bayes and TF-IDF classification pipeline engineered for zero false-positive spam detection across SMS and email inputs.",
    highlights: [
      "Achieved 100% precision on spam evaluation split with sub-millisecond inference latency.",
    ],
    metrics: [
      { label: "Spam Precision", value: "100%" },
      { label: "Vectorizer", value: "TF-IDF + NLTK" },
    ],
    tech: ["Python", "Scikit-learn", "NLTK", "Streamlit", "Render"],
    featured: false,
    links: {
      live: "https://email-spam-classifier-ml-model.onrender.com/",
      github: "https://github.com/RifatHossaiN47/Email-Spam-Classifier-ML-Model",
    },
  },
  {
    id: "movie-recommendation",
    index: "10",
    title: "Movie Recommendation Engine",
    subtitle: "5,000-D Vector Cosine Similarity Search",
    tier: "archive",
    status: "LIVE DEMO",
    category: "AI & ML",
    image: "/projects/movie-recommender.webp",
    iconKey: "film",
    description:
      "Content-based retrieval engine indexing TMDB 5,000 film metadata into a 5,000-dimensional stem-normalized feature matrix for instant nearest-neighbor lookup.",
    highlights: [
      "Computes top-5 cosine similarity recommendations across cast, crew, keywords, and genres.",
    ],
    metrics: [
      { label: "Corpus", value: "5,000 Films" },
      { label: "Similarity", value: "Cosine Vector" },
    ],
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "Streamlit"],
    featured: false,
    links: {
      live: "https://movie-recommendation-rh47.streamlit.app/",
      github: "https://github.com/RifatHossaiN47/ML-Movie-Recommendation-System",
    },
  },
];

// ==========================================
// 5. SKILLS & COMPETITIVE PROGRAMMING
// ==========================================
export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    skills: ["TypeScript", "JavaScript", "Python", "C++", "C", "Java", "SQL", "Bash"],
  },
  {
    title: "Web, Mobile & Edge",
    skills: ["Next.js 16", "React 19", "React Native", "Expo Router", "Tailwind CSS", "Cloudflare Workers"],
  },
  {
    title: "Backend & Data",
    skills: ["Node.js", "Express.js", "Spring Boot", "PostgreSQL / MySQL", "MongoDB", "Firestore", "MQTT"],
  },
  {
    title: "AI, Vision & NLP",
    skills: ["PyTorch", "TensorFlow", "Scikit-learn", "BanglaBERT", "Grad-CAM XAI", "SHAP", "Gemini API"],
  },
];

export const competitiveProgrammingPlatforms: CompetitiveProgrammingPlatform[] = [
  {
    name: "Codeforces",
    username: "@RifatHossain47",
    profileUrl: "https://codeforces.com/profile/RifatHossain47",
    badge: "Max Rating 1350",
    logo: "/logos/codeforces-logo.svg",
    logoAlt: "Codeforces Logo",
    stats: [
      { label: "Solved", value: "180+" },
      { label: "Contests", value: "25+" },
    ],
  },
  {
    name: "LeetCode",
    username: "@RifatHossain47",
    profileUrl: "https://leetcode.com/u/RifatHossain47/",
    badge: "Algorithms & DSA",
    logo: "/logos/leetcode-logo.svg",
    logoAlt: "LeetCode Logo",
    stats: [
      { label: "Solved", value: "150+" },
      { label: "Mix", value: "65E / 70M / 15H" },
    ],
  },
  {
    name: "CodeChef",
    username: "@rifathossain47",
    profileUrl: "https://www.codechef.com/users/rifathossain47",
    badge: "3-Star · Peak 1520",
    logo: "/logos/codechef-logo.svg",
    logoAlt: "CodeChef Logo",
    stats: [
      { label: "Solved", value: "120+" },
      { label: "Division", value: "3-Star" },
    ],
  },
];

export const problemSolvingTopics: string[] = [
  "Data Structures",
  "Graph Algorithms",
  "Dynamic Programming",
  "Greedy Algorithms",
  "Binary Search",
  "Tree Traversals",
  "Number Theory",
  "String Algorithms",
  "Divide & Conquer",
];

// ==========================================
// 6. EDUCATION, CERTIFICATIONS & LEADERSHIP
// ==========================================
export const educationList: EducationItem[] = [
  {
    index: "01",
    monogram: "CUET",
    logo: "/logos/cuet-logo.svg",
    logoAlt: "Chittagong University of Engineering & Technology Official Crest",
    degree: "B.Sc. in Computer Science & Engineering",
    institution: "Chittagong University of Engineering & Technology (CUET)",
    duration: "2022 – Aug 2026",
    location: "Chattogram, Bangladesh",
    gradeBadge: "CGPA 3.60 / 4.00 · First Class with Distinction",
    details:
      "Graduated in Computer Science & Engineering. Co-authored 6 peer-reviewed Springer Nature and IEEE research publications alongside campus-scale mobile IoT software.",
  },
  {
    index: "02",
    monogram: "DC",
    logo: "/logos/dhaka-college-logo.svg",
    logoAlt: "Dhaka College Official Seal (ESTD 1841)",
    degree: "Higher Secondary Certificate (HSC) — Science",
    institution: "Dhaka College",
    duration: "2018 – 2020",
    location: "Dhaka, Bangladesh",
    gradeBadge: "GPA 5.00 / 5.00 · Golden A+",
    details:
      "Completed higher secondary concentration in Physics, Chemistry, Higher Mathematics, Biology, and ICT.",
  },
  {
    index: "03",
    monogram: "SHKSC",
    logo: "/logos/shksc-logo.webp",
    logoAlt: "Shamsul Hoque Khan School & College Official Crest",
    degree: "Secondary School Certificate (SSC) — Science",
    institution: "Shamsul Hoque Khan School & College",
    duration: "2013 – 2018",
    location: "Dhaka, Bangladesh",
    gradeBadge: "GPA 5.00 / 5.00 · Golden A+",
    details:
      "Completed secondary concentration in Science with highest board distinction across core STEM subjects.",
  },
];

export const certificationsList: CertificationItem[] = [
  {
    name: "Machine Learning Specialization",
    issuer: "DeepLearning.AI & Stanford Online",
    year: "2024",
    verifyId: "7DRBM-CJBH6U0",
    verifyUrl: `${CERTS_BLOB_BASE}/02_Data_Science_and_ML/Machine-Learning-Course.pdf`,
    logo: "/logos/deeplearning-ai-logo.webp",
    logoAlt: "DeepLearning.AI Logo",
    featured: true,
    category: "Data & AI",
  },
  {
    name: "Mobile App Development (Android / Flutter / iOS)",
    issuer: "EDGE Project — Bangladesh Computer Council, ICT Division (80 hrs)",
    year: "2025",
    verifyUrl: `${CERTS_BLOB_BASE}/01_Web_and_App_Development/App-Development-Course.pdf`,
    logo: "/logos/bd-govt-seal.svg",
    logoAlt: "Bangladesh Government Seal (ICT Division)",
    featured: true,
    category: "Development",
  },
  {
    name: "Roadmap to Successful Products — Software Engineering Best Practices",
    issuer: "Dept. of CSE, CUET & Kolpolok Ltd.",
    year: "2025",
    verifyUrl: `${CERTS_BLOB_BASE}/04_Research_and_Conferences/Workshop-Participation.pdf`,
    logo: "/logos/cuet-logo.svg",
    logoAlt: "CUET Crest",
    featured: true,
    category: "Development",
  },
  {
    name: "IEEE ICCIT 2025 Paper Presentation",
    issuer: "IEEE (Paper ID: 193)",
    year: "2025",
    verifyUrl: `${CERTS_BLOB_BASE}/04_Research_and_Conferences/ICCIT-2025-Paper-Presentation.pdf`,
    logo: "/logos/ieee-logo.svg",
    logoAlt: "IEEE Logo",
    featured: true,
    category: "Conferences",
  },
  {
    name: "IEEE ECCE 2025 Paper Presentation",
    issuer: "IEEE",
    year: "2025",
    verifyUrl: `${CERTS_BLOB_BASE}/04_Research_and_Conferences/ECCE-2025-Conference.pdf`,
    logo: "/logos/ieee-logo.svg",
    logoAlt: "IEEE Logo",
    featured: true,
    category: "Conferences",
  },
  {
    name: "IEEE SPICSCON 2025 Paper Presentation",
    issuer: "IEEE",
    year: "2025",
    verifyUrl: `${CERTS_BLOB_BASE}/04_Research_and_Conferences/Spicscon-2025-Conference.pdf`,
    logo: "/logos/ieee-logo.svg",
    logoAlt: "IEEE Logo",
    featured: true,
    category: "Conferences",
  },
  {
    name: "Springer ICDSAIA 2025 Conference Presentation",
    issuer: "Springer Nature",
    year: "2025",
    verifyUrl: `${CERTS_BLOB_BASE}/04_Research_and_Conferences/ICDSAIA-2025-Conference.pdf`,
    logo: "/logos/springer-nature-logo.svg",
    logoAlt: "Springer Nature Logo",
    featured: true,
    category: "Conferences",
  },
  {
    name: "3-Minute Thesis (3MT) Bangladesh 2025",
    issuer: "Elite Research Lab LLC & GradAgent.AI",
    year: "2025",
    verifyUrl: `${CERTS_BLOB_BASE}/05_Leadership_and_Competitions/3-Minute-Thesis-2025.pdf`,
    featured: true,
    category: "Conferences",
  },
  {
    name: "CUET ITBI Startup Pitch Fest 2026 — Level-3 Grant",
    issuer: "CUET IT Business Incubator",
    year: "2026",
    verifyUrl: `${CERTS_BLOB_BASE}/05_Leadership_and_Competitions/ITBI-Startup-Pitch-Fest-2026.pdf`,
    logo: "/logos/cuet-logo.svg",
    logoAlt: "CUET Crest",
    featured: true,
    category: "Conferences",
  },
  {
    name: "Node.js, Express & MongoDB Development",
    issuer: "KnowledgeGate & W3 Eden",
    year: "2024",
    verifyUrl: `${CERTS_BLOB_BASE}/01_Web_and_App_Development/NodeJS-Express-MongoDB.pdf`,
    logo: "/logos/w3eden-logo.webp",
    logoAlt: "W3 Eden Logo",
    featured: true,
    category: "Development",
  },
  {
    name: "Complete Java Programming Mastery",
    issuer: "KnowledgeGate",
    year: "2024",
    score: "95%",
    verifyUrl: `${CERTS_BLOB_BASE}/03_Programming_Languages/Java-Complete-Course.pdf`,
    featured: true,
    category: "Programming",
  },
  {
    name: "React & Redux State Architecture",
    issuer: "KnowledgeGate",
    year: "2023",
    verifyUrl: `${CERTS_BLOB_BASE}/01_Web_and_App_Development/React-Redux-Course.pdf`,
    category: "Development",
  },
  {
    name: "Python Data Analysis",
    issuer: "DataCamp",
    year: "2024",
    verifyUrl: `${CERTS_BLOB_BASE}/02_Data_Science_and_ML/Python-Data-Analysis.pdf`,
    logo: "/logos/datacamp-logo.svg",
    logoAlt: "DataCamp Logo",
    category: "Data & AI",
  },
  {
    name: "Python Data Fundamentals",
    issuer: "DataCamp",
    year: "2023",
    verifyUrl: `${CERTS_BLOB_BASE}/02_Data_Science_and_ML/Python-Data-Fundamentals.pdf`,
    logo: "/logos/datacamp-logo.svg",
    logoAlt: "DataCamp Logo",
    category: "Data & AI",
  },
  {
    name: "GitHub Fundamentals & Version Control",
    issuer: "DataCamp",
    year: "2023",
    verifyUrl: `${CERTS_BLOB_BASE}/01_Web_and_App_Development/GitHub-Course.pdf`,
    logo: "/logos/datacamp-logo.svg",
    logoAlt: "DataCamp Logo",
    category: "Programming",
  },
];

export const leadershipList: LeadershipItem[] = [
  {
    role: "General Secretary",
    organization: "Dhaka College Association of CUET (DCAC)",
    period: "2024 – 2025",
    badge: "Executive Committee",
    logo: "/logos/dcac-logo.webp",
    logoAlt: "Dhaka College Association of CUET Crest",
    description:
      "Directed executive operations, CKRUET admission helpline campaigns, and digital branding for Dhaka College alumni at CUET.",
    highlights: [
      "Coordinated admission helpline operations supporting hundreds of prospective engineering applicants.",
      "Oversaw annual assemblies, student welfare initiatives, and institutional visual design.",
    ],
    verifyUrl: `${CERTS_BLOB_BASE}/05_Leadership_and_Competitions/General-Secretary-DCAC.pdf`,
    verifyLabel: "Verify Appointment (PDF)",
  },
  {
    role: "Joint General Secretary",
    organization: "Greater Dhaka Association of CUET",
    period: "2024 – 2025",
    badge: "Executive Committee",
    description:
      "Co-directed inter-departmental coordination and student welfare programs across residential halls.",
    highlights: [
      "Organized university-wide cultural assemblies and senior batch farewell ceremonies.",
    ],
  },
  {
    role: "Organizer & Volunteer",
    organization: "CUET Career Fest 2024 (CUET Career Club)",
    period: "2024",
    badge: "Certificate of Achievement",
    logo: "/logos/cuet-logo.svg",
    logoAlt: "CUET Crest",
    description:
      "Coordinated corporate employer logistics, technical workshop schedules, and speaker operations.",
    highlights: [
      "Awarded official Certificate of Achievement for flagship university career fest execution.",
    ],
  },
];

// ==========================================
// 7. CREATIVE STUDIO (FILMS, DESIGN & STRATEGY)
// ==========================================
export const creativeData: CreativeData = {
  youtube: {
    channelName: "Rifat HossaiN.",
    channelHandle: "@RifatHossaiNBro",
    channelUrl: "https://www.youtube.com/@RifatHossaiNBro",
    focus: "Travel Films & Visual Storytelling",
    description:
      "Filming quiet mountain trails, river trips, and hidden corners of Bangladesh—focusing on honest framing, natural sound, and calm pacing.",
    categories: [
      "Expedition Films",
      "Landscape Cinematography",
      "Mountain Trails",
      "Sound & Color Grading",
    ],
    featuredVideos: [
      {
        id: "thanchi-amiakhum",
        title: "Thanchi to Amiakhum — Raw Wilderness of Bangladesh",
        banglaTitle: "থানচি থেকে আমিয়াখুম - বাংলাদেশের সবচেয়ে দুর্গম সৌন্দর্য",
        location: "Bandarban, Bangladesh",
        year: "2024",
        youtubeId: "RE2A6_dt8_w",
        duration: "Expedition Film",
        description:
          "Traversing the remote hill tracts of Thanchi and the Sangu River to reach Amiakhum and Nafakhum waterfalls.",
        url: "https://www.youtube.com/watch?v=RE2A6_dt8_w",
      },
      {
        id: "beauty-of-sylhet",
        title: "Beauty of Sylhet — Sada Pathor, Lalakhal & Volagonj",
        banglaTitle: "Beauty of Sylhet | Cinematic Video",
        location: "Sylhet, Bangladesh",
        year: "2022",
        youtubeId: "nq8SYuk3PWE",
        thumbnailUrl: "https://i.ytimg.com/vi/nq8SYuk3PWE/sddefault.jpg",
        duration: "Cinematic Film",
        description:
          "Visual study across the turquoise channels of Lalakhal and limestone stonebeds of Bholaganj.",
        url: "https://www.youtube.com/watch?v=nq8SYuk3PWE",
      },
      {
        id: "chandranath-hill",
        title: "Chandranath Hill Peak Expedition",
        banglaTitle: "চন্দ্রনাথ পাহাড় | BoysofQK20_CUET",
        location: "Sitakunda, Chattogram",
        year: "2021",
        youtubeId: "F9XeeHfShdc",
        duration: "Mountain Trail",
        description:
          "Pre-dawn ridge ascent to the 1,155 ft Chandranath summit capturing coastal mist above Sitakunda.",
        url: "https://www.youtube.com/watch?v=F9XeeHfShdc",
      },
      {
        id: "sreemangal-tour",
        title: "Sreemangal — Rain, Mist & Tea Valleys",
        banglaTitle: "Sreemangal Tour | Sylhet",
        location: "Sreemangal, Moulvibazar",
        year: "2022",
        youtubeId: "hY-XikKWTXU",
        duration: "Nature Study",
        description:
          "Quiet observational film exploring monsoon tea terraces and forest canopy roads in Moulvibazar.",
        url: "https://www.youtube.com/watch?v=hY-XikKWTXU",
      },
    ],
    skills: [
      { name: "Non-Linear Editing", tools: "DaVinci Resolve · Adobe Premiere Pro" },
      { name: "Motion & Composites", tools: "Adobe After Effects · Figma" },
      { name: "Color Grading", tools: "Log Pipeline · Film Contrast Balance" },
      { name: "Sound Design", tools: "Environmental Foley · Pacing" },
    ],
  },
  design: {
    description:
      "Selected vector marks, technical symposium posters, motion title openers, and institutional identities archived alongside editable Adobe source files on GitHub.",
    tools: ["Adobe Illustrator", "Adobe Photoshop", "After Effects", "Premiere Pro", "Figma"],
    githubUrl: DESIGN_REPO_URL,
    categories: [
      {
        name: "Event Posters & Banners",
        folder: "Posters-and-Banners",
        description: "Official IEEE CS CUET announcements, symposium graphics, and technical workshop layouts.",
        highlights: "IEEE CS CUET · Blockchain Workshop · Language Day",
        url: `${DESIGN_REPO_URL}/tree/main/Posters-and-Banners`,
      },
      {
        name: "Logos & Brand Identity",
        folder: "Logos-and-Branding",
        description: "Institutional crests, monogram marks, and geometric typographic systems.",
        highlights: "DCAC Crest · 47 R Syndicate · Custom Marks",
        url: `${DESIGN_REPO_URL}/tree/main/Logos-and-Branding`,
      },
      {
        name: "Motion Graphics & Openers",
        folder: "Motion-and-Video",
        description: "Stroke-path typography openers, title sequences, and broadcast motion loops.",
        highlights: "The Fintick Show Intro · 47 R Cyber Loop",
        url: `${DESIGN_REPO_URL}/tree/main/Motion-and-Video`,
      },
      {
        name: "Certificates & Honor Awards",
        folder: "Certificates-and-Awards",
        description: "Official competition certificates, executive appointment layouts, and award plaques.",
        highlights: "IEEE CS CUET · Club Recognition Laurels",
        url: `${DESIGN_REPO_URL}/tree/main/Certificates-and-Awards`,
      },
      {
        name: "Editorial & Social Media",
        folder: "Social-Media-and-Portraits",
        description: "Executive committee spotlight frames, tribute layouts, and campaign headers.",
        highlights: "President & GS Panels · Event Spotlights",
        url: `${DESIGN_REPO_URL}/tree/main/Social-Media-and-Portraits`,
      },
      {
        name: "Editable Source Files",
        folder: "Source-Files",
        description: "Full production masters with intact vector paths, typography layers, and smart objects.",
        highlights: ".ai (Illustrator) · .psd (Photoshop) · .aep / .prproj",
        url: `${DESIGN_REPO_URL}/tree/main/Source-Files`,
      },
    ],
    featuredWorks: [
      {
        title: "IEEE CS CUET Inauguration Ceremony",
        category: "Event Branding",
        clientOrContext: "IEEE Computer Society CUET SB Chapter",
        tools: "Adobe Illustrator",
        image: "/studio/ieee-inauguration.webp",
        sourceUrl: `${DESIGN_REPO_URL}/blob/main/Posters-and-Banners/banner-ieee-inauguration-ceremony.jpg`,
        description: "Official campaign banner for technical poster presentations and engineering competitions.",
      },
      {
        title: "Blockchain & Solidity Technical Workshop",
        category: "Event Branding",
        clientOrContext: "CUET Computer Club",
        tools: "Photoshop & Illustrator",
        image: "/studio/blockchain-workshop.webp",
        sourceUrl: `${DESIGN_REPO_URL}/blob/main/Posters-and-Banners/poster-blockchain-workshop.png`,
        description: "Workshop announcement poster featuring geometric hierarchy and event typography.",
      },
      {
        title: "Dhaka College Association of CUET Crest",
        category: "Logos & Identity",
        clientOrContext: "Alumni Association Crest",
        tools: "Adobe Illustrator",
        image: "/studio/dcac-crest.webp",
        sourceUrl: `${DESIGN_REPO_URL}/blob/main/Logos-and-Branding/logo-dhaka-college-cuet.png`,
        description: "Geometric DCA ligature mark uniting institutional heritage and crest symmetry.",
      },
      {
        title: "The Fintick Show — Brand Mark",
        category: "Logos & Motion",
        clientOrContext: "Podcast & Media Identity",
        tools: "Illustrator & After Effects",
        image: "/studio/fintick-show.webp",
        sourceUrl: `${DESIGN_REPO_URL}/blob/main/Logos-and-Branding/logo-fintick-show.png`,
        description: "Custom geometric logotype paired with animated stroke-reveal motion openers.",
      },
      {
        title: "Bandarban Expedition Composite Banner",
        category: "Composite Art",
        clientOrContext: "Adventure Documentary Visual",
        tools: "Adobe Photoshop",
        image: "/studio/bandarban-tour.webp",
        sourceUrl: `${DESIGN_REPO_URL}/blob/main/Posters-and-Banners/banner-bandarban-adventure-tour.jpg`,
        description: "Multi-layer photographic composite and expedition title keyframe.",
      },
      {
        title: "CKRUET Admission Helpline Campaign",
        category: "Institutional Graphics",
        clientOrContext: "Dhaka College Association of CUET",
        tools: "Photoshop & Illustrator",
        image: "/studio/ckruet-helpline.webp",
        sourceUrl: `${DESIGN_REPO_URL}/blob/main/Posters-and-Banners/banner-ckruet-admission-helpline.jpg`,
        description: "Official student volunteer helpdesk banner serving incoming engineering candidates.",
      },
    ],
  },
  hobbies: [
    {
      title: "Chess & Strategy",
      subtitle: "Favorite Game",
      iconKey: "chess",
      description:
        "I enjoy rapid and blitz chess in my free time—it keeps my mind sharp, rewards patience, and teaches calm decision-making under time pressure.",
      highlights: [
        { label: "Platform", value: "Chess.com" },
        { label: "Handle", value: "@rifathossain47" },
        { label: "Formats", value: "Rapid & Blitz" },
      ],
      link: "https://www.chess.com/member/rifathossain47",
      linkText: "Chess.com Profile",
    },
    {
      title: "Travel & Mountain Trails",
      subtitle: "Outdoors",
      iconKey: "compass",
      description:
        "Whenever I get a break, I love packing a bag for the hills and rivers of Bangladesh—Bandarban, Sylhet, and Sitakunda are my favorite places to recharge and film.",
      highlights: [
        { label: "Places Visited", value: "30+ Spots" },
        { label: "Favorites", value: "Bandarban · Sylhet · Sitakunda" },
        { label: "Medium", value: "Travel Films" },
      ],
      link: "https://www.youtube.com/@RifatHossaiNBro",
      linkText: "YouTube Channel",
    },
  ],
};
