import type { Metadata } from "next";
import { BLOG_POSTS } from "@/data/blog";
import { BlogDirectory } from "@/components/BlogDirectory";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical insights on custom software, CRM systems, cyber security, product design, and industry-level training from AceGlory Innovations.",
};

export default function BlogPage() {
  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
            AceGlory Blog
          </p>
          <h1 className="mt-2 max-w-3xl font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Practical Guides &amp; Engineering Notes
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Straightforward articles for business owners, product teams, and students—covering
            software decisions, security basics, and honest career preparation.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogDirectory posts={BLOG_POSTS} />
        </div>
      </section>
    </>
  );
}
