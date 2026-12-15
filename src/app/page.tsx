import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Building2,
  Briefcase,
  Package,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";
import { SectionHeader } from "@/components/SectionHeader";
import { DynamicIcon } from "@/components/DynamicIcon";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Understand Your Goal",
    detail: "We listen to your workflow, timeline, and budget in plain language before writing a single line of code.",
  },
  {
    step: "02",
    title: "Plan With Clear Scope",
    detail: "You receive a structured scope, milestones, and honest cost expectations—no hidden surprises.",
  },
  {
    step: "03",
    title: "Build & Test Thoroughly",
    detail: "Our team builds, reviews, and checks security and responsiveness across real devices.",
  },
  {
    step: "04",
    title: "Launch & Ongoing Support",
    detail: "We assist with deployment, team onboarding, and dependable maintenance after go-live.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. HERO SECTION — Instant clarity on what AceGlory Innovations does */}
      <section className="border-b border-slate-200 bg-slate-50/70">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left: Key Title & Clear Positioning */}
            <div className="lg:col-span-7">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-2xs">
                <span className="h-2 w-2 rounded-full bg-emerald-600" aria-hidden="true" />
                Established Since {SITE_CONFIG.establishedYear} • Services, Products &amp; Training
              </div>

              <h1 className="mt-5 font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
                Software Services, Practical Products &amp; Industry-Level Training —{" "}
                <span className="text-blue-700">Under One Roof.</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                <strong className="font-semibold text-slate-900">AceGlory Innovations</strong>{" "}
                (&ldquo;{SITE_CONFIG.tagline}&rdquo;) helps businesses build reliable websites,
                custom software, CRMs, automation, and mobile apps—while offering 6 ready-to-use
                software tools and practical training for aspiring engineers.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-800"
                >
                  Explore Our Services
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50"
                >
                  View Our Products
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center px-2 py-2 text-sm font-semibold text-blue-700 hover:text-blue-800"
                >
                  Talk to Our Team →
                </Link>
              </div>

              {/* Quick Trust Strip */}
              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-4">
                {SITE_CONFIG.trustStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-heading text-lg font-bold text-slate-900">{stat.value}</p>
                    <p className="text-xs font-medium text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: At-a-Glance "What We Do" Clarity Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                      At a Glance
                    </p>
                    <h2 className="mt-0.5 font-heading text-lg font-bold text-slate-900">
                      What AceGlory Innovations Does
                    </h2>
                  </div>
                  <Building2 className="h-5 w-5 text-slate-400" aria-hidden="true" />
                </div>

                <div className="mt-5 space-y-4">
                  <Link
                    href="/services"
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200 p-4 transition-colors hover:border-blue-200 hover:bg-blue-50/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                      <Briefcase className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        1. Client IT &amp; Growth Services
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        Web Dev, Software, CRM, Automation, Cyber Security, Android/iOS &amp;
                        Performance Marketing.
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/products"
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200 p-4 transition-colors hover:border-blue-200 hover:bg-blue-50/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                      <Package className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        2. In-House Software Products
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        Digital Business Card, BGS Photo Selection Tool, Passport Photo Maker, File
                        Converter, Instagram Downloader &amp; Text to Audio.
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/careers"
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200 p-4 transition-colors hover:border-blue-200 hover:bg-blue-50/40"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        3. Internships &amp; Industry Training
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        Hands-on project mentoring in software, web, mobile, security &amp; marketing
                        grounded in real workplace expectations.
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES HIGHLIGHT */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Services"
            title="Clear Digital &amp; Software Services for Growing Businesses"
            description="Every business problem needs a practical solution—not overcomplicated buzzwords. Here are the 7 core services our team delivers."
            action={
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                See all 7 services in detail
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.id}
                href={`/services#${service.id}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-blue-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                    <DynamicIcon name={service.iconName} className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.shortDesc}</p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-blue-700">
                  View deliverables <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}

            {/* 8th Grid Card: Direct Consultation */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-900 p-6 text-white sm:col-span-2 lg:col-span-2">
              <div>
                <p className="text-xs font-semibold tracking-wider text-blue-300 uppercase">
                  Not sure which service fits?
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold">
                  Tell us what manual bottleneck or business goal you are trying to solve.
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                  Whether you need a fresh corporate website, a custom CRM to stop losing leads,
                  or a security check before launch, we will recommend the simplest effective path.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
                >
                  Book a Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PRODUCTS HIGHLIGHT */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Our Products"
            title="In-House Software Tools Built for Everyday Productivity"
            description="Beyond client projects, AceGlory Innovations builds and maintains 6 practical digital products used by studios, professionals, and teams."
            action={
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                Explore all 6 products
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <Link
                key={product.id}
                href={`/products#${product.id}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-all hover:border-blue-300 hover:shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-800 group-hover:bg-blue-50 group-hover:text-blue-700">
                      <DynamicIcon name={product.iconName} className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {product.category}
                    </span>
                  </div>
                  <h3 className="mt-4 font-heading text-lg font-bold text-slate-900">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.tagline}</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                  <span className="font-medium text-emerald-700">{product.status}</span>
                  <span className="font-semibold text-blue-700">Learn more →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CLIENTS TRUST ACEGLORY (Process & Establishment Since 2022) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
                Why AceGlory Innovations
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Built on Straightforward Work &amp; Long-Term Trust Since 2022
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Clients choose us because we explain things honestly, ship working software on clear
                timelines, and stay accountable after launch.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Direct communication with the people designing and building your project</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Security and maintainability considered from day one</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>Proven capability across both custom client systems and live products</span>
                </li>
              </ul>

              <div className="mt-7">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
                >
                  Meet Our Founder &amp; Co-Founders
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl border border-slate-200 bg-white p-6"
                >
                  <span className="inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                    Step {item.step}
                  </span>
                  <h3 className="mt-3 font-heading text-base font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. TRAINING & INTERNSHIP HIGHLIGHT */}
      <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 rounded-2xl border border-slate-200 bg-white p-8 shadow-2xs lg:flex-row lg:items-center lg:p-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-emerald-700 uppercase">
                <ShieldCheck className="h-4 w-4" />
                Careers &amp; Industry-Level Training
              </div>
              <h2 className="mt-2 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
                Practical Internships &amp; Training — Focused on Real Work
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Students and fresh graduates join AceGlory to learn real software workflows,
                code reviews, security basics, and client project discipline—without empty hype or
                outdated classroom theory.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link
                href="/careers"
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Explore Training &amp; Internships
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
