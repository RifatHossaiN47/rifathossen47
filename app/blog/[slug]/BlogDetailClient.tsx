"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Calendar, Check, Clock, MessageSquare, Send, Tag } from "lucide-react";
import { CopyButton } from "@/components/CopyButton";
import {
  blogService,
  getCategoryBadgeEmoji,
  type BlogComment,
  type BlogPost,
} from "@/lib/blog-service";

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
        <p className="font-mono text-xs tracking-wider text-neutral-500 uppercase">
          Loading article...
        </p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-6 py-20">
        <div className="w-full max-w-md border border-black p-8">
          <p className="font-mono text-xs tracking-wider text-neutral-500 uppercase">
            ARTICLE UNAVAILABLE
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-black">
            Post Not Found
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            The requested article could not be located or has been unpublished.
          </p>
          <Link
            href="/blog"
            prefetch={false}
            className="mt-6 inline-flex min-h-[40px] items-center gap-2 border border-black bg-black px-4 py-2 font-mono text-xs tracking-wider text-white uppercase hover:bg-neutral-800"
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
      {/* Jet-Black Editorial Header */}
      <header className="hero-grid-bg border-b border-white/15 bg-black text-white">
        <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
          <Link
            href="/blog"
            prefetch={false}
            className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-neutral-400 uppercase transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Journal</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs tracking-wider uppercase">
            <span className="border border-white bg-white px-2.5 py-0.5 font-semibold text-black">
              <span aria-hidden="true" className="mr-1.5">
                {getCategoryBadgeEmoji(post.category)}
              </span>
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-neutral-400">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{post.date}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-neutral-400">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{post.readTime}</span>
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            {post.title}
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-neutral-300 sm:text-base">
            {post.excerpt}
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
            <p className="font-mono text-xs text-neutral-300">
              Written by <span className="text-white">{post.author}</span>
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
          <figure className="mb-10 border border-neutral-200 bg-[#FAFAFA] p-2">
            <div className="aspect-video w-full overflow-hidden bg-neutral-950">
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
          <div className="mt-10 border-t border-neutral-200 pt-6">
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
              <Tag className="h-3 w-3" aria-hidden="true" />
              <span>TOPICS</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="border border-neutral-300 bg-[#FAFAFA] px-2.5 py-1 font-mono text-xs text-black"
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
          className="mt-12 border-t border-black pt-10"
        >
          <div className="mb-6 flex items-center justify-between">
            <h2
              id="discussion-heading"
              className="inline-flex items-center gap-2 text-xl font-semibold tracking-tight text-black"
            >
              <MessageSquare className="h-5 w-5" aria-hidden="true" />
              <span>Reader Discussion ({comments.length})</span>
            </h2>
            <span className="font-mono text-xs text-neutral-500 uppercase">
              Firestore Synced
            </span>
          </div>

          <div className="border border-neutral-200 bg-[#FAFAFA] p-6">
            {commentSubmitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mb-4 flex items-center gap-2 border border-black bg-white p-3 font-mono text-xs text-black"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Comment posted.</span>
              </div>
            ) : null}

            <form onSubmit={handleSubmitComment} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="comment-name"
                    className="mb-1 block font-mono text-xs tracking-wider text-black uppercase"
                  >
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="comment-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={commentForm.name}
                    onChange={(e) =>
                      setCommentForm({ ...commentForm, name: e.target.value })
                    }
                    placeholder="Your name"
                    className="min-h-[44px] w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-black focus:border-black focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="comment-email"
                    className="mb-1 block font-mono text-xs tracking-wider text-black uppercase"
                  >
                    Email (Private, Optional)
                  </label>
                  <input
                    id="comment-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    value={commentForm.email}
                    onChange={(e) =>
                      setCommentForm({ ...commentForm, email: e.target.value })
                    }
                    placeholder="you@domain.com"
                    className="min-h-[44px] w-full border border-neutral-300 bg-white px-3 py-2 text-sm text-black focus:border-black focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="comment-text"
                  className="mb-1 block font-mono text-xs tracking-wider text-black uppercase"
                >
                  Comment <span aria-hidden="true">*</span>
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
                  className="w-full border border-neutral-300 bg-white px-3 py-2.5 text-sm leading-relaxed text-black focus:border-black focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 border border-black bg-black px-5 py-2 font-mono text-xs tracking-wider text-white uppercase hover:bg-neutral-800 disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isSubmitting ? "Posting..." : "Post Comment"}</span>
              </button>
            </form>
          </div>

          <div className="mt-6 space-y-4">
            {comments.length === 0 ? (
              <p className="py-6 text-center font-mono text-xs text-neutral-500">
                No comments yet.
              </p>
            ) : (
              comments.map((c) => (
                <div
                  key={c.id}
                  className="border border-neutral-200 bg-white p-5"
                >
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-semibold text-black">{c.name}</span>
                    <span className="text-neutral-500">{c.date}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-700">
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
