"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Bold,
  Code2,
  Edit3,
  Eye,
  Heading2,
  Heading3,
  ImagePlus,
  Link2,
  List,
  LogOut,
  MessageSquare,
  Plus,
  Quote,
  Save,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { ADMIN_UID } from "@/lib/firebase";
import {
  BLOG_COVER_PRESETS,
  SLUG_REGEX,
  blogService,
  slugifyTitle,
  type BlogComment,
  type BlogPost,
} from "@/lib/blog-service";
import { cn } from "@/lib/utils";

type DashboardTab = "articles" | "editor" | "comments";

const CATEGORY_PRESETS = [
  "Web Engineering",
  "Mobile Engineering",
  "Machine Learning",
  "Systems & IoT",
  "Academic Research",
];

function emptyForm(): BlogPost {
  return {
    id: "",
    slug: "",
    title: "",
    excerpt: "",
    category: "Web Engineering",
    date: "",
    readTime: "6 min read",
    author: "Md. Rifat Hossen",
    image: "/projects/shonkolpo.webp",
    published: true,
    content: "<h2>Introduction</h2>\n<p>Write article content here...</p>",
    tags: [],
  };
}

export default function LabDashboardPage() {
  const router = useRouter();
  const [authReady, setAuthReady] = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [activeTab, setActiveTab] = useState<DashboardTab>("articles");

  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState<BlogPost>(emptyForm);
  const [tagsText, setTagsText] = useState("");
  const [previewMode, setPreviewMode] = useState(false);
  const [coverPreviewError, setCoverPreviewError] = useState(false);

  // Inline HTML Image / Link insertion drawers
  const [showImageDialog, setShowImageDialog] = useState(false);
  const [inlineImgUrl, setInlineImgUrl] = useState("");
  const [inlineImgCaption, setInlineImgCaption] = useState("");
  const [showLinkDialog, setShowLinkDialog] = useState(false);
  const [inlineLinkText, setInlineLinkText] = useState("");
  const [inlineLinkUrl, setInlineLinkUrl] = useState("");

  const contentRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    (async () => {
      const [{ getFirebaseAuth }, { onAuthStateChanged, signOut }] = await Promise.all([
        import("@/lib/firebase"),
        import("firebase/auth"),
      ]);
      const auth = getFirebaseAuth();

      unsubscribe = onAuthStateChanged(auth, async (user) => {
        if (!user || user.uid !== ADMIN_UID) {
          if (user && user.uid !== ADMIN_UID) {
            await signOut(auth);
          }
          router.replace("/lab/login");
          return;
        }
        setAdminEmail(user.email || "Admin");
        setAuthReady(true);
        await loadAllData();
      });
    })();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, [router]);

  async function loadAllData() {
    setIsLoadingData(true);
    try {
      const [remotePosts, remoteComments] = await Promise.all([
        blogService.fetchPostsFromFirestore({ includeDrafts: true }),
        blogService.fetchAllCommentsFromFirestore(),
      ]);
      setPosts(remotePosts);
      setComments(remoteComments);
    } catch {
      toast.error("Could not load Firestore CMS records. Verify authentication.");
    } finally {
      setIsLoadingData(false);
    }
  }

  async function handleSignOut() {
    const [{ getFirebaseAuth }, { signOut }] = await Promise.all([
      import("@/lib/firebase"),
      import("firebase/auth"),
    ]);
    await signOut(getFirebaseAuth());
    router.push("/lab/login");
  }

  function startNewPost() {
    setFormData(emptyForm());
    setTagsText("");
    setPreviewMode(false);
    setCoverPreviewError(false);
    setActiveTab("editor");
  }

  function startEditPost(post: BlogPost) {
    setFormData({ ...post });
    setTagsText(post.tags.join(", "));
    setPreviewMode(false);
    setCoverPreviewError(false);
    setActiveTab("editor");
  }

  function insertAtCursor(snippet: string) {
    const el = contentRef.current;
    if (!el) {
      setFormData((prev) => ({ ...prev, content: `${prev.content}\n${snippet}` }));
      return;
    }
    const start = el.selectionStart ?? formData.content.length;
    const end = el.selectionEnd ?? formData.content.length;
    const next =
      formData.content.slice(0, start) + snippet + formData.content.slice(end);
    setFormData((prev) => ({ ...prev, content: next }));
    requestAnimationFrame(() => {
      el.focus();
      const pos = start + snippet.length;
      el.setSelectionRange(pos, pos);
    });
  }

  function handleInsertInlineImage() {
    const url = inlineImgUrl.trim();
    if (!url) return;
    const safeAlt = (inlineImgCaption.trim() || "Technical diagram").replace(/"/g, "&quot;");
    const captionHtml = inlineImgCaption.trim()
      ? `\n  <figcaption>${inlineImgCaption.trim()}</figcaption>`
      : "";
    const snippet = `\n<figure>\n  <img src="${url}" alt="${safeAlt}" loading="lazy" />${captionHtml}\n</figure>\n`;
    insertAtCursor(snippet);
    setInlineImgUrl("");
    setInlineImgCaption("");
    setShowImageDialog(false);
  }

  function handleInsertInlineLink() {
    const url = inlineLinkUrl.trim();
    const label = inlineLinkText.trim() || url;
    if (!url) return;
    insertAtCursor(
      `<a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a>`
    );
    setInlineLinkText("");
    setInlineLinkUrl("");
    setShowLinkDialog(false);
  }

  async function handleSavePost(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const resolvedSlug = (formData.slug || slugifyTitle(formData.title)).trim().toLowerCase();
    if (!SLUG_REGEX.test(resolvedSlug)) {
      toast.error("Slug must contain only lowercase letters, numbers, and hyphens.");
      return;
    }

    const parsedTags = tagsText
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const existingId = formData.id.trim();
    const isNew = !existingId;
    const preservedDate =
      !isNew && formData.date.trim()
        ? formData.date.trim()
        : new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          });

    const payload: BlogPost = {
      ...formData,
      id: isNew ? `post-${Date.now()}` : existingId,
      slug: resolvedSlug,
      date: preservedDate,
      tags: parsedTags,
    };

    setIsSaving(true);
    try {
      await blogService.savePostToFirestore(payload);
      toast.success(isNew ? "Article published to Firestore." : "Article updated in Firestore.");
      await loadAllData();
      setActiveTab("articles");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Failed to save article to Firestore."
      );
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeletePost(post: BlogPost) {
    try {
      await blogService.deletePostFromFirestore(post.id);
      toast.success(`Deleted "${post.title}".`);
      setPosts((prev) => prev.filter((p) => p.id !== post.id));
    } catch {
      toast.error("Failed to delete article from Firestore.");
    }
  }

  async function handleTogglePublish(post: BlogPost) {
    try {
      const updated = { ...post, published: !post.published };
      await blogService.savePostToFirestore(updated);
      setPosts((prev) => prev.map((p) => (p.id === post.id ? updated : p)));
      toast.success(updated.published ? "Article set to Published." : "Moved to Draft.");
    } catch {
      toast.error("Failed to update publish state.");
    }
  }

  async function handleDeleteComment(commentId: string) {
    try {
      await blogService.deleteCommentFromFirestore(commentId);
      setComments((prev) => prev.filter((c) => c.id !== commentId));
      toast.success("Comment removed.");
    } catch {
      toast.error("Failed to delete comment.");
    }
  }

  if (!authReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <p className="font-mono text-xs tracking-wider text-neutral-400 uppercase">
          Verifying administrator session...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black">
      {/* Top CMS Bar */}
      <header className="border-b border-white/15 bg-black text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div>
            <p className="font-mono text-[11px] tracking-[0.2em] text-neutral-400 uppercase">
              RIFAT&apos;S LAB v2.1 // {adminEmail}
            </p>
            <h1 className="mt-0.5 text-lg font-semibold tracking-tight text-white">
              Author &amp; Media Content Dashboard
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/blog"
              className="inline-flex min-h-[38px] items-center gap-1.5 border border-white/25 px-3.5 py-1.5 font-mono text-xs tracking-wider text-white uppercase hover:border-white"
            >
              <span>Live Blog</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 border border-white/25 px-3.5 py-1.5 font-mono text-xs tracking-wider text-white uppercase hover:border-white hover:bg-white hover:text-black"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        {/* Monochrome Tab Navigation */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
          <div role="tablist" aria-label="CMS sections" className="flex flex-wrap gap-2">
            {(
              [
                { id: "articles", label: `Articles (${posts.length})` },
                { id: "editor", label: formData.id ? "Edit Article" : "New Article" },
                { id: "comments", label: `Comments (${comments.length})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "min-h-[40px] cursor-pointer border px-4 py-2 font-mono text-xs tracking-wider uppercase transition-colors",
                  activeTab === tab.id
                    ? "border-black bg-black text-white"
                    : "border-neutral-300 bg-white text-neutral-700 hover:border-black hover:text-black"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={startNewPost}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 border border-black bg-black px-4 py-2 font-mono text-xs tracking-wider text-white uppercase hover:bg-neutral-800"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Write Article</span>
          </button>
        </div>

        {/* Tab 1: Articles Table */}
        {activeTab === "articles" ? (
          isLoadingData ? (
            <p className="py-12 font-mono text-xs text-neutral-500 uppercase">
              Loading Firestore articles...
            </p>
          ) : posts.length === 0 ? (
            <div className="border border-neutral-200 bg-[#FAFAFA] p-10 text-center">
              <p className="font-mono text-xs text-neutral-600 uppercase">
                No articles stored in Firestore yet.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6"
                >
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase">
                      <span
                        className={cn(
                          "border px-2 py-0.5",
                          post.published
                            ? "border-black bg-black text-white"
                            : "border-neutral-300 bg-[#FAFAFA] text-neutral-700"
                        )}
                      >
                        {post.published ? "Published" : "Draft"}
                      </span>
                      <span className="border border-neutral-300 px-2 py-0.5 text-neutral-700">
                        {post.category}
                      </span>
                      <span className="text-neutral-500">
                        {post.date} &middot; {post.readTime}
                      </span>
                    </div>
                    <h2 className="mt-2 text-lg font-semibold text-black">{post.title}</h2>
                    <p className="mt-1 font-mono text-xs text-neutral-500">/blog/{post.slug}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex min-h-[36px] items-center gap-1.5 border border-neutral-300 px-3 py-1.5 font-mono text-xs uppercase text-black hover:border-black"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleTogglePublish(post)}
                      className="inline-flex min-h-[36px] cursor-pointer items-center border border-neutral-300 px-3 py-1.5 font-mono text-xs uppercase text-black hover:border-black"
                    >
                      {post.published ? "Unpublish" : "Publish"}
                    </button>
                    <button
                      type="button"
                      onClick={() => startEditPost(post)}
                      className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-black bg-black px-3 py-1.5 font-mono text-xs uppercase text-white hover:bg-neutral-800"
                    >
                      <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePost(post)}
                      aria-label={`Delete article ${post.title}`}
                      className="inline-flex min-h-[36px] cursor-pointer items-center border border-neutral-300 px-3 py-1.5 font-mono text-xs uppercase text-black hover:border-black hover:bg-neutral-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : null}

        {/* Tab 2: Editor + Cover Image + Media Toolbar + Live Preview */}
        {activeTab === "editor" ? (
          <div className="border border-neutral-200 bg-white p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-4">
              <div>
                <h2 className="text-xl font-semibold text-black">
                  {formData.id ? "Edit Article" : "Compose New Article"}
                </h2>
                <p className="mt-0.5 font-mono text-xs text-neutral-500">
                  {formData.id
                    ? `Preserving original publish date: ${formData.date}`
                    : "New article will be assigned today's publication date"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPreviewMode((prev) => !prev)}
                aria-pressed={previewMode}
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-2 border border-neutral-300 px-4 py-1.5 font-mono text-xs uppercase text-black hover:border-black"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{previewMode ? "Back to HTML Editor" : "Live Preview"}</span>
              </button>
            </div>

            {previewMode ? (
              <div className="mx-auto max-w-3xl py-4">
                <p className="font-mono text-xs tracking-wider text-neutral-500 uppercase">
                  {formData.category} &middot; {formData.readTime}
                </p>
                <h3 className="mt-2 text-3xl font-semibold tracking-tight text-black">
                  {formData.title || "Untitled Article"}
                </h3>
                <p className="mt-3 text-sm text-neutral-600">{formData.excerpt}</p>
                {formData.image && !coverPreviewError ? (
                  <div className="mt-6 border border-neutral-200 bg-[#FAFAFA] p-2">
                    <div className="aspect-video w-full overflow-hidden bg-neutral-950">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={formData.image}
                        alt={formData.title || "Cover preview"}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                ) : null}
                <div
                  className="editorial-prose mt-8 border-t border-neutral-200 pt-6"
                  dangerouslySetInnerHTML={{ __html: formData.content }}
                />
              </div>
            ) : (
              <form onSubmit={handleSavePost} className="space-y-6">
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="post-title"
                      className="mb-1.5 block font-mono text-xs tracking-wider uppercase"
                    >
                      Article Title *
                    </label>
                    <input
                      id="post-title"
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => {
                        const title = e.target.value;
                        setFormData((prev) => ({
                          ...prev,
                          title,
                          slug: prev.id ? prev.slug : slugifyTitle(title),
                        }));
                      }}
                      className="min-h-[46px] w-full border border-neutral-300 px-3.5 py-2 text-sm focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="post-slug"
                      className="mb-1.5 block font-mono text-xs tracking-wider uppercase"
                    >
                      URL Slug (lowercase, hyphens) *
                    </label>
                    <input
                      id="post-slug"
                      type="text"
                      required
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      value={formData.slug}
                      onChange={(e) =>
                        setFormData({ ...formData, slug: e.target.value })
                      }
                      className="min-h-[46px] w-full border border-neutral-300 px-3.5 py-2 font-mono text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                </div>

                {/* Featured / Cover Image URL + Live Preview + Presets */}
                <div className="border border-neutral-200 bg-[#FAFAFA] p-5">
                  <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                    <div className="space-y-3 lg:col-span-8">
                      <label
                        htmlFor="post-image"
                        className="block font-mono text-xs tracking-wider uppercase"
                      >
                        Cover Image URL (Relative /projects/... or External HTTPS)
                      </label>
                      <input
                        id="post-image"
                        type="text"
                        autoCorrect="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        value={formData.image}
                        onChange={(e) => {
                          setCoverPreviewError(false);
                          setFormData({ ...formData, image: e.target.value });
                        }}
                        placeholder="https://raw.githubusercontent.com/... or /projects/shonkolpo.webp"
                        className="min-h-[44px] w-full border border-neutral-300 bg-white px-3.5 py-2 font-mono text-xs focus:border-black focus:outline-none"
                      />
                      <div>
                        <p className="mb-1.5 font-mono text-[10px] tracking-wider text-neutral-500 uppercase">
                          Quick Portfolio Cover Presets:
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {BLOG_COVER_PRESETS.map((preset) => (
                            <button
                              key={preset.url}
                              type="button"
                              onClick={() => {
                                setCoverPreviewError(false);
                                setFormData((prev) => ({ ...prev, image: preset.url }));
                              }}
                              className={cn(
                                "cursor-pointer border px-2.5 py-1 font-mono text-[10px] uppercase transition-colors",
                                formData.image === preset.url
                                  ? "border-black bg-black text-white"
                                  : "border-neutral-300 bg-white text-neutral-700 hover:border-black"
                              )}
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-4">
                      <p className="mb-1.5 font-mono text-[10px] tracking-wider text-neutral-500 uppercase">
                        Live Cover Preview
                      </p>
                      <div className="aspect-video w-full overflow-hidden border border-neutral-300 bg-neutral-950 flex items-center justify-center">
                        {formData.image && !coverPreviewError ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={formData.image}
                            alt="Cover preview"
                            onError={() => setCoverPreviewError(true)}
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <span className="font-mono text-[11px] text-neutral-500 uppercase">
                            {coverPreviewError ? "Invalid Image URL" : "No Cover Image"}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                  <div>
                    <label
                      htmlFor="post-category"
                      className="mb-1.5 block font-mono text-xs tracking-wider uppercase"
                    >
                      Category *
                    </label>
                    <input
                      id="post-category"
                      list="cms-category-presets"
                      required
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      className="min-h-[46px] w-full border border-neutral-300 px-3.5 py-2 text-sm focus:border-black focus:outline-none"
                    />
                    <datalist id="cms-category-presets">
                      {CATEGORY_PRESETS.map((c) => (
                        <option key={c} value={c} />
                      ))}
                    </datalist>
                  </div>

                  <div>
                    <label
                      htmlFor="post-readtime"
                      className="mb-1.5 block font-mono text-xs tracking-wider uppercase"
                    >
                      Read Time
                    </label>
                    <input
                      id="post-readtime"
                      type="text"
                      value={formData.readTime}
                      onChange={(e) =>
                        setFormData({ ...formData, readTime: e.target.value })
                      }
                      className="min-h-[46px] w-full border border-neutral-300 px-3.5 py-2 text-sm focus:border-black focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="post-tags"
                      className="mb-1.5 block font-mono text-xs tracking-wider uppercase"
                    >
                      Tags (comma separated)
                    </label>
                    <input
                      id="post-tags"
                      type="text"
                      value={tagsText}
                      onChange={(e) => setTagsText(e.target.value)}
                      placeholder="Next.js, Firebase, NLP"
                      className="min-h-[46px] w-full border border-neutral-300 px-3.5 py-2 text-sm focus:border-black focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="post-excerpt"
                    className="mb-1.5 block font-mono text-xs tracking-wider uppercase"
                  >
                    Excerpt / Summary *
                  </label>
                  <textarea
                    id="post-excerpt"
                    rows={2}
                    required
                    value={formData.excerpt}
                    onChange={(e) =>
                      setFormData({ ...formData, excerpt: e.target.value })
                    }
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                  />
                </div>

                {/* HTML Body + Formatting & Inline Media Toolbar */}
                <div>
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <label
                      htmlFor="post-content"
                      className="font-mono text-xs tracking-wider uppercase"
                    >
                      HTML Body *
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => insertAtCursor("\n<h2>Section Heading</h2>\n")}
                        className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 border border-neutral-300 px-2.5 font-mono text-[11px] uppercase hover:border-black"
                      >
                        <Heading2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>H2</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => insertAtCursor("\n<h3>Subheading</h3>\n")}
                        className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 border border-neutral-300 px-2.5 font-mono text-[11px] uppercase hover:border-black"
                      >
                        <Heading3 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>H3</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => insertAtCursor("<strong>bold text</strong>")}
                        className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 border border-neutral-300 px-2.5 font-mono text-[11px] uppercase hover:border-black"
                      >
                        <Bold className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Bold</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          insertAtCursor(
                            "\n<ul>\n  <li><strong>Item:</strong> Details here</li>\n</ul>\n"
                          )
                        }
                        className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 border border-neutral-300 px-2.5 font-mono text-[11px] uppercase hover:border-black"
                      >
                        <List className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>List</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          insertAtCursor("\n<blockquote>Key highlight or quote</blockquote>\n")
                        }
                        className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 border border-neutral-300 px-2.5 font-mono text-[11px] uppercase hover:border-black"
                      >
                        <Quote className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Quote</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          insertAtCursor(
                            "\n<pre><code>// code snippet\n</code></pre>\n"
                          )
                        }
                        className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 border border-neutral-300 px-2.5 font-mono text-[11px] uppercase hover:border-black"
                      >
                        <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Code</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowLinkDialog(false);
                          setShowImageDialog((prev) => !prev);
                        }}
                        aria-expanded={showImageDialog}
                        className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 border border-black bg-black px-2.5 font-mono text-[11px] text-white uppercase hover:bg-neutral-800"
                      >
                        <ImagePlus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>+ Insert Image</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowImageDialog(false);
                          setShowLinkDialog((prev) => !prev);
                        }}
                        aria-expanded={showLinkDialog}
                        className="inline-flex min-h-[32px] cursor-pointer items-center gap-1 border border-neutral-300 px-2.5 font-mono text-[11px] uppercase hover:border-black"
                      >
                        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>+ Link</span>
                      </button>
                    </div>
                  </div>

                  {showImageDialog ? (
                    <div className="mb-3 grid grid-cols-1 gap-3 border border-black bg-[#FAFAFA] p-4 sm:grid-cols-12">
                      <div className="sm:col-span-5">
                        <label
                          htmlFor="inline-img-url"
                          className="mb-1 block font-mono text-[10px] uppercase text-neutral-600"
                        >
                          Image URL *
                        </label>
                        <input
                          id="inline-img-url"
                          type="text"
                          value={inlineImgUrl}
                          onChange={(e) => setInlineImgUrl(e.target.value)}
                          placeholder="https://... or /projects/..."
                          className="min-h-[38px] w-full border border-neutral-300 bg-white px-3 py-1.5 font-mono text-xs"
                        />
                      </div>
                      <div className="sm:col-span-5">
                        <label
                          htmlFor="inline-img-caption"
                          className="mb-1 block font-mono text-[10px] uppercase text-neutral-600"
                        >
                          Caption / Alt Description
                        </label>
                        <input
                          id="inline-img-caption"
                          type="text"
                          value={inlineImgCaption}
                          onChange={(e) => setInlineImgCaption(e.target.value)}
                          placeholder="Figure 1: System Architecture"
                          className="min-h-[38px] w-full border border-neutral-300 bg-white px-3 py-1.5 font-mono text-xs"
                        />
                      </div>
                      <div className="flex items-end gap-2 sm:col-span-2">
                        <button
                          type="button"
                          onClick={handleInsertInlineImage}
                          className="min-h-[38px] w-full cursor-pointer border border-black bg-black px-3 font-mono text-xs uppercase text-white hover:bg-neutral-800"
                        >
                          Insert
                        </button>
                      </div>
                    </div>
                  ) : null}

                  {showLinkDialog ? (
                    <div className="mb-3 grid grid-cols-1 gap-3 border border-black bg-[#FAFAFA] p-4 sm:grid-cols-12">
                      <div className="sm:col-span-5">
                        <label
                          htmlFor="inline-link-text"
                          className="mb-1 block font-mono text-[10px] uppercase text-neutral-600"
                        >
                          Anchor Text
                        </label>
                        <input
                          id="inline-link-text"
                          type="text"
                          value={inlineLinkText}
                          onChange={(e) => setInlineLinkText(e.target.value)}
                          placeholder="Official Paper"
                          className="min-h-[38px] w-full border border-neutral-300 bg-white px-3 py-1.5 font-mono text-xs"
                        />
                      </div>
                      <div className="sm:col-span-5">
                        <label
                          htmlFor="inline-link-url"
                          className="mb-1 block font-mono text-[10px] uppercase text-neutral-600"
                        >
                          Target URL *
                        </label>
                        <input
                          id="inline-link-url"
                          type="url"
                          value={inlineLinkUrl}
                          onChange={(e) => setInlineLinkUrl(e.target.value)}
                          placeholder="https://doi.org/..."
                          className="min-h-[38px] w-full border border-neutral-300 bg-white px-3 py-1.5 font-mono text-xs"
                        />
                      </div>
                      <div className="flex items-end sm:col-span-2">
                        <button
                          type="button"
                          onClick={handleInsertInlineLink}
                          className="min-h-[38px] w-full cursor-pointer border border-black bg-black px-3 font-mono text-xs uppercase text-white hover:bg-neutral-800"
                        >
                          Insert
                        </button>
                      </div>
                    </div>
                  ) : null}

                  <textarea
                    ref={contentRef}
                    id="post-content"
                    rows={14}
                    required
                    value={formData.content}
                    onChange={(e) =>
                      setFormData({ ...formData, content: e.target.value })
                    }
                    className="w-full border border-neutral-300 px-3.5 py-3 font-mono text-xs leading-relaxed focus:border-black focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200 pt-5">
                  <div className="flex items-center gap-2.5">
                    <input
                      id="post-published"
                      type="checkbox"
                      checked={formData.published}
                      onChange={(e) =>
                        setFormData({ ...formData, published: e.target.checked })
                      }
                      className="h-4 w-4 accent-black"
                    />
                    <label
                      htmlFor="post-published"
                      className="font-mono text-xs uppercase text-black"
                    >
                      Published (Visible to Public)
                    </label>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveTab("articles")}
                      className="min-h-[42px] cursor-pointer border border-neutral-300 px-5 py-2 font-mono text-xs uppercase text-black hover:border-black"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSaving}
                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 border border-black bg-black px-6 py-2 font-mono text-xs font-semibold uppercase text-white hover:bg-neutral-800 disabled:opacity-60"
                    >
                      <Save className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isSaving ? "Saving..." : "Save to Firestore"}</span>
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        ) : null}

        {/* Tab 3: Reader Comments Moderation */}
        {activeTab === "comments" ? (
          <div className="space-y-4">
            {comments.length === 0 ? (
              <div className="border border-neutral-200 bg-[#FAFAFA] p-10 text-center">
                <MessageSquare className="mx-auto h-6 w-6 text-neutral-400" aria-hidden="true" />
                <p className="mt-2 font-mono text-xs text-neutral-500 uppercase">
                  No reader comments in Firestore.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-neutral-200 border border-neutral-200 bg-white">
                {comments.map((c) => (
                  <div
                    key={c.id}
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="font-semibold text-black">{c.name}</span>
                        <span className="border border-neutral-300 px-2 py-0.5 text-[11px] text-neutral-700">
                          /{c.slug}
                        </span>
                        <span className="text-neutral-500">{c.date}</span>
                      </div>
                      <p className="mt-2 text-sm text-neutral-700">{c.text}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteComment(c.id)}
                      className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1.5 border border-neutral-300 px-3 py-1.5 font-mono text-xs uppercase text-black hover:border-black hover:bg-neutral-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </main>
    </div>
  );
}
