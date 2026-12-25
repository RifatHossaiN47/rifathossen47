// Centralized Blog & Technical Writing Service
// Public reads filter published == true to comply with firestore.rules;
// Admin reads (Rifat's Lab) query all documents + moderate reader comments.

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  published: boolean;
  content: string;
  tags: string[];
}

export interface BlogComment {
  id: string;
  slug: string;
  name: string;
  email?: string;
  text: string;
  date: string;
}

export const BLOG_CATEGORY_PRESETS = [
  "Life & Reflections",
  "Travel & Adventures",
  "Achievements & Milestones",
  "Web Engineering",
  "Mobile Engineering",
  "Machine Learning",
  "Systems & IoT",
  "Academic Research",
] as const;

export function getCategoryBadgeEmoji(category: string): string {
  const c = category.toLowerCase();
  if (c.includes("travel") || c.includes("adventure") || c.includes("tour") || c.includes("trip")) {
    return "✈️";
  }
  if (c.includes("achieve") || c.includes("milestone") || c.includes("award") || c.includes("win")) {
    return "🏆";
  }
  if (c.includes("life") || c.includes("reflect") || c.includes("thought") || c.includes("story") || c.includes("personal")) {
    return "🧠";
  }
  if (c.includes("research") || c.includes("paper") || c.includes("machine") || c.includes("ai") || c.includes("ml")) {
    return "🔬";
  }
  if (c.includes("web") || c.includes("mobile") || c.includes("system") || c.includes("iot") || c.includes("tech") || c.includes("code")) {
    return "💻";
  }
  if (c.includes("photo") || c.includes("design") || c.includes("film") || c.includes("studio")) {
    return "📸";
  }
  return "📝";
}

