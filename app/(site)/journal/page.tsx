import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimateOnScroll } from "@/components/common/AnimateOnScroll";
import { CTASection } from "@/components/sections/CTASection";
import { journalPosts } from "@/data";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes from the build floor. Honest writing about MVPs, design, engineering.",
};

export default function JournalPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-[#0a0a0a] min-h-[55vh] flex flex-col justify-center pt-16 pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 w-full">
          <SectionLabel>JOURNAL</SectionLabel>
          <h1 className="text-display-lg">
            <span className="text-white block">Notes from</span>
            <span className="block">
              <span className="text-white">the </span>
              <span className="text-[#d4ff00]">build floor.</span>
            </span>
          </h1>
          <p className="text-[#888] text-base md:text-lg mt-8 max-w-[500px] leading-[1.7]">
            Honest writing about MVPs, design, engineering, and the parts of agency life
            that don&apos;t make the LinkedIn highlight reel.
          </p>
        </div>
      </section>

      {/* POST LIST — matches reference: date | tag | title | excerpt | read time */}
      <section className="bg-[#0a0a0a] border-t border-[#1a1a1a]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <AnimateOnScroll stagger>
            <div>
              {journalPosts.map((post, i) => (
                <Link
                  key={post.id}
                  href={`/journal/${post.slug}`}
                  className="group grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-10 border-b border-[#1a1a1a] hover:bg-[#0c0c0c] transition-colors duration-200 px-0 md:items-start -mx-0"
                >
                  {/* Date + tag column */}
                  <div className="md:col-span-2">
                    <p className="text-[#555] text-[0.8rem] leading-relaxed">{post.date}</p>
                    <p className="text-[#d4ff00] text-[0.8rem] font-semibold mt-1">{post.tag}</p>
                  </div>

                  {/* Title + excerpt */}
                  <div className="md:col-span-8">
                    <h2 className="text-white font-bold text-[1.15rem] md:text-[1.3rem] leading-snug mb-3 group-hover:text-[#d4ff00] transition-colors duration-200">
                      {post.title}
                    </h2>
                    <p className="text-[#666] text-[0.88rem] leading-[1.7] max-w-2xl">{post.excerpt}</p>
                  </div>

                  {/* Read time */}
                  <div className="md:col-span-2 md:text-right">
                    <p className="text-[#444] text-[0.8rem]">{post.readTime}</p>
                  </div>
                </Link>
              ))}
            </div>
          </AnimateOnScroll>
        </div>
      </section>

      <div className="py-16" />
      <CTASection
        heading={<>Build something<br />worth writing about.</>}
        subtext="We take 2–3 new engagements per quarter. Slots filling fast."
      />
    </>
  );
}
