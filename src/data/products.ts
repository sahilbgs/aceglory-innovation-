export interface ProductItem {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  whoUsesIt: string;
  highlights: string[];
  status: "Live Product" | "Business Tool" | "Utility Suite";
  iconName:
    | "Contact"
    | "Images"
    | "UserSquare2"
    | "FileCog"
    | "Download"
    | "AudioLines";
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "digital-business-card",
    name: "Digital Business Card",
    category: "Business Identity",
    tagline: "Share your professional contact profile, links, and services with one tap or QR scan.",
    description:
      "Replace paper visiting cards that get lost or outdated. Our Digital Business Card gives founders, sales teams, and professionals a clean, mobile-friendly profile with instant Save-to-Contacts (vCard), WhatsApp, social links, and QR sharing.",
    whoUsesIt: "Founders, sales teams, agencies, consultants, and retail businesses.",
    highlights: [
      "Instant QR code & shareable profile link",
      "One-tap save to phone contacts (vCard)",
      "Update phone, address, or links anytime without reprinting",
      "Custom company branding for teams",
    ],
    status: "Live Product",
    iconName: "Contact",
  },
  {
    id: "bgs-photo-selection-tool",
    name: "BGS Photo Selection Tool",
    category: "Studio Workflow",
    tagline: "Fast, structured client photo selection and shortlisting for photography studios and events.",
    description:
      "Selecting final photos from thousands of event shots usually wastes days over WhatsApp and Google Drive. BGS Photo Selection Tool streamlines client shortlisting, folder review, and album-ready selection in a clean, distraction-free workspace.",
    whoUsesIt: "Wedding photographers, photo studios, and event production teams.",
    highlights: [
      "Fast gallery browsing and client favorite marking",
      "Clear album-selection counts and status tracking",
      "Reduces back-and-forth calls between studio and client",
      "Exports final selected file lists cleanly for editors",
    ],
    status: "Business Tool",
    iconName: "Images",
  },
  {
    id: "passport-photo-maker",
    name: "Passport Photo Maker",
    category: "Photo & Print Utility",
    tagline: "Create compliant passport, visa, and ID photo sheets with clean background cleanup in minutes.",
    description:
      "Built for photo studios, cyber cafes, and everyday users who need accurate ID photos without complex desktop editing. Format photos to standard country dimensions, adjust backgrounds cleanly, and export print-ready A4 or 4x6 sheets.",
    whoUsesIt: "Photo studios, print shops, visa consultants, and individuals.",
    highlights: [
      "Standard passport & visa dimension presets",
      "Clean background replacement and lighting balance",
      "Ready-to-print multi-copy sheet layouts (4x6 / A4)",
      "High-resolution export with zero quality guesswork",
    ],
    status: "Live Product",
    iconName: "UserSquare2",
  },
  {
    id: "file-converter",
    name: "File Converter",
    category: "Document & Media Utility",
    tagline: "Convert, merge, compress, and organize PDFs, documents, and images quickly and safely.",
    description:
      "Everyday office work constantly hits file format roadblocks. Our File Converter helps teams and individuals convert documents and images, merge or split PDFs, and optimize file sizes without bloated interfaces or confusing steps.",
    whoUsesIt: "Offices, students, operations teams, and daily computer users.",
    highlights: [
      "PDF merge, split, compress, and image-to-PDF tools",
      "Fast batch conversion for common document & image formats",
      "Clean, privacy-respecting processing workflow",
      "Simple drag-and-drop experience anyone can use",
    ],
    status: "Utility Suite",
    iconName: "FileCog",
  },
  {
    id: "instagram-video-downloader",
    name: "Instagram Video Downloader",
    category: "Creator Utility",
    tagline: "Save public Instagram Reels and videos cleanly for offline reference and content archiving.",
    description:
      "Designed for social media managers, editors, and creators who need quick offline access to public Reels and video references for editing, moodboards, or archiving—without spammy pop-ups or broken links.",
    whoUsesIt: "Social media managers, video editors, and digital marketing teams.",
    highlights: [
      "Paste link and fetch video cleanly in seconds",
      "Supports Reels and public video posts",
      "Original quality download without cluttered ad traps",
      "Lightweight web-based workflow",
    ],
    status: "Utility Suite",
    iconName: "Download",
  },
  {
    id: "text-to-audio",
    name: "Text to Audio",
    category: "Voice & Accessibility",
    tagline: "Convert scripts, articles, and written notes into clear, natural-sounding spoken audio.",
    description:
      "Turn written content into downloadable audio for training modules, explainer videos, announcements, and accessibility needs. Write or paste text, pick clear voice settings, and export ready-to-use audio files.",
    whoUsesIt: "Educators, content creators, training teams, and businesses.",
    highlights: [
      "Clear voice synthesis for scripts and learning content",
      "Adjustable pace and clean audio output",
      "Downloadable MP3/WAV ready for videos or presentations",
      "Saves recording time for routine announcements & courses",
    ],
    status: "Live Product",
    iconName: "AudioLines",
  },
];
