import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimateOnScroll } from "@/components/common/AnimateOnScroll";
import { CTASection } from "@/components/sections/CTASection";
import { teamMembers, howWeOperate } from "@/data";

export const metadata: Metadata = {
  title: "About",
  description: "A small studio with a narrow opinion about how products should get built.",
};

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-[#0a0a0a] min-h-[72vh] flex flex-col justify-center pt-16 pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 w-full">
          <SectionLabel>ABOUT FORGEE</SectionLabel>
          <h1 className="text-display-lg">
            <span className="text-white block">A small studio</span>
            <span className="block">
              <span className="text-white">with a </span>
              <span className="text-[#d4ff00]">narrow opinion</span>
            </span>
            <span className="text-white block">about how products</span>
            <span className="text-white block">should get built.</span>
          </h1>
        </div>
      </section>

      {/* THE STORY */}
      <section className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <AnimateOnScroll>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
              <div className="lg:col-span-5">
                <SectionLabel>THE STORY</SectionLabel>
                <h2 className="text-display-sm text-white">
                  Forgee started in a coworking space in Berlin in 2021.
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-6 text-[#888] text-[1rem] leading-[1.8]">
                <p>
                  We were tired of two patterns. The first: enterprise studios billing ten months
                  to ship what should be a six-week MVP. The second: freelance teams that vanished
                  the day before launch.
                </p>
                <p>
                  So we built the team we wished existed. Senior generalists. Fixed scope, fixed price.
                  The same humans from kickoff to production. No subcontracting, no
                  design-then-throw-it-over-the-wall, no &ldquo;I&apos;ll fix it later&rdquo;.
                </p>
                <p>
                  Today we&apos;re nine people across Berlin and Lisbon. We work with founders, operators,
                  and a handful of corporate innovation teams who somehow managed to keep their fight intact.
                </p>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* HOW WE OPERATE */}
      <section className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <SectionLabel>HOW WE OPERATE</SectionLabel>
          <h2 className="text-display-sm text-white mb-16">
            Four things we<br />refuse to negotiate.
          </h2>
          <AnimateOnScroll stagger>
            <div className="grid grid-cols-1 md:grid-cols-2 border border-[#1e1e1e]">
              {howWeOperate.map((item, i) => (
                <div key={i} className={`p-10 md:p-14 border-[#1e1e1e]
                  ${i % 2 === 0 ? "md:border-r" : ""}
                  ${i < 2 ? "border-b" : ""}
                `}>
                  <p className="text-[#d4ff00] text-[11px] tracking-[0.12em] font-semibold mb-4">
                    {item.num} /
                  </p>
                  <h3 className="text-white font-black text-xl md:text-2xl mb-4 leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-[#777] text-[0.92rem] leading-[1.75]">{item.body}</p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* PEOPLE */}
      <section className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-20 md:py-28">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <SectionLabel>THE PEOPLE</SectionLabel>
          <h2 className="text-display-sm text-white mb-16">
            Nine humans.<br />Zero account managers.
          </h2>
          <AnimateOnScroll stagger>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#1e1e1e]">
              {teamMembers.map((m, i) => (
                <div key={i} className={`group border-[#1e1e1e]
                  ${i < teamMembers.length - 1 ? "border-b sm:border-b-0 sm:border-r" : ""}
                  ${i === 1 ? "sm:border-r-0 lg:border-r" : ""}
                `}>
                  {/* Avatar */}
                  <div className="h-[230px] bg-[#111] flex items-center justify-center border-b border-[#1e1e1e] relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,255,0,0.05),transparent_65%)]"/>
                    <span className="text-[#d4ff00] font-black text-[5rem] leading-none relative z-10 select-none">
                      {m.initial}
                    </span>
                    <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-[#d4ff00]"/>
                  </div>
                  {/* Info */}
                  <div className="p-7">
                    <p className="text-[#555] text-[10px] tracking-[0.1em] font-mono uppercase mb-2">{m.role}</p>
                    <h3 className="text-white font-bold text-[1.05rem] mb-3">{m.name}</h3>
                    <p className="text-[#666] text-[0.82rem] leading-[1.7]">{m.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <CTASection
        heading={<>Work with a<br />team that ships.</>}
        subtext="We reply within 24 hours. No discovery fee for the first call."
      />
    </>
  );
}
