import Link from "next/link";

interface BrandMarkProps {
  dark?: boolean;
}

export function BrandMark({ dark = false }: BrandMarkProps) {
  return (
    <Link href="/" className="inline-flex items-center gap-3 group focus:outline-none">
      <div
        className={`flex h-10 w-10 items-center justify-center rounded-lg border font-heading text-base font-bold tracking-tight transition-colors ${
          dark
            ? "border-slate-700 bg-slate-800 text-white group-hover:border-blue-400"
            : "border-blue-700 bg-blue-700 text-white group-hover:bg-blue-800"
        }`}
        aria-hidden="true"
      >
        AG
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
