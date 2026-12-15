import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Compass, Target, ShieldCheck, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about AceGlory Innovations (established since 2022), our vision, our service-and-product approach, and the Founder and Co-Founders leading the company.",
};

export default function AboutPage() {
  return (
    <>
      {/* Company About Header */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700">
            <Calendar className="h-3.5 w-3.5 text-blue-700" />
            Established Since {SITE_CONFIG.establishedYear}
          </div>

          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            About {SITE_CONFIG.companyName}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Founded in {SITE_CONFIG.establishedYear}, {SITE_CONFIG.companyName} operates on a clear
            promise: <strong className="font-semibold text-slate-900">&ldquo;{SITE_CONFIG.tagline}&rdquo;</strong>.
            We combine custom client technology services, practical in-house software products, and
            industry-level training under one accountable team.
          </p>
        </div>
      </section>

      {/* Company Overview, Vision & Approach */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <Target className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-heading text-xl font-bold text-slate-900">
                Who We Are
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                We are a service- and product-based technology company. Businesses come to us for
                websites, custom software, CRMs, automation, mobile apps, cyber security, and
                performance marketing—while thousands of everyday users benefit from our own
                software utilities.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <Compass className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-heading text-xl font-bold text-slate-900">
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                To be the technology partner businesses trust for honest advice, dependable
                engineering, and measurable outcomes—while preparing the next generation of
                engineers with practical, real-world skills.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-800">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h2 className="mt-4 font-heading text-xl font-bold text-slate-900">
                Established Since {SITE_CONFIG.establishedYear}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Since starting in {SITE_CONFIG.establishedYear}, we have focused on steady,
                transparent growth—building lasting relationships with clients rather than chasing
                short-lived trends or empty promises.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* People Behind the Company: Founder | Co-Founder | Co-Founder */}
      <section className="border-y border-slate-200 bg-slate-50 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Leadership"
            title="People Behind the Company"
            description="AceGlory Innovations is led hands-on by our Founder and Co-Founders, who remain directly involved in architecture, client delivery, product quality, and training."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SITE_CONFIG.leadership.map((leader) => (
              <article
                key={leader.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-2xs"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-900 font-heading text-lg font-bold text-white"
                      aria-hidden="true"
                    >
                      {leader.initials}
                    </div>
                    <div>
                      <span className="inline-block rounded-md bg-blue-50 px-2.5 py-0.5 text-xs font-bold text-blue-700">
                        {leader.role}
                      </span>
                      <h3 className="mt-1 font-heading text-lg font-bold text-slate-900">
                        {leader.name}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-4 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                    {leader.focusArea}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{leader.bio}</p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="text-xs text-slate-500">{leader.experienceNote}</p>
                  <a
                    href={leader.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800"
                  >
                    LinkedIn Profile
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
            Want to Work With Our Team?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
            Reach out to discuss a software project, explore one of our products, or inquire about
            practical internships.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
            >
              Contact Us
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
