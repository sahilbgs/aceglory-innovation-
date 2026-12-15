import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { DynamicIcon } from "@/components/DynamicIcon";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore in-house software products by AceGlory Innovations: Digital Business Card, BGS Photo Selection Tool, Passport Photo Maker, File Converter, Instagram Video Downloader, and Text to Audio.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
            In-House Products — AceGlory Innovations
          </p>
          <h1 className="mt-2 max-w-3xl font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Ready-to-Use Software Products Built by Our Team
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Alongside custom client projects, we build focused software tools that solve everyday
            problems for photography studios, professionals, creators, and office teams.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {PRODUCTS.map((product) => (
              <a
                key={product.id}
                href={`#${product.id}`}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700"
              >
                {product.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Product Showcase Grid */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-2">
            {PRODUCTS.map((product) => (
              <article
                key={product.id}
                id={product.id}
                className="scroll-mt-24 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                        <DynamicIcon name={product.iconName} className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-500">{product.category}</p>
                        <h2 className="font-heading text-xl font-bold text-slate-900">
                          {product.name}
                        </h2>
                      </div>
                    </div>

                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      {product.status}
                    </span>
                  </div>

                  <p className="mt-4 text-sm font-medium text-slate-900">{product.tagline}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {product.description}
                  </p>

                  <div className="mt-5 rounded-lg bg-slate-50 px-4 py-3 text-xs text-slate-700">
                    <span className="font-semibold text-slate-900">Built for: </span>
                    {product.whoUsesIt}
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {product.highlights.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                  <Link
                    href={`/contact?topic=${encodeURIComponent(`Product Inquiry: ${product.name}`)}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                  >
                    Request Demo / Access
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`/contact?topic=${encodeURIComponent(`Custom Branding: ${product.name}`)}`}
                    className="text-xs font-semibold text-blue-700 hover:text-blue-800"
                  >
                    Need white-label or custom setup?
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
