"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MessageSquare,
  Send,
  Tag,
} from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import { blogService, type BlogComment, type BlogPost } from "@/lib/blog-service";
import { getBlogCategoryBadgeClass } from "@/lib/ui-tones";

export default function BlogDetailClient() {
  const params = useParams();
  const rawParamSlug = typeof params?.slug === "string" ? params.slug : "";

  const [slug, setSlug] = useState<string>(rawParamSlug !== "_" ? rawParamSlug : "");
  const [post, setPost] = useState<BlogPost | null>(null);
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [commentForm, setCommentForm] = useState({ name: "", email: "", text: "" });
  const [shareUrl, setShareUrl] = useState("");
  const [commentSubmitted, setCommentSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [coverBroken, setCoverBroken] = useState(false);

  useEffect(() => {
    let resolvedSlug = rawParamSlug;
    if (typeof window !== "undefined") {
      setShareUrl(window.location.href);
      if (!resolvedSlug || resolvedSlug === "_") {
        const parts = window.location.pathname.split("/").filter(Boolean);
        resolvedSlug = parts[parts.length - 1] || "";
      }
    }
    setSlug(resolvedSlug);

    if (!resolvedSlug) {
      setIsLoading(false);
      return;
    }

    const localMatch = blogService.getPostBySlug(resolvedSlug);
    if (localMatch) {
      setPost(localMatch);
      setIsLoading(false);
    }
    setComments(blogService.getComments(resolvedSlug));

    blogService
      .fetchPostBySlugFromFirestore(resolvedSlug)
      .then((remote) => {
        if (remote) {
          setPost(remote);
          setCoverBroken(false);
        }
        setIsLoading(false);
      })
      .catch(() => setIsLoading(false));

    blogService
      .fetchCommentsFromFirestore(resolvedSlug)
      .then((remoteComments) => {
        if (remoteComments.length > 0) {
          setComments(remoteComments);
        }
      })
      .catch(() => {});
  }, [rawParamSlug]);

  async function handleSubmitComment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!slug || !commentForm.name.trim() || !commentForm.text.trim()) return;

    setIsSubmitting(true);
    try {
      const saved = await blogService.addCommentToFirestore(slug, {
        name: commentForm.name.trim(),
        email: commentForm.email.trim() || undefined,
        text: commentForm.text.trim(),
      });
      setComments((prev) => [saved, ...prev.filter((c) => c.id !== saved.id)]);
      setCommentForm({ name: "", email: "", text: "" });
      setCommentSubmitted(true);
      setTimeout(() => setCommentSubmitted(false), 4000);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading && !post) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-6">
        <p className="text-sm font-medium text-slate-500">Loading article...</p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-6 py-20">
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
            Article Unavailable
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            Post Not Found
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            The requested article could not be located or has been unpublished.
          </p>
          <Link
            href="/blog"
            prefetch={false}
            className="mt-6 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Journal</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <article>
      {/* Obsidian Editorial Header */}
      <header className="hero-grid-bg border-b border-white/10 text-white">
        <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
          <Link
            href="/blog"
            prefetch={false}
            className="inline-flex items-center gap-2 text-xs font-medium text-slate-300 transition-colors hover:text-blue-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Journal</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
            <span
              className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${getBlogCategoryBadgeClass(post.category, "dark")}`}
            >
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
              <Calendar className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>{post.date}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
              <Clock className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              <span>{post.readTime}</span>
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
            {post.excerpt}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
            <p className="text-xs text-slate-300">
              Written by <span className="font-semibold text-white">{post.author}</span>
            </p>
            {shareUrl ? (
              <CopyButton
                value={shareUrl}
                label="Copy Article URL"
                copiedLabel="URL Copied"
                variant="dark"
              />
            ) : null}
          </div>
        </div>
      </header>

      {/* Pure White Editorial Body */}
      <div className="mx-auto max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
        {post.image && !coverBroken ? (
          <figure className="mb-10 overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] p-2">
            <div className="aspect-video w-full overflow-hidden rounded-lg bg-slate-950">
              {/* Supports both local assets and external URLs */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.image}
                alt={post.title}
                onError={() => setCoverBroken(true)}
                className="h-full w-full object-cover"
              />
            </div>
          </figure>
        ) : null}

        <div
          className="editorial-prose"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {post.tags.length > 0 ? (
          <div className="mt-10 border-t border-slate-200 pt-6">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
              <Tag className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
              <span>Topics</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-slate-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {/* Reader Discussion */}
        <section
          aria-labelledby="discussion-heading"
          className="mt-12 border-t border-slate-200 pt-10"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2
              id="discussion-heading"
              className="inline-flex items-center gap-2 text-xl font-semibold tracking-tight text-slate-900"
            >
              <MessageSquare className="h-5 w-5 text-blue-600" aria-hidden="true" />
              <span>Reader Discussion ({comments.length})</span>
            </h2>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>Live Sync</span>
            </span>
          </div>

          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-6">
            {commentSubmitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-900"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                <span>Comment posted successfully.</span>
              </div>
            ) : null}

            <form
              onSubmit={handleSubmitComment}
              aria-labelledby="discussion-heading"
              className="space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="comment-name"
                    className="mb-1.5 block text-xs font-semibold text-slate-800"
                  >
                    Name <span className="text-red-600" aria-hidden="true">*</span>
                  </label>
                  <input
                    id="comment-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    required
                    value={commentForm.name}
                    onChange={(e) =>
                      setCommentForm({ ...commentForm, name: e.target.value })
                    }
                    placeholder="Your name"
                    className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="comment-email"
                    className="mb-1.5 block text-xs font-semibold text-slate-800"
                  >
                    Email <span className="font-normal text-slate-500">(Private, Optional)</span>
                  </label>
                  <input
                    id="comment-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={commentForm.email}
                    onChange={(e) =>
                      setCommentForm({ ...commentForm, email: e.target.value })
                    }
                    placeholder="you@domain.com"
                    className="min-h-[46px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="comment-text"
                  className="mb-1.5 block text-xs font-semibold text-slate-800"
                >
                  Comment <span className="text-red-600" aria-hidden="true">*</span>
                </label>
                <textarea
                  id="comment-text"
                  name="text"
                  rows={3}
                  required
                  value={commentForm.text}
                  onChange={(e) =>
                    setCommentForm({ ...commentForm, text: e.target.value })
                  }
                  placeholder="Technical note, feedback, or question..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isSubmitting ? "Posting..." : "Post Comment"}</span>
              </button>
            </form>
          </div>

          <div className="mt-6 space-y-4">
            {comments.length === 0 ? (
              <p className="py-6 text-center text-sm text-slate-500">
                No comments yet. Be the first to share a note.
              </p>
            ) : (
              comments.map((c) => (
                <div
                  key={c.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-900">{c.name}</span>
                    <span className="font-mono text-slate-500">{c.date}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {c.text}
                  </p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </article>
  );
}
