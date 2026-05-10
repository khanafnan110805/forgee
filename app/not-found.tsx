import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center px-6 text-center">
      <p className="text-[#d4ff00] text-[11px] tracking-[0.16em] uppercase font-medium mb-6">/ 404</p>
      <h1 className="text-white font-black text-[4rem] md:text-[6rem] leading-none tracking-tight mb-6">
        Not found.
      </h1>
      <p className="text-[#666] text-base max-w-sm mb-10 leading-relaxed">
        This page doesn&apos;t exist. Either the URL is wrong, or we shipped it and it fell off a cliff.
      </p>
      <Link href="/" className="inline-flex items-center gap-2 bg-[#d4ff00] text-black font-bold text-xs tracking-[0.12em] uppercase px-6 py-4 hover:bg-[#c8f500] transition-colors">
        Back home <ArrowUpRight size={13} strokeWidth={2.5} />
      </Link>
    </div>
  );
}
