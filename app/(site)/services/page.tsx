import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { AnimateOnScroll } from "@/components/common/AnimateOnScroll";
import { CTASection } from "@/components/sections/CTASection";
import { Button } from "@/components/ui/Button";
import { services, pricingItems } from "@/data";

export const metadata: Metadata = {
  title: "Services",
  description: "From discovery to live in production — one team. Full-stack design and engineering for founders.",
};

export default function ServicesPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-[#0a0a0a] min-h-[62vh] flex flex-col justify-center pt-16 pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 w-full">
          <SectionLabel>SERVICES</SectionLabel>
          <h1 className="text-display-lg">
            <span className="text-white block">From discovery</span>
            <span className="block">
              <span className="text-white">to </span>
              <span className="text-[#d4ff00]">live in production</span>
            </span>
            <span className="text-white block">— one team.</span>
          </h1>
          <p className="text-[#888] text-base md:text-lg mt-8 max-w-[520px] leading-[1.7]">
            No subcontractors, no design-then-throw-it-over-the-wall. The people who research
            your problem are the same ones writing the migrations on launch night.
          </p>
        </div>
      </section>

      {/* SERVICE CARDS GRID */}
      <section className="bg-[#0a0a0a]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#1e1e1e]">
            {services.map((s, i) => (
              <AnimateOnScroll key={s.id} delay={i * 60}>
                <div className={`h-full p-10 md:p-14 border-[#1e1e1e] hover:bg-[#0d0d0d] transition-colors duration-300 group
                  ${i % 2 === 0 ? "md:border-r" : ""}
                  ${i < services.length - 2 || services.length % 2 !== 0 ? "border-b" : ""}
                `}>
                  <div className="flex items-start justify-between mb-8">
                    <p className="text-[#d4ff00] text-[11px] tracking-[0.13em] font-semibold uppercase">{s.phaseLabel}</p>
                    <ServiceIcon name={s.icon} size={22} />
                  </div>
                  <h2 className="text-white font-black text-2xl md:text-[1.7rem] mb-5 leading-tight">{s.title}</h2>
                  <p className="text-[#777] text-[0.92rem] leading-[1.75] mb-8">{s.description}</p>
                  <ul className="space-y-3">
                    {s.bullets.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-3">
                        <ArrowRight size={13} className="text-[#d4ff00] flex-shrink-0 mt-[3px]" strokeWidth={2.5} />
                        <span className="text-[#888] text-[0.82rem] leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="bg-[#0a0a0a] py-24 md:py-32 border-t border-[#141414]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <AnimateOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
              <div className="lg:col-span-4">
                <SectionLabel>PRICING POSTURE</SectionLabel>
                <h2 className="text-display-sm">
                  <span className="text-white block">Quote-based.</span>
                  <span className="text-[#d4ff00] block">No surprises.</span>
                </h2>
              </div>
              <div className="lg:col-span-8">
                <div className="border-t border-[#1e1e1e]">
                  {pricingItems.map((item, i) => (
                    <div key={i} className="grid grid-cols-1 md:grid-cols-12 items-center gap-y-2 md:gap-6 py-7 border-b border-[#1e1e1e]">
                      <div className="md:col-span-4">
                        <p className="text-white font-bold text-[0.95rem]">{item.service}</p>
                      </div>
                      <div className="md:col-span-4">
                        <p className={`font-bold text-[0.95rem] ${item.highlight ? "text-[#d4ff00]" : "text-white"}`}>
                          {item.price}
                        </p>
                      </div>
                      <div className="md:col-span-4">
                        <p className="text-[#555] text-sm">{item.note}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-10">
                  <Button href="/contact" variant="primary">Get a Custom Quote</Button>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <CTASection heading={<>Tell us the<br />hardest part of<br />your idea.</>} />
    </>
  );
}
