"use client";
import { clients } from "@/data";

export function ClientTicker() {
  const doubled = [...clients, ...clients, ...clients];
  return (
    <div className="relative overflow-hidden border-y border-[#161616] py-[18px] bg-[#0a0a0a]">
      {/* fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10 pointer-events-none"/>
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10 pointer-events-none"/>
      <div className="flex animate-ticker w-max">
        {doubled.map((c, i) => (
          <span key={i} className="mx-10 text-[#3a3a3a] font-bold text-[1.15rem] tracking-tight inline-flex items-center gap-2 flex-shrink-0">
            {c}
            <span className="text-[#d4ff00] text-base leading-none">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
