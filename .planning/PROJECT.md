# Project: AceGlory Innovations Corporate Website

## Overview
- **Goal:** Clean, professional, trustworthy, non-futuristic corporate website for **AceGlory Innovations** ("Ace Solution for Glorious Tomorrow") that clearly communicates what the company does in seconds: Client Services, In-House Products, and Industry-Level Training & Internships (established since 2022).
- **Status:** Active (Greenfield Build)

## Tech Stack & Architecture
- **Languages / Frameworks:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4 (`@tailwindcss/turbopack`), `lucide-react`
- **Data / Infrastructure:** Centralized static TypeScript data modules in `src/data/` (`site.ts`, `services.ts`, `products.ts`, `blog.ts`, `careers.ts`) so Founder/Co-Founder profiles, contact details, products, services, and blog posts are cleanly editable in one place.
- **Key Modules:**
  - `src/app/` — App Router pages: `/` (Home), `/services`, `/products`, `/about`, `/careers`, `/blog`, `/blog/[slug]`, `/contact`
  - `src/components/` — Reusable UI blocks (`Navbar`, `Footer`, `SectionHeader`, `ContactForm`, `CareerForm`, `BlogFilter`, `BrandMark`)
  - `src/data/` — Structured business content & editable configuration

## Engineering Constraints & Standards
- **Build / Test / Lint Commands:**
  - `npm run lint`
  - `npm run build`
  - `npm run start`
- **Design & Content Rules:**
  - **No futuristic / sci-fi aesthetics**: Crisp light corporate theme (`#FFFFFF` / `#F8FAFC` surfaces, `#0F172A` deep navy, `#475569` slate, `#1D4ED8` cobalt trust accent, `#059669` subtle emerald status accent).
  - **Immediate visitor clarity**: Every visitor must immediately understand what AceGlory Innovations does (Services + Products + Training) without jargon or confusion.
  - **Trustworthy**: Real-world deliverables, clear process steps, transparent contact & leadership placeholders clearly documented for easy replacement.
