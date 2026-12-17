import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { SERVICES } from "@/data/services";
import { PRODUCTS } from "@/data/products";
import { BrandMark } from "./BrandMark";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <BrandMark dark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {SITE_CONFIG.positioningLine}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-emerald-300">
                Established Since {SITE_CONFIG.establishedYear}
              </div>
              <a
                href={SITE_CONFIG.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-blue-400 hover:text-white"
              >
                LinkedIn
              </a>
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-md border border-slate-700 bg-slate-800/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-pink-400 hover:text-white"
              >
                Instagram
              </a>
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold tracking-wide text-white uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold tracking-wide text-white uppercase">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products#${product.id}`}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold tracking-wide text-white uppercase">
              Contact & Company
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-white break-all"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <div className="flex flex-col gap-1">
                  <a href={SITE_CONFIG.contact.phoneHref} className="hover:text-white">
                    {SITE_CONFIG.contact.phoneDisplay}
                  </a>
                  <a href={SITE_CONFIG.contact.secondaryPhoneHref} className="hover:text-white">
                    {SITE_CONFIG.contact.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>
                  {SITE_CONFIG.contact.addressLine1}, {SITE_CONFIG.contact.addressLine2}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                <span>{SITE_CONFIG.contact.workingHours}</span>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium text-slate-400">
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
              <Link href="/careers" className="hover:text-white">
                Careers & Training
              </Link>
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {SITE_CONFIG.companyName}. All rights reserved.
          </p>
          <p>{SITE_CONFIG.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