export const BLOG_COVER_PRESETS = [
  { label: "MyCUETBus IoT", url: "/projects/mycuetbus.webp" },
  { label: "Shonkolpo OS", url: "/projects/shonkolpo.webp" },
  { label: "Biddankur", url: "/projects/biddankur.webp" },
  { label: "CXR-Sentinel", url: "/projects/cxr-sentinel.webp" },
  { label: "CUET FoodExpress", url: "/projects/cuet-foodexpress.webp" },
  { label: "Academic Research", url: "/blog/academic-research.webp" },
  { label: "Bengali NLP", url: "/blog/bengali-nlp-aste.webp" },
] as const;

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: "post-1",
    slug: "building-mycuetbus-react-native-gps",
    title: "Building MyCUETBus: Real-Time GPS Tracking with React Native",
    excerpt:
      "Deep dive into architecting a campus transit tracking application with Expo Router, Mapbox GL, and an MQTT-to-Firebase telemetry synchronization bridge for 834+ students.",
    category: "Mobile Engineering",
    date: "Dec 10, 2025",
    readTime: "8 min read",
    author: "Md. Rifat Hossen",
    image: "/projects/mycuetbus.webp",
    published: true,
    tags: ["React Native", "Expo Router", "Mapbox", "Firebase", "MQTT", "IoT"],
    content: `
      <h2>The Problem: Campus Commute Uncertainty</h2>
      <p>Chittagong University of Engineering and Technology (CUET) is located approximately 25 kilometers away from Chattogram city. Every day, thousands of students, faculty members, and campus staff rely on a fleet of university buses to commute back and forth along the busy highway.</p>
      <p>Without automated GPS monitoring, students routinely encountered missed buses, irregular traffic schedules, and extended waiting times at isolated stops. We needed a reliable, battery-efficient, and low-latency tracking system tailored to our campus ecosystem.</p>

      <h2>System Architecture &amp; IoT Bridge</h2>
      <p>The solution comprises two coordinated layers:</p>
      <ul>
        <li><strong>Hardware Telemetry Pipeline:</strong> Bus-mounted ESP32 microcontrollers with NEO-6M GPS modules stream geographic coordinates via MQTT protocol to a cloud-based ingestion service.</li>
        <li><strong>Node.js Telemetry Bridge:</strong> A lightweight microservice validates coordinates, sanitizes speed and heading data, and updates cloud state in real time.</li>
        <li><strong>Cross-Platform Mobile App:</strong> Built on React Native with Expo Router and Mapbox Maps (<code>@rnmapbox/maps</code>), rendering live vector markers with heading orientation.</li>
      </ul>

      <h2>Background Location &amp; Battery Optimization</h2>
      <p>A core engineering challenge was maintaining consistent GPS broadcasting from drivers' Android devices without OS task termination. Using foreground services via <code>expo-task-manager</code> established a persistent telemetry loop that streams reliably even when locked.</p>

      <h2>Campus Adoption &amp; Impact</h2>
      <p>Following release and custom ABI binary shrinking (reducing APK size by 60%), MyCUETBus grew to over <strong>834 verified CUET students</strong> via institutional email onboarding.</p>
    `,
  },
  {
    id: "post-2",
    slug: "publishing-ieee-papers-undergraduate",
    title: "Publishing Peer-Reviewed Papers as an Undergraduate",
    excerpt:
      "Methodology, experimental rigor, and lessons learned from co-authoring 6 research papers across Springer Nature (Q2 Journal) and IEEE during undergraduate study at CUET.",
    category: "Academic Research",
    date: "Dec 8, 2025",
    readTime: "10 min read",
    author: "Md. Rifat Hossen",
    image: "/blog/academic-research.webp",
    published: true,
    tags: ["Academic Research", "Deep Learning", "Bengali NLP", "Springer Nature", "IEEE"],
    content: `
      <h2>The Undergraduate Research Mindset</h2>
      <p>Many engineering undergraduates assume that publishing in Springer Nature or IEEE requires years of post-graduate study. With disciplined problem formulation, thorough literature review, and reproducible experimental design, undergraduates can deliver meaningful scientific contributions.</p>

      <h2>Key Tenet 1: Ground Your Problem in Real Literature Gaps</h2>
      <p>Our research trajectory focused on two underserved domains:</p>
      <ol>
        <li><strong>Low-Resource Bengali NLP:</strong> Bengali is spoken by over 300 million people, yet structured benchmarks for fine-grained multi-aspect sentiment analysis (BanglaSentNet) and multimodal crisis classification (BanglaMM-Disaster) were scarce.</li>
        <li><strong>Explainable AI in Industry:</strong> Applying Grad-CAM to semiconductor wafer defect classification (IEEE ECCE 2025) and multi-task fruit freshness inspection (IEEE ICCIT 2025) turned black-box CNNs into auditable diagnostic tools.</li>
      </ol>

      <h2>Key Tenet 2: Rigorous Ablation Studies &amp; Baselines</h2>
      <p>Reviewers from Q2 journals like <em>SN Computer Science</em> expect proof of <em>why</em> an architecture outperforms baselines. For BanglaSentNet, we benchmarked classical ML, deep recurrent architectures, standalone BanglaBERT transformers, and our length-adaptive ensemble over 5 random seeds with paired significance testing (<em>p</em> &lt; 0.01).</p>

      <h2>Key Tenet 3: Reproducibility &amp; Open Code</h2>
      <p>Releasing clean repositories, trained evaluation pipelines, and exact splits on GitHub lets fellow researchers benchmark reliably and strengthens review confidence.</p>
    `,
  },
  {
    id: "post-3",
    slug: "full-stack-cuet-foodexpress-case-study",
    title: "Full-Stack Development: CUET FoodExpress Case Study",
    excerpt:
      "Architecting a multi-role food ordering platform with React, Node.js, MongoDB, Stripe webhooks, and role-based API middleware during industrial attachment at W3 Eden.",
    category: "Web Engineering",
    date: "Dec 5, 2025",
    readTime: "12 min read",
    author: "Md. Rifat Hossen",
    image: "/projects/cuet-foodexpress.webp",
    published: true,
    tags: ["Full-Stack", "React 18", "Express.js", "MongoDB", "Stripe", "JWT Auth"],
    content: `
      <h2>The Challenge: Peak-Hour Cafeteria Friction</h2>
      <p>During peak university lunch hours, campus cafeterias face long queues, manual order mix-ups, and cash bottlenecks. CUET FoodExpress digitized menu discovery, online payment, and live kitchen dispatch.</p>

      <h2>The Engineering Stack</h2>
      <p>Built during an intensive industrial attachment at W3 Eden using a modular JavaScript stack:</p>
      <ul>
        <li><strong>Client:</strong> React 18, Vite, Tailwind CSS, and TanStack Query for optimistic cart updates.</li>
        <li><strong>Server:</strong> Express.js REST API with JWT-protected administrative endpoints.</li>
        <li><strong>Database:</strong> MongoDB Atlas with aggregation pipelines (<code>$lookup</code>, <code>$unwind</code>, <code>$group</code>) for kitchen revenue analytics.</li>
        <li><strong>Payments:</strong> Stripe Checkout card settlement verified server-side.</li>
      </ul>

      <h2>Security &amp; Role-Based Middleware</h2>
      <p>Strict role separation uses dual Express guards: <code>verifyToken</code> validates incoming JSON Web Tokens while <code>verifyAdmin</code> asserts administrative database claims prior to exposing dispatch or settlement data.</p>
    `,
  },
  {
    id: "post-4",
    slug: "bengali-nlp-banglaaste-framework",
    title: "Bengali NLP: Aspect-Sentiment Extraction with BanglaBERT",
    excerpt:
      "Extracting fine-grained aspect-sentiment-opinion triplets from Bengali e-commerce customer reviews using transformer embeddings and syntactic graph matching.",
    category: "Machine Learning",
    date: "Dec 1, 2025",
    readTime: "15 min read",
    author: "Md. Rifat Hossen",
    image: "/blog/bengali-nlp-aste.webp",
    published: true,
    tags: ["BanglaBERT", "NLP", "ASTE", "Machine Learning", "Transformers"],
    content: `
      <h2>Beyond Document-Level Sentiment</h2>
      <p>Coarse sentiment classification labels an entire review positive or negative, missing conflicting feedback inside a single sentence:</p>
      <blockquote><em lang="bn">"ফোনের ব্যাটারি ব্যাকআপ অসাধারণ কিন্তু ক্যামেরা কোয়ালিটি মোটামুটি"</em><br/>(Translation: The battery backup is awesome, but the camera quality is mediocre)</blockquote>

      <h2>The BanglaASTE Pipeline</h2>
      <p>Published in IEEE SPICSCON 2025, our BanglaASTE pipeline extracts structured <code>(Aspect, Opinion, Sentiment)</code> triplets across four stages:</p>
      <ol>
        <li><strong>Unicode Normalization:</strong> Standardizes colloquial noise and mixed script punctuation.</li>
        <li><strong>Span Extraction:</strong> Pretrained BanglaBERT embeddings paired with Conditional Random Fields (CRF) identify aspect and opinion spans.</li>
        <li><strong>Syntactic Graph Pairing:</strong> Maps grammatical dependencies linking aspects to opinion phrases.</li>
        <li><strong>Ensemble Classification:</strong> XGBoost determines final triplet polarity across Positive, Negative, and Neutral classes.</li>
      </ol>

      <h2>Benchmark Results</h2>
      <p>Across 3,345 manually annotated Bengali e-commerce reviews (7,694 triplets from Daraz and Rokomari), BanglaASTE achieved <strong>89.9% sentiment accuracy</strong> and <strong>85.3% triplet F1</strong>.</p>
    `,
  },
];

