import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { AnimateOnScroll } from "@/components/common/AnimateOnScroll";
import { CTASection } from "@/components/sections/CTASection";
import { ClientTicker } from "@/components/sections/ClientTicker";
import { metrics, services, projects, testimonials, processSteps } from "@/data";

export const metadata: Metadata = {
  title: "Forgee — MVP Studio | We build the product your deck promised",
  description: "Forgee is a full-stack design and engineering studio for founders. We take ideas from napkin to live product in weeks, not quarters.",
};

export default function HomePage() {
  const previewServices = services.slice(0, 5);

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[calc(100vh-68px)] flex flex-col justify-center bg-[#0a0a0a] overflow-hidden">
        {/* lime glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute right-0 top-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_top_right,rgba(212,255,0,0.10),transparent_65%)]" />
        </div>
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 w-full pt-16 pb-24 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left */}
            <div className="lg:col-span-8">
              <p className="text-[#666] text-xs tracking-[0.16em] uppercase font-medium mb-10">
                / MVP STUDIO · EST. 2021 · BERLIN · LISBON
              </p>
              <h1 className="text-display-hero mb-6">
                <span className="block text-white">We build the</span>
                <span className="block text-white">product your</span>
                <span className="block text-[#d4ff00]">deck promised.</span>
              </h1>
              <div className="h-[3px] bg-[#d4ff00] max-w-[560px] mb-10" />
              <p className="text-[#aaa] text-lg max-w-[500px] leading-[1.65] mb-12 font-normal">
                Forgee is a full-stack design and engineering studio for founders.
                We take ideas from napkin to live product in weeks, not quarters —
                and we stick around long enough for you to scale them.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button href="/contact" variant="primary">Start a Project</Button>
                <Button href="/work" variant="outline" showArrow={false}>
                  See the Work <ArrowDownRight size={14} strokeWidth={2.5} />
                </Button>
              </div>
            </div>
            {/* Right — availability card */}
            <div className="lg:col-span-4 lg:pt-6">
              <div className="border border-[#222] bg-[#0e0e0e] p-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,255,0,0.07),transparent_70%)]" />
                <div className="relative">
                  <div className="flex items-center gap-2.5 mb-4">
                    <div className="w-2 h-2 rounded-full bg-[#d4ff00] pulse-dot" />
                    <span className="text-[#d4ff00] text-xs tracking-[0.15em] uppercase font-semibold">
                      BOOKING Q2 2026
                    </span>
                  </div>
                  <p className="text-[#bbb] text-sm leading-relaxed">
                    Two engagement slots open for new MVPs. Average kickoff:{" "}
                    <span className="text-white font-bold">9 days</span> from intro call.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CLIENT TICKER ── */}
      <ClientTicker />

      {/* ── METRICS ── */}
      <section className="bg-[#0a0a0a] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <AnimateOnScroll stagger>
            <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#1e1e1e]">
              {metrics.map((m, i) => (
                <div key={i} className={`p-10 md:p-12 ${i < metrics.length - 1 ? "border-r border-[#1e1e1e] max-lg:even:border-r-0 max-lg:[&:nth-child(1)]:border-b max-lg:[&:nth-child(2)]:border-b" : ""}`}>
                  <p className="text-[#d4ff00] font-black text-5xl md:text-6xl leading-none mb-3 tracking-tight">
                    {m.value}
                  </p>
                  <p className="text-[#666] text-[11px] tracking-[0.13em] uppercase font-medium">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ── */}
      <section className="bg-[#0a0a0a] py-20 md:py-28 border-t border-[#141414]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-10">
            <div>
              <SectionLabel>02 — CAPABILITIES</SectionLabel>
              <h2 className="text-display-md">
                <span className="text-white block">Everything</span>
                <span className="text-white block">between</span>
                <span className="text-[#d4ff00]">idea</span>
                <span className="text-white"> and </span>
                <span className="text-[#d4ff00]">live.</span>
              </h2>
            </div>
            <div className="lg:max-w-[340px]">
              <p className="text-[#777] text-base leading-[1.7] mb-6">
                We don&apos;t divide design and engineering. The same team that maps your
                problem ships your code, your infra, and the analytics that proves it worked.
              </p>
              <Link href="/services" className="inline-flex items-center gap-2 text-white text-sm font-bold hover:text-[#d4ff00] transition-colors">
                All services <ArrowUpRight size={14} strokeWidth={2.5} />
              </Link>
            </div>
          </div>

          <AnimateOnScroll stagger>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[#1e1e1e]">
              {previewServices.map((s, i) => (
                <div key={s.id} className={`p-8 md:p-10 border-[#1e1e1e] hover:bg-[#0f0f0f] transition-colors duration-200 group
                  ${i % 3 !== 2 ? "lg:border-r" : ""}
                  ${i < 2 ? "md:border-r lg:border-r" : ""}
                  ${i === 2 ? "md:border-r-0 lg:border-r" : ""}
                  ${i < previewServices.length - (previewServices.length % 3 === 0 ? 3 : previewServices.length % 3) ? "border-b" : ""}
                  ${i === 1 || i === 3 ? "md:border-r-0" : ""}
                `}>
                  <ServiceIcon name={s.icon} size={22} />
                  <p className="text-[#444] text-xs tracking-[0.1em] font-medium mt-6 mb-2">
                    {s.phase} /
                  </p>
                  <h3 className="text-white font-bold text-[1.1rem] mb-3 leading-snug">{s.title}</h3>
                  <p className="text-[#777] text-sm leading-relaxed line-clamp-3">{s.description}</p>
                </div>
              ))}

              {/* Lime CTA card */}
              <Link href="/contact" className="block p-8 md:p-10 bg-[#d4ff00] hover:bg-[#c8f500] transition-colors duration-200 group">
                <svg className="text-black/50" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
                <h3 className="text-black font-bold text-[1.1rem] mt-6 mb-3 leading-snug">
                  Have a different problem?
                </h3>
                <p className="text-black/70 text-sm leading-relaxed mb-6">
                  Tell us what you&apos;re stuck on. We&apos;ll tell you straight if we&apos;re the right team.
                </p>
                <span className="inline-flex items-center gap-2 text-black font-bold text-xs tracking-[0.12em] uppercase">
                  TALK TO A PARTNER <ArrowUpRight size={13} strokeWidth={2.5} />
                </span>
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── FEATURED WORK ── */}
      <section className="bg-[#0a0a0a] py-20 md:py-28 border-t border-[#141414]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-end justify-between mb-14">
            <div>
              <SectionLabel>03 — FEATURED WORK</SectionLabel>
              <h2 className="text-display-md text-white">
                Receipts, not<br />promises.
              </h2>
            </div>
            <Link href="/work" className="hidden md:inline-flex items-center gap-2 text-white text-sm font-bold hover:text-[#d4ff00] transition-colors">
              All case studies <ArrowUpRight size={14} strokeWidth={2.5} />
            </Link>
          </div>

          <AnimateOnScroll>
            <div className="border border-[#1e1e1e] grid grid-cols-1 lg:grid-cols-2">
              {/* Mock product image */}
              <div className="bg-[#0c0c18] min-h-[380px] md:min-h-[500px] flex items-center justify-center p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(90,70,200,0.18),transparent_65%)]" />
                <div className="relative z-10 w-[200px] md:w-[240px] aspect-[9/19] bg-[#18182e] border border-white/10 rounded-[28px] overflow-hidden shadow-2xl shadow-black/60">
                  <div className="h-[38%] bg-gradient-to-b from-[#2a1e72] to-[#18185a] p-4 pt-8">
                    <div className="text-white/50 text-[7px] tracking-wide mb-1.5">PORTFOLIO VALUE</div>
                    <div className="text-white font-black text-[1.3rem] leading-none">$87,129.99</div>
                    <div className="text-[#d4ff00] text-[8px] mt-2 font-bold">▲ +4.3% today</div>
                  </div>
                  <div className="bg-[#111120] h-[62%] p-4 space-y-2">
                    {["BTC","ETH","SOL","XRP"].map((c,i) => (
                      <div key={c} className="flex items-center justify-between py-1.5 border-b border-white/5">
                        <span className="text-white/60 text-[7px] font-bold">{c}</span>
                        <div className="w-10 h-[3px] bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-[#d4ff00]/70 rounded-full" style={{width:`${[70,55,40,30][i]}%`}}/>
                        </div>
                        <span className={`text-[7px] font-bold ${i<2?"text-[#d4ff00]":"text-[#ff6b6b]"}`}>{i<2?"+":"-"}{(Math.random()*5+1).toFixed(1)}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project info */}
              <div className="p-10 md:p-14 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-8">
                    <span className="border border-[#2a2a2a] text-[#888] text-[11px] px-3 py-1.5 tracking-[0.08em]">
                      {projects[0].tags[0]} / {projects[0].tags[1]}
                    </span>
                    <span className="text-[#555] text-sm">{projects[0].client}</span>
                  </div>
                  <h3 className="text-white font-black text-2xl md:text-3xl lg:text-[2.2rem] leading-[1.1] mb-8">
                    We took a regulated investing MVP from spreadsheet to seed in 11 weeks.
                  </h3>
                </div>
                <div>
                  <div className="border-t border-[#1e1e1e] pt-7 flex items-end justify-between">
                    <div>
                      <p className="text-[#555] text-[11px] tracking-[0.12em] uppercase mb-2">OUTCOME</p>
                      <p className="text-[#d4ff00] font-bold text-base">{projects[0].outcome}</p>
                    </div>
                    <Link href={`/work/${projects[0].slug}`} className="w-12 h-12 bg-[#d4ff00] flex items-center justify-center hover:bg-[#c8f500] transition-colors flex-shrink-0">
                      <ArrowUpRight size={18} strokeWidth={2.5} className="text-black" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </AnimateOnScroll>

          <Link href="/work" className="md:hidden inline-flex items-center gap-2 text-white text-sm font-bold hover:text-[#d4ff00] transition-colors mt-8">
            All case studies <ArrowUpRight size={14} />
          </Link>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="bg-[#0a0a0a] py-20 md:py-28 border-t border-[#141414]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <SectionLabel>04 — SAID ABOUT US</SectionLabel>
          <AnimateOnScroll stagger>
            <div className="grid grid-cols-1 md:grid-cols-3 border border-[#1e1e1e]">
              {testimonials.map((t, i) => (
                <div key={i} className={`p-9 md:p-10 flex flex-col gap-6 ${i < testimonials.length-1 ? "border-b md:border-b-0 md:border-r border-[#1e1e1e]" : ""}`}>
                  <div className="text-[#d4ff00] text-[2.5rem] font-black leading-none select-none">&ldquo;&rdquo;</div>
                  <blockquote className="text-[#ddd] text-[0.95rem] leading-[1.7] flex-1">{t.quote}</blockquote>
                  <div className="border-t border-[#1e1e1e] pt-6">
                    <p className="text-white font-bold text-[0.9rem]">{t.author}</p>
                    <p className="text-[#555] text-[0.8rem] mt-0.5">{t.role}, {t.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="bg-[#0a0a0a] py-20 md:py-28 border-t border-[#141414]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <SectionLabel>05 — HOW WE WORK</SectionLabel>
          <h2 className="text-display-md text-white mb-16">
            Six steps,<br />zero theatre.
          </h2>
          <AnimateOnScroll stagger>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border border-[#1e1e1e]">
              {processSteps.map((s, i) => (
                <div key={s.number} className={`p-7 md:p-8 border-[#1e1e1e]
                  ${i < 5 ? "border-r" : ""}
                  ${i < 2 ? "border-b md:border-b-0" : ""}
                  ${i === 1 ? "border-r-0 md:border-r" : ""}
                  ${i === 3 ? "border-r-0 md:border-r" : ""}
                  max-lg:[&:nth-child(even)]:border-r-0
                  max-lg:[&:nth-child(1)]:border-b max-lg:[&:nth-child(2)]:border-b max-lg:[&:nth-child(3)]:border-b max-lg:[&:nth-child(4)]:border-b
                `}>
                  <p className="text-[#d4ff00] text-xs font-bold mb-4">{s.number}</p>
                  <h3 className="text-white font-bold text-[1rem] mb-2">{s.title}</h3>
                  <p className="text-[#666] text-[0.82rem] leading-relaxed">{s.description}</p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <CTASection
        heading={<>Tell us the<br />hardest part of<br />your idea.</>}
        subtext="We reply within 24 hours. No discovery fee for the first call. No NDA paperwork until you want one."
      />
    </>
  );
}
