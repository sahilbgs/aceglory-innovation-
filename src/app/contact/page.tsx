import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock, CheckCircle2, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";
import { SaveVCardButton } from "@/components/SaveVCardButton";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact AceGlory Innovations for custom software, web development, CRM, automation, cyber security, product demos, or industry-level training.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>;
}) {
  const { topic } = await searchParams;

  return (
    <>
      <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-blue-700 uppercase">
            Contact Us
          </p>
          <h1 className="mt-2 max-w-3xl font-heading text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Let&apos;s Discuss Your Project, Product Need, or Training Inquiry
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Tell us clearly what you want to achieve. You will hear back directly from our team—not
            automated bots—{SITE_CONFIG.contact.responseTime.toLowerCase()}.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Direct Contact Details & Trust Box */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
                <h2 className="font-heading text-lg font-bold text-slate-900">
                  Direct Contact Details
                </h2>

                <ul className="mt-5 space-y-4 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Email</p>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="font-medium text-slate-900 hover:text-blue-700 break-all"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                    <div className="flex flex-col gap-1">
                      <p className="text-xs font-semibold text-slate-500">Phone / WhatsApp</p>
                      <a
                        href={SITE_CONFIG.contact.phoneHref}
                        className="font-medium text-slate-900 hover:text-blue-700"
                      >
                        {SITE_CONFIG.contact.phoneDisplay}
                      </a>
                      <a
                        href={SITE_CONFIG.contact.secondaryPhoneHref}
                        className="font-medium text-slate-900 hover:text-blue-700"
                      >
                        {SITE_CONFIG.contact.secondaryPhoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Office Address</p>
                      <p className="font-medium text-slate-900">
                        {SITE_CONFIG.contact.addressLine1}
                      </p>
                      <p className="text-slate-600">{SITE_CONFIG.contact.addressLine2}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Working Hours</p>
                      <p className="text-slate-800">{SITE_CONFIG.contact.workingHours}</p>
                    </div>
                  </li>
                </ul>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-100 pt-5">
                  <a
                    href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-700"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                  <SaveVCardButton />
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-heading text-base font-bold text-slate-900">
                  What Happens Next?
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>We review your note and reply within 1 business day.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>We schedule a brief, focused discovery call if needed.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    <span>You receive a clear scope, timeline, and honest pricing estimate.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Interactive Contact Form */}
            <div className="lg:col-span-7">
              <ContactForm initialTopic={topic || ""} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
