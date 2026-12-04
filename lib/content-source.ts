// Where each portfolio section lives, and which source the site uses.
//
// SAFETY MODEL
// - lib/portfolio-data.ts is the canonical, zero-flicker, Git-versioned Single Source of Truth
//   for static portfolio sections.
// - Live blog posts, comments, and Rifat's Lab authoring stay 100% live on Cloud Firestore.

export type ContentSource = "local" | "firestore";

/** Firestore collection holding one document per portfolio section (optional backup). */
export const PORTFOLIO_COLLECTION = "portfolio";

/** Firestore collections used by the blog and discussion engine. */
export const BLOG_POSTS_COLLECTION = "blogPosts";
export const BLOG_COMMENTS_COLLECTION = "blogComments";
export const BLOG_COMMENT_CONTACTS_COLLECTION = "blogCommentContacts";

/** Section key -> Firestore document id (portfolio/<id>). */
export const SECTION_DOCS = {
  siteConfig: "siteConfig",
  experiences: "experiences",
  publications: "publications",
  projects: "projects",
  skillCategories: "skillCategories",
  competitiveProgramming: "competitiveProgramming",
  problemSolvingTopics: "problemSolvingTopics",
  education: "education",
  certifications: "certifications",
  leadership: "leadership",
  creative: "creative",
} as const;

export type SectionKey = keyof typeof SECTION_DOCS;

/** All profile/portfolio sections resolve cleanly from Git-versioned local data. */
export const SECTION_SOURCE: Record<SectionKey, ContentSource> = {
  siteConfig: "local",
  experiences: "local",
  publications: "local",
  projects: "local",
  skillCategories: "local",
  competitiveProgramming: "local",
  problemSolvingTopics: "local",
  education: "local",
  certifications: "local",
  leadership: "local",
  creative: "local",
};

/** Blog posts & comments stay live on Firestore (with static fallback). */
export const BLOG_SOURCE: ContentSource = "firestore";
