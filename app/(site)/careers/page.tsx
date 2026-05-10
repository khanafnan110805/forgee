import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Clock } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimateOnScroll } from "@/components/common/AnimateOnScroll";
import { CTASection } from "@/components/sections/CTASection";
import { jobListings, howWeTreatPeople } from "@/data";

export const metadata: Metadata = {
  title: "Careers",
  description: "Build with people who give a damn. We hire generalists who can lead an engagement end-to-end.",
};

export default function CareersPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-[#0a0a0a] min-h-[72vh] flex flex-col justify-center pt-16 pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 w-full">
          <SectionLabel>CAREERS</SectionLabel>
          <h1 className="text-display-lg">
            <span className="text-white block">Build with</span>
            <span className="text-[#d4ff00] block">people who give a</span>
            <span className="text-[#d4ff00] block">damn.</span>
          </h1>
          <p className="text-[#888] text-base md:text-lg mt-8 max-w-[500px] leading-[1.7]">
            We hire generalists who can lead an engagement end-to-end and still write
            the migration. Small team, real ownership, no agency theatre.
          </p>
        </div>
      </section>

      {/* OPEN ROLES — matches reference: border row, location, type, APPLY → */}
      <section className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <SectionLabel>OPEN ROLES</SectionLabel>

          <AnimateOnScroll stagger>
            <div className="border-t border-[#1e1e1e]">
              {jobListings.map((job, i) => (
                <div
                  key={job.id}
                  className="grid grid-cols-1 md:grid-cols-12 items-start md:items-center gap-5 py-10 border-b border-[#1e1e1e] group hover:bg-[#0c0c0c] transition-colors duration-200"
                >
                  {/* Title + description */}
                  <div className="md:col-span-7">
                    <h3 className={`font-black text-xl md:text-2xl mb-2 leading-tight
                      ${job.featured ? "text-[#d4ff00]" : "text-white"}
                    `}>
                      {job.title}
                    </h3>
                    <p className="text-[#777] text-[0.88rem] leading-[1.7] max-w-xl">{job.description}</p>
                  </div>

                  {/* Location + type */}
                  <div className="md:col-span-3 space-y-1.5">
                    <div className="flex items-center gap-2 text-[#555] text-sm">
                      <MapPin size={12} strokeWidth={1.5} />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#555] text-sm">
                      <Clock size={12} strokeWidth={1.5} />
                      <span>{job.type}</span>
                    </div>
                  </div>

                  {/* Apply CTA */}
                  <div className="md:col-span-2 md:text-right">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-white font-bold text-xs tracking-[0.12em] uppercase border-b border-white/20 pb-0.5 hover:text-[#d4ff00] hover:border-[#d4ff00] transition-colors duration-200"
                    >
                      APPLY <ArrowUpRight size={13} strokeWidth={2.5} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>

          <p className="text-[#444] text-sm mt-10">
            Don&apos;t see your role?{" "}
            <a href="mailto:jobs@forgee.studio" className="text-[#666] hover:text-white underline transition-colors">
              Send a speculative application
            </a>
            . We read them.
          </p>
        </div>
      </section>

      {/* HOW WE TREAT PEOPLE — 6-cell grid like process steps */}
      <section className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <SectionLabel>HOW WE TREAT PEOPLE</SectionLabel>
          <h2 className="text-display-sm text-white mb-16">
            Six things that<br />aren&apos;t on the careers<br />stock-photo page.
          </h2>
          <AnimateOnScroll stagger>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[#1e1e1e]">
              {howWeTreatPeople.map((item, i) => (
                <div key={i} className={`p-9 md:p-10 border-[#1e1e1e]
                  ${i % 3 !== 2 ? "lg:border-r" : ""}
                  ${i % 2 === 0 ? "md:border-r lg:border-r" : ""}
                  ${i === 2 || i === 4 ? "md:border-r-0" : ""}
                  ${i < 3 ? "border-b" : ""}
                  ${i === 3 || i === 4 ? "border-b md:border-b-0" : ""}
                `}>
                  <p className="text-[#d4ff00] text-[11px] tracking-[0.12em] font-semibold mb-4">
                    {item.num} /
                  </p>
                  <h3 className="text-white font-bold text-[1.05rem] mb-3">{item.title}</h3>
                  <p className="text-[#666] text-[0.85rem] leading-[1.7]">{item.body}</p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <CTASection
        label="JOIN THE TEAM"
        heading={<>Come build<br />real things.</>}
        subtext="Send us a note. Tell us what you've shipped and what you're tired of not shipping."
        buttonLabel="GET IN TOUCH"
        buttonHref="/contact"
      />
    </>
  );
}
