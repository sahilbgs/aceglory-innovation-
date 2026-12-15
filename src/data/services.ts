export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  bestFor: string;
  deliverables: string[];
  iconName:
    | "Globe"
    | "Code2"
    | "Users"
    | "Workflow"
    | "ShieldCheck"
    | "Smartphone"
    | "TrendingUp";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "web-development",
    title: "Web Development",
    shortDesc:
      "Fast, mobile-responsive company websites, portals, and web applications designed for clarity and conversions.",
    fullDesc:
      "Your website is often the first place a customer evaluates whether they can trust your business. We build clean, fast-loading websites and web portals that explain your offering clearly, work smoothly on every screen, and convert visitors into inquiries.",
    bestFor: "Businesses needing a credible corporate site, service portal, or custom web platform.",
    deliverables: [
      "Custom responsive UI built for clarity & speed",
      "SEO-friendly structure and clean URLs",
      "Admin panels, forms, and CMS integration",
      "Post-launch maintenance and reliable hosting setup",
    ],
    iconName: "Globe",
  },
  {
    id: "software-development",
    title: "Software Development",
    shortDesc:
      "Custom desktop, cloud, and internal business software built around your exact operational rules.",
    fullDesc:
      "Off-the-shelf tools rarely match every rule of a growing business. We engineer custom software applications—from billing and inventory tools to multi-branch management portals—built for stability, data accuracy, and long-term maintainability.",
    bestFor: "Companies replacing messy spreadsheets or rigid legacy tools with reliable software.",
    deliverables: [
      "Requirements discovery & system architecture",
      "Custom web/desktop software with role-based access",
      "Database design, reporting, and API integrations",
      "Complete documentation, testing, and team onboarding",
    ],
    iconName: "Code2",
  },
  {
    id: "crm",
    title: "CRM Solutions",
    shortDesc:
      "Tailored Customer Relationship Management systems to track leads, follow-ups, pipelines, and client history.",
    fullDesc:
      "Stop losing leads across scattered WhatsApp chats and Excel sheets. We set up and customize CRM systems that keep every inquiry, follow-up reminder, quotation, and customer conversation organized in one place for your sales and support teams.",
    bestFor: "Sales, service, real estate, education, and B2B teams managing daily leads and renewals.",
    deliverables: [
      "Lead capture from website, ads, and WhatsApp",
      "Visual sales pipeline & follow-up reminders",
      "Team permissions, activity logs, and daily reports",
      "Custom fields matched to your exact sales cycle",
    ],
    iconName: "Users",
  },
  {
    id: "automation",
    title: "Business Automation",
    shortDesc:
      "Connect your tools and automate repetitive manual tasks like invoicing, notifications, and report generation.",
    fullDesc:
      "Manual data entry slows down teams and introduces avoidable errors. We design practical workflow automations that connect your forms, CRM, spreadsheets, email, and accounting tools so routine work runs reliably in the background.",
    bestFor: "Teams spending hours every week copying data between apps or sending manual updates.",
    deliverables: [
      "Automated lead routing & instant client alerts",
      "Invoice, PDF, and daily summary generation",
      "Third-party API & webhook integrations",
      "Error logging and fail-safe monitoring",
    ],
    iconName: "Workflow",
  },
  {
    id: "cyber-security",
    title: "Cyber Security",
    shortDesc:
      "Practical security assessments, vulnerability audits, and hardening for websites, APIs, and business systems.",
    fullDesc:
      "Security is not an afterthought—it protects your customer trust and business continuity. We perform thorough vulnerability assessments, web and API security testing, server hardening, and access-control reviews with clear, actionable remediation steps.",
    bestFor: "Organizations handling customer data, online payments, or internal portals.",
    deliverables: [
      "Web application & API vulnerability testing",
      "Authentication, session, and access-control audit",
      "Clear risk report with step-by-step fixes",
      "Re-verification after patches are applied",
    ],
    iconName: "ShieldCheck",
  },
  {
    id: "mobile-app-development",
    title: "Android / iOS Development",
    shortDesc:
      "Dependable Android and iOS mobile apps built for smooth performance, clean UX, and App Store readiness.",
    fullDesc:
      "Whether your customers book services on the go or your field staff need an internal mobile tool, we build Android and iOS applications with intuitive navigation, secure backend APIs, and full Play Store and App Store deployment support.",
    bestFor: "Consumer apps, service booking platforms, and field-operations mobile tools.",
    deliverables: [
      "Android & iOS apps from clean shared or native codebases",
      "Push notifications, offline support & secure login",
      "Backend API development and cloud sync",
      "Play Store & Apple App Store release support",
    ],
    iconName: "Smartphone",
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing",
    shortDesc:
      "Data-backed ad campaigns, conversion tracking, and lead generation focused on measurable ROI—not vanity clicks.",
    fullDesc:
      "Marketing budgets should produce verifiable leads and sales, not vague impressions. We manage structured Google, Meta, and search campaigns paired with clean landing pages and conversion tracking so you know exactly what each rupee brings back.",
    bestFor: "Businesses ready to generate consistent, trackable leads and online sales.",
    deliverables: [
      "Google Search, Meta Ads & funnel strategy",
      "Landing page optimization for higher conversion",
      "Pixel, Analytics & CRM conversion tracking setup",
      "Transparent weekly reporting on cost-per-lead & ROAS",
    ],
    iconName: "TrendingUp",
  },
];
