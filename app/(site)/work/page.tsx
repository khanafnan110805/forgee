import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimateOnScroll } from "@/components/common/AnimateOnScroll";
import { CTASection } from "@/components/sections/CTASection";
import { projects } from "@/data";

export const metadata: Metadata = {
  title: "Work",
  description: "Receipts from the last 24 months. Products shipped with founders, operators, and clinical teams.",
};

const mockPatterns = [
  // Northwind – dark purple, phone mockup feel
  (
    <div className="relative h-full flex items-center justify-center bg-[#0c0c1c]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_40%,rgba(90,60,200,0.2),transparent_65%)]"/>
      <div className="relative z-10 w-[190px] md:w-[220px] aspect-[9/19] bg-[#18182e] border border-white/10 rounded-[26px] overflow-hidden shadow-2xl">
        <div className="h-[38%] bg-gradient-to-b from-[#2a1e72] to-[#181858] p-4 pt-8">
          <div className="text-white/40 text-[7px] tracking-wide mb-1">PORTFOLIO VALUE</div>
          <div className="text-white font-black text-xl">$87,129.99</div>
          <div className="text-[#d4ff00] text-[8px] mt-2 font-bold">▲ +4.3%</div>
        </div>
        <div className="bg-[#0e0e20] h-[62%] p-4 space-y-2.5">
          {["BTC","ETH","SOL","XRP"].map((c,i)=>(
            <div key={c} className="flex items-center justify-between">
              <span className="text-white/50 text-[7px] font-bold">{c}</span>
              <div className="w-8 h-[2px] bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#d4ff00]/60 rounded-full" style={{width:`${[70,50,40,28][i]}%`}}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
  // Lumen Health – dark navy, multi-screen layout
  (
    <div className="relative h-full flex items-center justify-center bg-[#0a1520] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(30,80,150,0.2),transparent_65%)]"/>
      <div className="relative z-10 flex gap-3 items-center">
        {[0,1,2].map(j=>(
          <div key={j} className={`bg-[#111c2a] border border-white/10 rounded-lg overflow-hidden shadow-xl ${j===1?"w-[100px] h-[160px]":"w-[80px] h-[130px]"}`}>
            <div className="h-8 bg-[#1a2d42] flex items-center px-2">
              <div className="w-full h-1.5 bg-white/10 rounded-full"/>
            </div>
            <div className="p-2 space-y-1.5">
              {[...Array(4)].map((_,k)=>(<div key={k} className="h-1 bg-white/10 rounded-full" style={{width:`${80-k*15}%`}}/>))}
            </div>
            <div className="mx-2 mt-1 h-8 bg-[#e74c3c]/20 rounded flex items-center justify-center">
              <span className="text-[#ff6b6b] text-[6px] font-bold">TRIAGE</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
  // Atlas – dark gold/geometric
  (
    <div className="relative h-full flex items-center justify-center bg-[#0e0e08] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_40%_60%,rgba(180,150,10,0.12),transparent_65%)]"/>
      <div className="relative z-10 grid grid-cols-2 gap-2 w-[200px]">
        {[...Array(6)].map((_,i)=>(
          <div key={i} className={`h-16 border border-[#2a2a10] bg-[#141408] flex items-center justify-center ${i===2?"col-span-2 h-10":""}`}>
            <div className={`${i===2?"w-12":"w-6"} h-1.5 bg-[#d4ff00]/30 rounded-full`}/>
          </div>
        ))}
      </div>
    </div>
  ),
  // Crate – people/e-commerce feel with warm overlay
  (
    <div className="relative h-full flex items-center justify-center bg-[#0d1208] overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(40,100,30,0.15),transparent_65%)]"/>
      <div className="relative z-10 w-[200px]">
        <div className="bg-[#111c0c] border border-[#1e2e14] p-4 rounded">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-full bg-[#d4ff00]/20"/>
            <div className="h-2 bg-white/10 rounded-full flex-1"/>
          </div>
          {[...Array(3)].map((_,i)=>(
            <div key={i} className="flex items-center gap-2 py-2 border-b border-[#1e2e14]">
              <div className="w-8 h-8 bg-[#1a2e10] rounded flex-shrink-0"/>
              <div className="space-y-1.5 flex-1">
                <div className="h-1.5 bg-white/15 rounded-full w-3/4"/>
                <div className="h-1 bg-[#d4ff00]/20 rounded-full w-1/2"/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
];

export default function WorkPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-[#0a0a0a] min-h-[58vh] flex flex-col justify-center pt-16 pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 w-full">
          <SectionLabel>SELECTED WORK</SectionLabel>
          <h1 className="text-display-lg">
            <span className="text-white block">Receipts from</span>
            <span className="block">
              <span className="text-white">the </span>
              <span className="text-[#d4ff00]">last 24 months.</span>
            </span>
          </h1>
          <p className="text-[#888] text-base md:text-lg mt-8 max-w-[520px] leading-[1.7]">
            A few of the products we&apos;ve shipped with founders, operators, and clinical teams.
            Some launched into noise; others into quiet, well-funded niches. All are still live.
          </p>
        </div>
      </section>

      {/* PROJECT GRID */}
      <section className="bg-[#0a0a0a]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#1e1e1e]">
            {projects.map((p, i) => (
              <AnimateOnScroll key={p.id} delay={i * 80}>
                <Link href={`/work/${p.slug}`}
                  className={`block group border-[#1e1e1e] hover:bg-[#0c0c0c] transition-colors duration-300 overflow-hidden
                    ${i % 2 === 0 ? "md:border-r" : ""}
                    ${i < projects.length - 2 || projects.length % 2 !== 0 ? "border-b" : ""}
                  `}
                >
                  {/* Image zone */}
                  <div className="relative h-[300px] md:h-[380px] overflow-hidden">
                    {/* tag */}
                    <div className="absolute top-5 left-5 z-20 flex gap-2">
                      {p.tags.map(t=>(
                        <span key={t} className="text-[#ccc] text-[11px] px-3 py-1.5 border border-[#333] bg-[#0a0a0a]/70 tracking-[0.06em]">
                          {t}
                        </span>
                      ))}
                    </div>
                    {/* arrow hover */}
                    <div className="absolute top-5 right-5 z-20 w-9 h-9 border border-[#333] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-[#0a0a0a]/60">
                      <ArrowUpRight size={15} className="text-white" strokeWidth={2} />
                    </div>
                    {/* mock product visual */}
                    <div className="h-full">
                      {mockPatterns[i % mockPatterns.length]}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-8">
                    <p className="text-[#555] text-[0.82rem] mb-2">
                      {p.client} · {p.duration}
                    </p>
                    <h3 className={`font-bold text-[1.05rem] mb-2 leading-snug transition-colors duration-200 ${i === 1 ? "text-[#d4ff00]" : "text-white group-hover:text-[#d4ff00]"}`}>
                      {p.title}
                    </h3>
                    <p className="text-[#666] text-sm leading-relaxed">{p.tagline}</p>
                  </div>
                </Link>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      <div className="py-12" />
      <CTASection
        heading={<>Your project<br />could be next.</>}
        subtext="We take 2–3 new engagements per quarter. Tell us about yours."
      />
    </>
  );
}
