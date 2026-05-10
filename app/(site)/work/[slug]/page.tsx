import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { AnimateOnScroll } from "@/components/common/AnimateOnScroll";
import { CTASection } from "@/components/sections/CTASection";
import { projects } from "@/data";

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = projects.find(p => p.slug === params.slug);
  if (!p) return {};
  return { title: p.title, description: p.tagline };
}

const details: Record<string, {
  challenge: string;
  approach: string[];
  stack: string[];
  results: { metric: string; label: string }[];
  testimonial?: { quote: string; author: string; role: string };
}> = {
  "northwind-capital": {
    challenge: "Northwind Capital was running a regulated investment club from a Google Sheet and a WhatsApp group. They had 400 founding members ready to invest, a term sheet contingent on a working product, and 11 weeks before that term sheet expired.",
    approach: [
      "Week 1: Discovery sprint — mapped all compliance requirements, user flows, and edge cases in investor onboarding",
      "Weeks 2–4: Full design system and product UI reviewed with founding members in Figma",
      "Weeks 5–10: Full-stack build — Next.js frontend, FastAPI backend, Postgres, Stripe Connect",
      "Week 11: Staging, pen testing, regulatory sign-off, and live deploy with zero-downtime migration",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Stripe Connect", "AWS ECS", "Figma"],
    results: [
      { metric: "$2.1M", label: "Seed round closed post-launch" },
      { metric: "11 wks", label: "Spreadsheet to regulated product" },
      { metric: "400", label: "Founding members onboarded day one" },
      { metric: "0", label: "Compliance issues at regulatory review" },
    ],
    testimonial: {
      quote: "Forgee operated like an internal team. They didn't ship features — they shipped the company.",
      author: "Maya Okafor", role: "CEO, Northwind Capital",
    },
  },
  "lumen-health": {
    challenge: "Lumen Health's triage tool had been built by three different contractors over 18 months. Clinicians were abandoning it mid-session. The engineering team had left. A full rebuild was needed with no disruption to active patient records.",
    approach: [
      "Week 1–2: Deep UX audit — shadowed clinicians across two sites, mapped 47 distinct friction points",
      "Week 3–6: New information architecture and design system built around clinical decision trees",
      "Week 7–14: Phased rebuild — new frontend running in parallel with legacy, zero data migration risk",
      "Week 15–16: Cutover, staff training, and full handoff to Lumen's new in-house engineer",
    ],
    stack: ["React", "TypeScript", "Node.js", "MongoDB", "Vercel", "Figma"],
    results: [
      { metric: "3×", label: "Faster average triage time" },
      { metric: "0", label: "Critical bugs in first 90 days" },
      { metric: "94%", label: "Clinician satisfaction score" },
      { metric: "16 wks", label: "Legacy to production-grade rebuild" },
    ],
    testimonial: {
      quote: "It's the first tool I've used in 12 years that didn't slow me down.",
      author: "Dr. Aria Bennett", role: "Lead Clinician, Lumen Health",
    },
  },
  "atlas-ops": {
    challenge: "Atlas Ops was managing indie real-estate funds from spreadsheets and email. Their institutional LPs were demanding a proper portal. We had 22 weeks to build an ops platform that could handle €146M in assets from day one.",
    approach: [
      "Week 1–2: Discovery — mapped fund admin workflows, compliance requirements, LP reporting needs",
      "Week 3–8: Full product design — dashboard, fund views, document vault, LP portal",
      "Week 9–20: Full-stack build — Next.js, FastAPI, PostgreSQL, Stripe for subscription billing",
      "Week 21–22: Data migration, LP onboarding, and go-live with zero downtime",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Stripe", "AWS", "Figma"],
    results: [
      { metric: "€146M", label: "Assets managed on platform at launch" },
      { metric: "22 wks", label: "Spreadsheet to institutional platform" },
      { metric: "3", label: "Fund admin hours saved per week per team" },
      { metric: "100%", label: "LP onboarding rate in first 30 days" },
    ],
  },
  "crate": {
    challenge: "Crate had a clever headless commerce concept and 14 indie brands ready to migrate from Shopify. They needed a storefront engine that was faster than Shopify, cheaper than custom, and could be launched in 9 weeks.",
    approach: [
      "Week 1: Discovery — mapped all 14 brand use cases, defined the shared component library scope",
      "Week 2–5: Core storefront engine — Next.js, headless CMS, Stripe, multi-tenant architecture",
      "Week 6–8: Brand customisation layer, design token system, migration tooling",
      "Week 9: First 3 brands live; remaining 11 migrated over 30 days post-launch",
    ],
    stack: ["Next.js", "Sanity CMS", "Stripe", "Vercel", "PostgreSQL", "Figma"],
    results: [
      { metric: "14", label: "Brands migrated in 30 days post-launch" },
      { metric: "9 wks", label: "Concept to first brand live" },
      { metric: "2.1s", label: "Average storefront load time (vs 4.8s on Shopify)" },
      { metric: "40%", label: "Platform fee reduction vs Shopify" },
    ],
  },
};

export default function WorkDetailPage({ params }: Props) {
  const project = projects.find(p => p.slug === params.slug);
  if (!project) notFound();
  const detail = details[params.slug];
  const otherProjects = projects.filter(p => p.slug !== params.slug).slice(0, 2);

  return (
    <>
      {/* BACK */}
      <div className="bg-[#0a0a0a] pt-8 pb-0">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <Link href="/work" className="inline-flex items-center gap-2 text-[#555] hover:text-white text-sm transition-colors">
            <ArrowLeft size={13} strokeWidth={2} /> Back to Work
          </Link>
        </div>
      </div>

      {/* HERO */}
      <section className="bg-[#0a0a0a] pt-12 pb-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex flex-wrap items-center gap-3 mb-10">
            {project.tags.map(tag => (
              <span key={tag} className="border border-[#2a2a2a] text-[#888] text-[11px] px-3 py-1.5 tracking-[0.08em]">
                {tag}
              </span>
            ))}
            <span className="text-[#444] text-sm">{project.client}</span>
            <span className="text-[#333]">·</span>
            <span className="text-[#444] text-sm">{project.duration}</span>
          </div>
          <h1 className="text-display-md text-white max-w-4xl mb-8 leading-[0.94]">
            {project.title}
          </h1>
          <p className="text-[#777] text-lg max-w-xl leading-[1.7]">
            {project.tagline}
          </p>
        </div>
      </section>

      {/* RESULTS METRICS */}
      {detail && (
        <section className="bg-[#0a0a0a] border-t border-[#1a1a1a]">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-16">
            <AnimateOnScroll stagger>
              <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#1e1e1e]">
                {detail.results.map((r, i) => (
                  <div key={i} className={`p-10 ${i < detail.results.length - 1 ? "border-r border-[#1e1e1e] max-lg:[&:nth-child(even)]:border-r-0 max-lg:[&:nth-child(1)]:border-b max-lg:[&:nth-child(2)]:border-b" : ""}`}>
                    <p className="text-[#d4ff00] font-black text-4xl md:text-5xl leading-none mb-3">{r.metric}</p>
                    <p className="text-[#555] text-[11px] tracking-[0.12em] uppercase">{r.label}</p>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </section>
      )}

      {/* CHALLENGE + APPROACH */}
      {detail && (
        <section className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-20 md:py-28">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <AnimateOnScroll>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
                <div className="lg:col-span-5">
                  <SectionLabel>THE CHALLENGE</SectionLabel>
                  <p className="text-[#bbb] text-[1rem] md:text-[1.1rem] leading-[1.8]">
                    {detail.challenge}
                  </p>
                </div>
                <div className="lg:col-span-7">
                  <SectionLabel>OUR APPROACH</SectionLabel>
                  <ul className="space-y-5">
                    {detail.approach.map((step, i) => (
                      <li key={i} className="flex items-start gap-4">
                        <span className="text-[#d4ff00] font-bold text-sm flex-shrink-0 mt-[2px]">→</span>
                        <span className="text-[#888] text-[0.9rem] leading-[1.75]">{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Stack */}
            <div className="mt-16 pt-12 border-t border-[#1a1a1a]">
              <SectionLabel>TECH STACK</SectionLabel>
              <div className="flex flex-wrap gap-3">
                {detail.stack.map(tech => (
                  <span key={tech} className="border border-[#222] text-[#777] text-sm px-4 py-2 hover:border-[#444] hover:text-[#aaa] transition-colors">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* TESTIMONIAL */}
      {detail?.testimonial && (
        <section className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-16 md:py-24">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <AnimateOnScroll>
              <div className="border border-[#1e1e1e] p-10 md:p-16">
                <div className="text-[#d4ff00] font-black text-[3.5rem] leading-none mb-6 select-none">&ldquo;&rdquo;</div>
                <blockquote className="text-white font-bold text-xl md:text-2xl lg:text-[1.85rem] leading-[1.2] max-w-3xl mb-8">
                  {detail.testimonial.quote}
                </blockquote>
                <p className="text-[#666] text-sm">
                  — {detail.testimonial.author},{" "}
                  <span className="text-[#444]">{detail.testimonial.role}</span>
                </p>
              </div>
            </AnimateOnScroll>
          </div>
        </section>
      )}

      {/* MORE WORK */}
      {otherProjects.length > 0 && (
        <section className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-16">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <div className="flex items-center justify-between mb-10">
              <p className="text-[#444] text-[10px] tracking-[0.14em] uppercase font-medium">/ MORE WORK</p>
              <Link href="/work" className="inline-flex items-center gap-2 text-white text-sm font-bold hover:text-[#d4ff00] transition-colors">
                All case studies <ArrowUpRight size={13} strokeWidth={2.5} />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 border border-[#1e1e1e]">
              {otherProjects.map((p, i) => (
                <Link key={p.id} href={`/work/${p.slug}`}
                  className={`block p-8 hover:bg-[#0d0d0d] transition-colors group ${i === 0 ? "md:border-r border-[#1e1e1e]" : ""}`}>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {p.tags.map(t => (
                      <span key={t} className="text-[#555] text-[10px] border border-[#222] px-2.5 py-1 tracking-wide">{t}</span>
                    ))}
                  </div>
                  <h3 className="text-white font-bold text-[1rem] mb-2 group-hover:text-[#d4ff00] transition-colors leading-snug">
                    {p.title}
                  </h3>
                  <p className="text-[#555] text-sm">{p.client} · {p.duration}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        heading={<>Let&apos;s build your<br />success story.</>}
        subtext="Tell us about your project. We'll tell you straight if we're the right team."
      />
    </>
  );
}
