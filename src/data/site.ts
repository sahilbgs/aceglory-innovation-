/**
 * Central site configuration for AceGlory Innovations.
 * Update company contact details, leadership names/bios, and social links here.
 */

export interface LeadershipMember {
  id: string;
  role: "Founder" | "Co-Founder";
  name: string;
  initials: string;
  focusArea: string;
  bio: string;
  experienceNote: string;
  linkedinUrl: string;
}

export const SITE_CONFIG = {
  companyName: "AceGlory Innovations",
  shortName: "AceGlory",
  tagline: "Ace Solution for Glorious Tomorrow",
  establishedYear: 2022,
  positioningLine:
    "We build custom software and digital systems for businesses, create practical software products, and provide industry-level training.",
  contact: {
    email: "contact@acegloryinnovations.com",
    salesEmail: "projects@acegloryinnovations.com",
    careersEmail: "careers@acegloryinnovations.com",
    phoneDisplay: "+91 98765 43210",
    phoneHref: "tel:+919876543210",
    whatsappNumber: "919876543210",
    addressLine1: "402, Business Square, Ring Road",
    addressLine2: "Ahmedabad, Gujarat 380009, India",
    workingHours: "Monday – Saturday, 10:00 AM – 7:00 PM IST",
    responseTime: "Within 1 business day",
  },
  social: {
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  trustStats: [
    { label: "Established", value: "Since 2022", detail: "Consistent delivery & client trust" },
    { label: "Core Services", value: "7 Practices", detail: "Web, Software, CRM, Security & Growth" },
    { label: "In-House Products", value: "6 Tools", detail: "Built and maintained by our own team" },
    { label: "Training Focus", value: "100% Practical", detail: "Real workflows, no theoretical fluff" },
  ],
  threePillars: [
    {
      number: "01",
      title: "IT & Digital Services",
      summary:
        "We design, build, secure, and market websites, custom software, CRMs, automation workflows, and mobile apps tailored to how your business works.",
      ctaLabel: "Explore 7 Services",
      href: "/services",
    },
    {
      number: "02",
      title: "Ready-to-Use Software Products",
      summary:
        "We develop practical utility tools—from digital business cards and studio photo workflows to document converters and audio tools—built for everyday reliability.",
      ctaLabel: "Browse 6 Products",
      href: "/products",
    },
    {
      number: "03",
      title: "Industry-Level Training",
      summary:
        "We mentor students and fresh graduates through structured internships and hands-on engineering training grounded in real client standards.",
      ctaLabel: "View Careers & Training",
      href: "/careers",
    },
  ],
  leadership: [
    {
      id: "founder",
      role: "Founder",
      name: "Aarav Patel",
      initials: "AP",
      focusArea: "Software Architecture, Product Vision & Client Strategy",
      bio: "Founded AceGlory Innovations in 2022 with a straightforward goal: deliver reliable software and digital systems that businesses can actually depend on without unnecessary complexity.",
      experienceNote: "Leads overall technical direction, client engagements, and product standards.",
      linkedinUrl: "https://linkedin.com",
    },
    {
      id: "co-founder-1",
      role: "Co-Founder",
      name: "Rohan Mehta",
      initials: "RM",
      focusArea: "Engineering Delivery, CRM & Business Automation",
      bio: "Oversees end-to-end software development, CRM implementations, and workflow automation systems, ensuring projects ship on time with clean, maintainable code.",
      experienceNote: "Guides engineering teams and supervises industry-level developer training.",
      linkedinUrl: "https://linkedin.com",
    },
    {
      id: "co-founder-2",
      role: "Co-Founder",
      name: "Neha Shah",
      initials: "NS",
      focusArea: "Operations, Cyber Security & Performance Growth",
      bio: "Manages client operations, security practices, and measurable marketing programs so every solution we launch drives real, trackable business outcomes.",
      experienceNote: "Champions client clarity, transparent reporting, and long-term partnerships.",
      linkedinUrl: "https://linkedin.com",
    },
  ] satisfies LeadershipMember[],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Products", href: "/products" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;
