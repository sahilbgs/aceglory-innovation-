export interface TrainingTrack {
  id: string;
  title: string;
  duration: string;
  mode: string;
  skillsCovered: string[];
  outcome: string;
}

export interface OpenRole {
  id: string;
  title: string;
  type: "Internship" | "Full-Time" | "Training Program";
  department: string;
  location: string;
  summary: string;
}

export const TRAINING_TRACKS: TrainingTrack[] = [
  {
    id: "fullstack-web",
    title: "Web & Full-Stack Development",
    duration: "3 – 6 Months",
    mode: "Practical Project-Based",
    skillsCovered: ["HTML/CSS/TypeScript", "React & Next.js", "REST APIs & Databases", "Git & Deployment"],
    outcome: "Build and deploy production-grade websites and client portals under senior review.",
  },
  {
    id: "software-crm",
    title: "Software & CRM Engineering",
    duration: "3 – 6 Months",
    mode: "Live System Architecture",
    skillsCovered: ["Backend Logic", "Database Modeling", "CRM Workflows", "API Integrations & Testing"],
    outcome: "Understand how real business software, permissions, and reporting pipelines work.",
  },
  {
    id: "mobile-apps",
    title: "Android & iOS App Development",
    duration: "3 – 6 Months",
    mode: "Hands-On Mobile Track",
    skillsCovered: ["Mobile UI Patterns", "State & API Sync", "Auth & Notifications", "Store Build Preparation"],
    outcome: "Ship structured mobile applications ready for real user testing and store submission.",
  },
  {
    id: "cyber-security",
    title: "Applied Cyber Security",
    duration: "3 – 4 Months",
    mode: "Guided Security Labs",
    skillsCovered: ["OWASP Top 10", "Web & API Testing", "Auth & Access Audits", "Security Reporting"],
    outcome: "Learn how real vulnerabilities are found, verified, and documented responsibly.",
  },
  {
    id: "performance-marketing",
    title: "Performance Marketing & Growth",
    duration: "2 – 3 Months",
    mode: "Campaign Execution",
    skillsCovered: ["Google & Meta Ads", "Conversion Tracking", "Landing Page Copy", "ROI & Lead Reporting"],
    outcome: "Manage structured ad budgets and measure real cost-per-lead instead of guesswork.",
  },
];

export const OPEN_ROLES: OpenRole[] = [
  {
    id: "intern-web",
    title: "Web Development Intern",
    type: "Internship",
    department: "Engineering",
    location: "On-Site / Hybrid",
    summary: "Work alongside developers on client websites, UI components, and bug fixes with daily code reviews.",
  },
  {
    id: "intern-mobile",
    title: "Android / iOS Development Intern",
    type: "Internship",
    department: "Mobile Engineering",
    location: "On-Site / Hybrid",
    summary: "Assist in building mobile screens, API integrations, and QA testing across real devices.",
  },
  {
    id: "intern-security",
    title: "Cyber Security Trainee",
    type: "Training Program",
    department: "Security",
    location: "On-Site / Hybrid",
    summary: "Structured training on web vulnerability assessment, secure coding checklists, and clear reporting.",
  },
  {
    id: "perf-marketing-exec",
    title: "Performance Marketing Executive",
    type: "Full-Time",
    department: "Growth",
    location: "On-Site",
    summary: "Plan, launch, and optimize search and social ad campaigns focused on measurable client leads.",
  },
];

export const TRAINING_PILLARS = [
  {
    title: "No Outdated Slides",
    description: "You work on real problem statements, version control, and code reviews from week one.",
  },
  {
    title: "Mentorship by Practicing Engineers",
    description: "Learn directly from people who build client software and ship in-house products every day.",
  },
  {
    title: "Clear Job & Client Readiness",
    description: "Focus on communication, documentation, debugging, and deadlines—skills companies actually hire for.",
  },
];
