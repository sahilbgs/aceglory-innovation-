"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { OPEN_ROLES, TRAINING_TRACKS } from "@/data/careers";
import { SITE_CONFIG } from "@/data/site";

export function CareerForm({ initialInterest = "" }: { initialInterest?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(
    initialInterest || OPEN_ROLES[0].title
  );
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;

    setSubmitting(true);
    setErrorMsg("");
    try {
      const res = await fetch("/api/careers/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, interest, portfolioUrl, note }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "Could not submit application. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setErrorMsg("Network error. You can also email your resume directly.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-7 text-slate-800">
        <div className="flex items-center gap-2.5 text-emerald-800">
          <CheckCircle2 className="h-6 w-6" />
          <h3 className="font-heading text-lg font-bold">Application Saved &amp; Recorded</h3>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-700">
          Thank you, <strong>{name}</strong>. Your interest in{" "}
          <strong>{interest}</strong> has been saved. Our hiring and training team reviews
          applications within 2–3 business days.
        </p>
        <p className="mt-2 text-xs text-slate-600">
          You can also email your resume directly to{" "}
          <a
            href={`mailto:${SITE_CONFIG.contact.careersEmail}`}
            className="font-semibold text-blue-700 underline"
          >
            {SITE_CONFIG.contact.careersEmail}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setPhone("");
            setPortfolioUrl("");
            setNote("");
          }}
          className="mt-5 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
        >
          Submit another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8"
    >
      <h3 className="font-heading text-xl font-bold text-slate-900">
        Apply for Internship, Training, or Open Role
      </h3>
      <p className="mt-1.5 text-sm text-slate-600">
        Share your preferred track and background. No automated rejection—a real team member reviews
        every submission.
      </p>

      {errorMsg && (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          {errorMsg}
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="career-name" className="block text-xs font-semibold text-slate-700">
            Full Name *
          </label>
          <input
            id="career-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="career-email" className="block text-xs font-semibold text-slate-700">
            Email Address *
          </label>
          <input
            id="career-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="career-phone" className="block text-xs font-semibold text-slate-700">
            Phone / WhatsApp *
          </label>
          <input
            id="career-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={SITE_CONFIG.contact.phoneDisplay}
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="career-interest" className="block text-xs font-semibold text-slate-700">
            Role or Training Track *
          </label>
          <select
            id="career-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
          >
            <optgroup label="Open Roles & Internships">
              {OPEN_ROLES.map((role) => (
                <option key={role.id} value={role.title}>
                  {role.title} ({role.type})
                </option>
              ))}
            </optgroup>
            <optgroup label="Industry-Level Training Tracks">
              {TRAINING_TRACKS.map((track) => (
                <option key={track.id} value={`Training: ${track.title}`}>
                  Training: {track.title}
                </option>
              ))}
            </optgroup>
          </select>
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="career-portfolio" className="block text-xs font-semibold text-slate-700">
          GitHub / Portfolio / LinkedIn URL (Optional)
        </label>
        <input
          id="career-portfolio"
          type="url"
          value={portfolioUrl}
          onChange={(e) => setPortfolioUrl(e.target.value)}
          placeholder="https://github.com/username"
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
        />
      </div>

      <div className="mt-4">
        <label htmlFor="career-note" className="block text-xs font-semibold text-slate-700">
          Current Skills &amp; What You Want to Build
        </label>
        <textarea
          id="career-note"
          rows={4}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Tell us about your college/degree, skills you already know, and what track interests you."
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 disabled:opacity-60"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}
