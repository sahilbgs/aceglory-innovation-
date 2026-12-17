"use client";

import { Contact } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function SaveVCardButton() {
  const handleDownload = () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${SITE_CONFIG.companyName}`,
      `ORG:${SITE_CONFIG.companyName}`,
      `TEL;TYPE=WORK,VOICE:${SITE_CONFIG.contact.phoneHref.replace("tel:", "")}`,
      `TEL;TYPE=WORK,VOICE:${SITE_CONFIG.contact.secondaryPhoneHref.replace("tel:", "")}`,
      `EMAIL:${SITE_CONFIG.contact.email}`,
      `URL:${SITE_CONFIG.contact.website}`,
      `ADR;TYPE=WORK:;;${SITE_CONFIG.contact.addressLine1};Palanpur;Gujarat;385001;India`,
      "END:VCARD",
    ].join("\n");

    const blob = new Blob([vcard], { type: "text/vcard" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "AceGlory_Innovations.vcf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      type="button"
      onClick={handleDownload}
      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700"
    >
      <Contact className="h-4 w-4 text-blue-700" />
      Save Contact Card (.vcf)
    </button>
  );
}
