"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

const INQUIRY_OPTIONS = [
  "Web Development",
  "Software Development",
  "CRM Solutions",
  "Business Automation",
  "Cyber Security",
  "Android / iOS Development",
  "Performance Marketing",
  "Product Demo / Licensing",
  "Internship / Industry Training",
  "General Inquiry",
];

export function ContactForm({ initialTopic = "" }: { initialTopic?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [topic, setTopic] = useState(
    initialTopic || INQUIRY_OPTIONS[0]
  );
  const [message, setMessage] = useState(
    initialTopic && !INQUIRY_OPTIONS.includes(initialTopic)
      ? `Interested in: ${initialTopic}`
      : ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, company, topic, message }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Could not send inquiry. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. You can also reach us directly via WhatsApp or phone.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    const waText = encodeURIComponent(
      `Hi AceGlory Innovations, I just submitted an inquiry (${topic}) on your website. Name: ${name}, Phone: ${phone || "N/A"}.`
    );
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-7 text-slate-800">
        <div className="flex items-center gap-2.5 text-emerald-800">
          <CheckCircle2 className="h-6 w-6" />
          <h3 className="font-heading text-lg font-bold">Inquiry Saved &amp; Received</h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          Thank you, <strong>{name}</strong>. We have saved your message regarding{" "}
          <strong>{topic}</strong>. Our team typically responds{" "}
          <strong>{SITE_CONFIG.contact.responseTime.toLowerCase()}</strong>.
        </p>
        <p className="mt-2 text-xs text-slate-600">
          Need an immediate conversation? Call us at{" "}
          <a href={SITE_CONFIG.contact.phoneHref} className="font-semibold text-blue-700 underline">
            {SITE_CONFIG.contact.phoneDisplay}
          </a>{" "}
          or email{" "}
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            className="font-semibold text-blue-700 underline"
          >
            {SITE_CONFIG.contact.email}
          </a>
          .
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={`https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
          >
            <MessageCircle className="h-4 w-4" />
            Fast-Track on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setPhone("");
              setCompany("");
              setMessage("");
            }}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8"
    >
      <h2 className="font-heading text-xl font-bold text-slate-900">Send Us a Message</h2>
      <p className="mt-1.5 text-sm text-slate-600">
        Share what you need help with—whether it is a new website, custom CRM, product demo, or
        training inquiry.
      </p>

      {errorMsg && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full name"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-slate-700">
            Phone / WhatsApp
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={SITE_CONFIG.contact.phoneDisplay}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="contact-company" className="block text-xs font-semibold text-slate-700">
            Company / Organization
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Optional"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-topic" className="block text-xs font-semibold text-slate-700">
          What Can We Help You With? *
        </label>
        <select
          id="contact-topic"
          value={INQUIRY_OPTIONS.includes(topic) ? topic : "Product Demo / Licensing"}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
        >
          {INQUIRY_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700">
          Project or Inquiry Details *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Briefly describe what you are looking to build, fix, or inquire about."
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Sending..." : "Send Inquiry"}
      </button>
    </form>
  );
}
