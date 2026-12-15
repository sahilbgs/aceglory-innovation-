import type { Metadata } from "next";
import { GraduationCap, Briefcase, CheckCircle2, Clock, MapPin } from "lucide-react";
import { TRAINING_TRACKS, OPEN_ROLES, TRAINING_PILLARS } from "@/data/careers";
import { SectionHeader } from "@/components/SectionHeader";
import { CareerForm } from "@/components/CareerForm";

export const metadata: Metadata = {
  title: "Careers & Industry Training",
  description:
    "Practical internships, open positions, and industry-level software, security, and marketing training at AceGlory Innovations.",
};

export default async function CareersPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const { role } = await searchParams;

  return (
    <>
      {/* Header */}
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700">
            <GraduationCap className="h-4 w-4 text-blue-700" />
            Internships &amp; Industry-Level Training
          </div>
          <h1 className="mt-4 max-w-3xl font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Build Real Engineering Habits — Not Resume Fluff
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Our internships and industry-level training programs focus strictly on practical work:
            writing maintainable code, learning how client software is tested and shipped, and
            working alongside experienced engineers.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {TRAINING_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h2 className="font-heading text-base font-bold text-slate-900">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industry-Level Training Tracks */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Structured Programs"
            title="Industry-Level Training Tracks"
            description="Each track follows real project standards used across our client services and in-house products."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TRAINING_TRACKS.map((track) => (
              <article
                key={track.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-blue-700" />
                      {track.duration}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2.5 py-0.5 text-slate-700">
                      {track.mode}
                    </span>
                  </div>

                  <h3 className="mt-3 font-heading text-lg font-bold text-slate-900">
                    {track.title}
                  </h3>

                  <ul className="mt-4 space-y-2">
                    {track.skillsCovered.map((skill) => (
                      <li key={skill} className="flex items-center gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600">
                  <strong className="text-slate-900">Outcome: </strong>
                  {track.outcome}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles & Application Form */}
      <section className="border-t border-slate-200 bg-slate-50 py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-blue-700 uppercase">
                <Briefcase className="h-4 w-4" />
                Open Opportunities
              </div>
              <h2 className="mt-2 font-heading text-2xl font-bold text-slate-900 sm:text-3xl">
                Current Internships &amp; Team Openings
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Select a role below or apply directly to any training track using the form.
              </p>

              <div className="mt-6 space-y-4">
                {OPEN_ROLES.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-heading text-base font-bold text-slate-900">
                        {item.title}
                      </h3>
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                        {item.type}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-slate-600">{item.summary}</p>
                    <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
                      <span>{item.department}</span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {item.location}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <CareerForm initialInterest={role || ""} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