const STORAGE_KEY = "rifat_portfolio_blogs";
const COMMENTS_PREFIX = "rifat_blog_comments_";
export const SLUG_REGEX = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const INITIAL_COVER_BY_ID = new Map(INITIAL_BLOG_POSTS.map((p) => [p.id, p.image]));

function hydratePostCover(post: BlogPost): BlogPost {
  const defaultCover = INITIAL_COVER_BY_ID.get(post.id);
  const normalizedAuthor = post.author
    ? post.author.replace(/^Md\s+Rifat\b/i, "Md. Rifat")
    : "Md. Rifat Hossen";
  const normalizedImage =
    defaultCover && (!post.image || post.image.includes("images.unsplash.com"))
      ? defaultCover
      : post.image;
  return { ...post, author: normalizedAuthor, image: normalizedImage };
}

function sortPostsByDateDesc(posts: BlogPost[]): BlogPost[] {
  return [...posts].sort((a, b) => {
    const tA = Date.parse(a.date);
    const tB = Date.parse(b.date);
    if (!Number.isNaN(tA) && !Number.isNaN(tB) && tA !== tB) {
      return tB - tA;
    }
    return b.id.localeCompare(a.id);
  });
}

export function slugifyTitle(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export const blogService = {
  getAllPosts: (): BlogPost[] => {
    if (typeof window === "undefined") {
      return INITIAL_BLOG_POSTS;
    }
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_BLOG_POSTS));
        return INITIAL_BLOG_POSTS;
      }
      return sortPostsByDateDesc((JSON.parse(stored) as BlogPost[]).map(hydratePostCover));
    } catch {
      return INITIAL_BLOG_POSTS;
    }
  },

  getPostBySlug: (slug: string): BlogPost | undefined => {
    const posts = blogService.getAllPosts();
    return posts.find((p) => p.slug === slug);
  },

  getComments: (slug: string): BlogComment[] => {
    if (typeof window === "undefined") return [];
    try {
      const stored = localStorage.getItem(`${COMMENTS_PREFIX}${slug}`);
      return stored ? (JSON.parse(stored) as BlogComment[]) : [];
    } catch {
      return [];
    }
  },

  addComment: (slug: string, comment: Omit<BlogComment, "id" | "slug" | "date">): BlogComment => {
    const comments = blogService.getComments(slug);
    const newComment: BlogComment = {
      ...comment,
      id: `comment-${Date.now()}`,
      slug,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };
    const updated = [newComment, ...comments];
    if (typeof window !== "undefined") {
      localStorage.setItem(`${COMMENTS_PREFIX}${slug}`, JSON.stringify(updated));
    }
    return newComment;
  },

  fetchPostsFromFirestore: async (options?: { includeDrafts?: boolean }): Promise<BlogPost[]> => {
    const includeDrafts = options?.includeDrafts ?? false;
    if (typeof window === "undefined") {
      return includeDrafts
        ? INITIAL_BLOG_POSTS
        : INITIAL_BLOG_POSTS.filter((p) => p.published);
    }
    try {
      const [{ getDb }, { collection, getDocs, query, where }, { BLOG_POSTS_COLLECTION }] =
        await Promise.all([
          import("./firebase"),
          import("firebase/firestore/lite"),
          import("./content-source"),
        ]);

      const postsRef = collection(getDb(), BLOG_POSTS_COLLECTION);
      // firestore.rules allows unauthenticated reads ONLY when published == true
      const q = includeDrafts ? postsRef : query(postsRef, where("published", "==", true));
      const snap = await getDocs(q);
      if (!snap.empty) {
        const posts = sortPostsByDateDesc(
          snap.docs.map((d) => hydratePostCover(d.data() as BlogPost))
        );
        if (!includeDrafts) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
        }
        return posts;
      }
      if (includeDrafts) return [];
    } catch (err) {
      console.warn("[blogService] Error fetching posts from Firestore:", err);
      if (includeDrafts) throw err;
    }
    const localPosts = blogService.getAllPosts();
    return includeDrafts ? localPosts : localPosts.filter((p) => p.published);
  },

  fetchPostBySlugFromFirestore: async (slug: string): Promise<BlogPost | undefined> => {
    try {
      const posts = await blogService.fetchPostsFromFirestore({ includeDrafts: false });
      const found = posts.find((p) => p.slug === slug);
      if (found) return found;
    } catch {
      // fall back to local cache
    }
    return blogService.getPostBySlug(slug);
  },

  savePostToFirestore: async (post: BlogPost): Promise<void> => {
    const cleanSlug = post.slug.trim().toLowerCase();
    if (!SLUG_REGEX.test(cleanSlug)) {
      throw new Error("Slug must use only lowercase letters, numbers, and hyphens.");
    }

    // Build exact 12-field schema enforced by firestore.rules isValidBlogPost()
    const payload: BlogPost = {
      id: post.id.trim(),
      slug: cleanSlug,
      title: post.title.trim(),
      excerpt: post.excerpt.trim(),
      category: post.category.trim(),
      date: post.date.trim(),
      readTime: post.readTime.trim(),
      author: post.author.trim() || "Md. Rifat Hossen",
      image: post.image.trim(),
      published: Boolean(post.published),
      content: post.content,
      tags: post.tags.map((t) => t.trim()).filter(Boolean).slice(0, 30),
    };

    const [{ getDb }, { doc, setDoc }, { BLOG_POSTS_COLLECTION }] = await Promise.all([
      import("./firebase"),
      import("firebase/firestore/lite"),
      import("./content-source"),
    ]);

    await setDoc(doc(getDb(), BLOG_POSTS_COLLECTION, payload.id), payload);

    if (typeof window !== "undefined") {
      const posts = blogService.getAllPosts();
      const idx = posts.findIndex((p) => p.id === payload.id);
      const updated = idx >= 0 ? posts.map((p) => (p.id === payload.id ? payload : p)) : [payload, ...posts];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sortPostsByDateDesc(updated)));
    }
  },

  deletePostFromFirestore: async (id: string): Promise<void> => {
    const [{ getDb }, { doc, deleteDoc }, { BLOG_POSTS_COLLECTION }] = await Promise.all([
      import("./firebase"),
      import("firebase/firestore/lite"),
      import("./content-source"),
    ]);

    await deleteDoc(doc(getDb(), BLOG_POSTS_COLLECTION, id));

    if (typeof window !== "undefined") {
      const filtered = blogService.getAllPosts().filter((p) => p.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    }
  },

  fetchCommentsFromFirestore: async (slug: string): Promise<BlogComment[]> => {
    if (typeof window === "undefined") return [];
    try {
      const [{ getDb }, { collection, getDocs, query, where }, { BLOG_COMMENTS_COLLECTION }] =
        await Promise.all([
          import("./firebase"),
          import("firebase/firestore/lite"),
          import("./content-source"),
        ]);
      const q = query(collection(getDb(), BLOG_COMMENTS_COLLECTION), where("slug", "==", slug));
      const snap = await getDocs(q);
      const comments: BlogComment[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<BlogComment, "id">),
      }));
      localStorage.setItem(`${COMMENTS_PREFIX}${slug}`, JSON.stringify(comments));
      return comments;
    } catch (err) {
      console.warn("[blogService] Error fetching comments from Firestore:", err);
      return blogService.getComments(slug);
    }
  },

  addCommentToFirestore: async (
    slug: string,
    comment: Omit<BlogComment, "id" | "slug" | "date"> & { email?: string }
  ): Promise<BlogComment> => {
    const date = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
    const commentId = `comment-${Date.now()}`;
    const [{ getDb }, { doc, setDoc, serverTimestamp }, { BLOG_COMMENTS_COLLECTION, BLOG_COMMENT_CONTACTS_COLLECTION }] =
      await Promise.all([
        import("./firebase"),
        import("firebase/firestore/lite"),
        import("./content-source"),
      ]);

    await setDoc(doc(getDb(), BLOG_COMMENTS_COLLECTION, commentId), {
      slug,
      name: comment.name.trim(),
      text: comment.text.trim(),
      date,
      createdAt: serverTimestamp(),
    });

    if (comment.email && comment.email.trim()) {
      await setDoc(doc(getDb(), BLOG_COMMENT_CONTACTS_COLLECTION, commentId), {
        slug,
        email: comment.email.trim(),
        createdAt: serverTimestamp(),
      });
    }

    const saved: BlogComment = {
      id: commentId,
      slug,
      name: comment.name.trim(),
      text: comment.text.trim(),
      date,
    };

    if (typeof window !== "undefined") {
      const existing = blogService.getComments(slug);
      localStorage.setItem(`${COMMENTS_PREFIX}${slug}`, JSON.stringify([saved, ...existing]));
    }
    return saved;
  },

  fetchAllCommentsFromFirestore: async (): Promise<BlogComment[]> => {
    const [{ getDb }, { collection, getDocs }, { BLOG_COMMENTS_COLLECTION }] = await Promise.all([
      import("./firebase"),
      import("firebase/firestore/lite"),
      import("./content-source"),
    ]);
    const snap = await getDocs(collection(getDb(), BLOG_COMMENTS_COLLECTION));
    return snap.docs
      .map((d) => ({
        id: d.id,
        ...(d.data() as Omit<BlogComment, "id">),
      }))
      .sort((a, b) => b.id.localeCompare(a.id));
  },

  deleteCommentFromFirestore: async (commentId: string): Promise<void> => {
    const [{ getDb }, { doc, deleteDoc }, { BLOG_COMMENTS_COLLECTION, BLOG_COMMENT_CONTACTS_COLLECTION }] =
      await Promise.all([
        import("./firebase"),
        import("firebase/firestore/lite"),
        import("./content-source"),
      ]);

    await deleteDoc(doc(getDb(), BLOG_COMMENTS_COLLECTION, commentId));
    try {
      await deleteDoc(doc(getDb(), BLOG_COMMENT_CONTACTS_COLLECTION, commentId));
    } catch {
      // Optional private contact doc may not exist if commenter omitted email
    }
  },
};
