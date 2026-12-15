export interface BlogPost {
  slug: string;
  title: string;
  category: "Software & Web" | "Cyber Security" | "Products" | "Marketing" | "Careers";
  publishedAt: string;
  readTime: string;
  author: string;
  excerpt: string;
  sections: {
    heading: string;
    body: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "why-business-websites-confuse-visitors-and-how-to-fix-it",
    title: "Why Most Business Websites Confuse Visitors (And How Clear Structure Fixes It)",
    category: "Software & Web",
    publishedAt: "December 2026",
    readTime: "4 min read",
    author: "AceGlory Editorial Team",
    excerpt:
      "When a potential client lands on your website, they should understand what you do within five seconds. Here is how plain language and clear layout outperform flashy design.",
    sections: [
      {
        heading: "Clarity Beats Cleverness Every Time",
        body: [
          "Many company websites open with vague slogans that sound impressive internally but leave first-time visitors asking a basic question: what does this company actually do?",
          "If a visitor has to scroll through three sections before finding out whether you build software, sell products, or offer consulting, a large share of qualified leads leave before ever opening your contact page.",
        ],
      },
      {
        heading: "Three Things Your Hero Section Must Answer",
        body: [
          "First, state your core services or products in plain everyday words. Second, show who you serve. Third, offer one obvious next step—whether that is viewing your offerings or booking a direct conversation.",
          "At AceGlory Innovations, we apply this exact principle to every client website we build: clean typography, honest explanations, and zero visual clutter.",
        ],
      },
    ],
  },
  {
    slug: "when-your-growing-team-needs-a-custom-crm",
    title: "5 Signs Your Growing Team Has Outgrown Spreadsheets and Needs a CRM",
    category: "Software & Web",
    publishedAt: "November 2026",
    readTime: "5 min read",
    author: "Rohan Mehta",
    excerpt:
      "Spreadsheets work well when you handle ten leads a month. Once follow-ups slip through WhatsApp and Excel tabs, a structured CRM pays for itself quickly.",
    sections: [
      {
        heading: "The Hidden Cost of Scattered Lead Tracking",
        body: [
          "When inquiries come from website forms, phone calls, and social ads, relying on manual sheets means follow-ups depend entirely on memory.",
          "A tailored CRM logs every inquiry automatically, assigns an owner, schedules reminders, and shows management a clean daily view of active deals.",
        ],
      },
      {
        heading: "Start Practical, Not Over-Engineered",
        body: [
          "You do not need fifty unused modules. The best CRM is one your sales team actually opens every morning because it matches their exact workflow.",
        ],
      },
    ],
  },
  {
    slug: "practical-cyber-security-checklist-for-small-and-mid-sized-businesses",
    title: "A Practical Cyber Security Checklist for Growing Businesses",
    category: "Cyber Security",
    publishedAt: "November 2026",
    readTime: "6 min read",
    author: "Neha Shah",
    excerpt:
      "Security does not require enterprise budgets to make a major difference. Covering access control, backups, and application testing stops most common incidents.",
    sections: [
      {
        heading: "Fix the Basics Before Chasing Complex Tools",
        body: [
          "Most real-world breaches happen through simple gaps: shared admin passwords, unpatched plugins, exposed API endpoints, or missing role checks.",
          "Scheduling regular web and API vulnerability assessments, enforcing multi-factor authentication, and maintaining tested backups immediately lowers your operational risk.",
        ],
      },
    ],
  },
  {
    slug: "why-we-build-in-house-products-alongside-client-services",
    title: "Why AceGlory Builds In-House Utility Products Alongside Client Services",
    category: "Products",
    publishedAt: "October 2026",
    readTime: "4 min read",
    author: "Aarav Patel",
    excerpt:
      "Building and supporting our own tools—like Digital Business Card, Passport Photo Maker, and BGS Photo Selection Tool—keeps our engineering standards sharp.",
    sections: [
      {
        heading: "Product Discipline Improves Client Work",
        body: [
          "When you ship your own products to everyday users, you learn immediately what makes software easy or frustrating to use.",
          "Every lesson we learn maintaining our own tools flows directly into the websites, CRMs, and mobile apps we deliver for clients.",
        ],
      },
    ],
  },
  {
    slug: "what-industry-level-training-actually-means-for-students",
    title: "What 'Industry-Level Training' Actually Means (Without Empty Hype)",
    category: "Careers",
    publishedAt: "October 2026",
    readTime: "4 min read",
    author: "AceGlory Training Team",
    excerpt:
      "Real readiness comes from shipping code, receiving honest code reviews, debugging edge cases, and learning how teams communicate on live projects.",
    sections: [
      {
        heading: "Bridging the Gap Between College Assignments and Company Work",
        body: [
          "Academic projects rarely teach version control, error handling, client deadlines, or how to read existing codebases.",
          "Our internship and training tracks focus strictly on practical engineering habits that prepare learners for real software teams.",
        ],
      },
    ],
  },
];
