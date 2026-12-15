import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import { BLOG_POSTS } from "@/data/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="py-14 sm:py-18">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to all articles
        </Link>

        <div className="mt-6">
          <span className="rounded-md bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {post.category}
          </span>
          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {post.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
            <span>By {post.author}</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" />
              {post.publishedAt}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
          </div>
        </div>

        <p className="mt-7 rounded-xl border border-slate-200 bg-slate-50 p-5 text-base leading-relaxed text-slate-700">
          {post.excerpt}
        </p>

        <div className="mt-8 space-y-8">
          {post.sections.map((sec) => (
            <section key={sec.heading}>
              <h2 className="font-heading text-xl font-bold text-slate-900">{sec.heading}</h2>
              <div className="mt-3 space-y-4 text-base leading-relaxed text-slate-700">
                {sec.body.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-slate-200 bg-slate-50 p-7">
          <h3 className="font-heading text-lg font-bold text-slate-900">
            Have a question about this topic?
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Speak directly with our engineering or training team—we are happy to give honest
            guidance without a hard sales pitch.
          </p>
          <Link
            href="/contact"
            className="mt-4 inline-flex items-center rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
          >
            Contact AceGlory Innovations
          </Link>
        </div>
      </div>
    </article>
  );
}
