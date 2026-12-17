import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SITE_CONFIG } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.contact.website),
  title: {
    default: `${SITE_CONFIG.companyName} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.companyName}`,
  },
  description: SITE_CONFIG.positioningLine,
  icons: {
    icon: "/images/logo-mark.png",
    apple: "/images/logo-mark.png",
  },
  openGraph: {
    type: "website",
    url: SITE_CONFIG.contact.website,
    siteName: SITE_CONFIG.companyName,
    title: `${SITE_CONFIG.companyName} | ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.positioningLine,
    images: [{ url: "/images/logo.png", alt: SITE_CONFIG.companyName }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="flex min-h-screen flex-col bg-white text-slate-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
