import Image from "next/image";
import Link from "next/link";

interface BrandMarkProps {
  dark?: boolean;
}

export function BrandMark({ dark = false }: BrandMarkProps) {
  return (
    <Link href="/" className="inline-flex items-center gap-3 group focus:outline-none">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-lg border p-1 transition-colors ${
          dark
            ? "border-slate-700 bg-white group-hover:border-blue-400"
            : "border-slate-200 bg-white shadow-2xs group-hover:border-blue-400"
        }`}
      >
        <Image
          src="/images/logo-mark.png"
          alt="AceGlory Innovations logo"
          width={36}
          height={36}
          className="h-full w-full object-contain"
          priority
        />
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`font-heading text-base font-bold tracking-tight sm:text-lg ${
            dark ? "text-white" : "text-slate-900"
          }`}
        >
          AceGlory Innovations
        </span>
        <span className={`text-[11px] font-medium ${dark ? "text-slate-400" : "text-slate-500"}`}>
          Ace Solution for Glorious Tomorrow
        </span>
      </div>
    </Link>
  );
}
