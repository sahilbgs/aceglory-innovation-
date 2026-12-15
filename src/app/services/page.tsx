import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICES } from "@/data/services";
import { DynamicIcon } from "@/components/DynamicIcon";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web Development, Software Development, CRM, Automation, Cyber Security, Android/iOS Development, and Performance Marketing by AceGlory Innovations.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
            Services — AceGlory Innovations
          </p>
          <h1 className="mt-2 max-w-3xl font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Practical Technology &amp; Growth Services Built Around Your Business
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            We partner with growing companies to build dependable software, streamline daily
            operations, secure digital assets, and generate measurable customer demand.
          </p>

          {/* Quick Jump Pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-700"
              >
                {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8 lg:p-10"
            >
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                      <DynamicIcon name={service.iconName} className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-slate-400">
                        Service 0{index + 1}
                      </span>
                      <h2 className="font-heading text-2xl font-bold text-slate-900">
                        {service.title}
                      </h2>
                    </div>
                  </div>

                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    {service.fullDesc}
                  </p>

                  <div className="mt-5 rounded-lg border border-slate-100 bg-slate-50 px-4 py-3 text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">Best suited for: </span>
                    {service.bestFor}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-6 lg:col-span-5">
                  <h3 className="text-sm font-bold tracking-wide text-slate-900 uppercase">
                    What You Get
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-slate-200 pt-5">
                    <Link
                      href={`/contact?topic=${encodeURIComponent(service.title)}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800"
                    >
                      Request {service.title} Proposal
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
