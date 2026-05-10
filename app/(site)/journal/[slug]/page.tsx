import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { CTASection } from "@/components/sections/CTASection";
import { journalPosts } from "@/data";

interface Props { params: { slug: string } }

export async function generateStaticParams() {
  return journalPosts.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = journalPosts.find(p => p.slug === params.slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

export default function JournalPostPage({ params }: Props) {
  const post = journalPosts.find(p => p.slug === params.slug);
  if (!post) notFound();

  const others = journalPosts.filter(p => p.slug !== params.slug).slice(0, 3);

  return (
    <>
      {/* Back nav */}
      <div className="bg-[#0a0a0a] pt-8">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <Link href="/journal" className="inline-flex items-center gap-2 text-[#666] hover:text-white text-sm transition-colors">
            <ArrowLeft size={13} strokeWidth={2} /> Back to Journal
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-[#0a0a0a] pt-12 pb-16">
        <div className="max-w-[900px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-center gap-4 mb-8">
            <span className="bg-[#d4ff00] text-black text-[10px] font-bold px-3 py-1.5 tracking-[0.1em] uppercase">{post.tag}</span>
            <span className="text-[#444] text-sm">{post.date}</span>
            <span className="text-[#444] text-sm">{post.readTime} read</span>
          </div>
          <h1 className="text-white font-black text-[2.2rem] md:text-[3rem] leading-[1.05] tracking-tight mb-8 max-w-3xl">
            {post.title}
          </h1>
          <p className="text-[#888] text-lg leading-[1.7] max-w-2xl">{post.excerpt}</p>
        </div>
      </section>

      {/* Article body placeholder */}
      <section className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-16">
        <div className="max-w-[900px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="prose prose-invert max-w-none">
            <div className="space-y-6 text-[#888] text-[1rem] leading-[1.85]">
              <p>
                This is where the full article content lives. In a production implementation, 
                this would be fetched from a CMS (like Sanity, Contentful, or a markdown file) 
                and rendered here using a rich text renderer.
              </p>
              <p>
                The typography system is already in place — Inter at various weights, 
                tight spacing for display headings, generous leading for body text.
              </p>
              <h2 className="text-white font-black text-2xl mt-12 mb-4">The core argument</h2>
              <p>
                Every studio claims to move fast. The difference is whether &ldquo;fast&rdquo; means 
                cutting corners or having already made the hard decisions once, so the second time costs nothing.
              </p>
              <p>
                At Forgee, speed comes from a small set of strong opinions applied consistently. 
                Not from pressure, not from overwork — from already knowing the answer to most questions 
                before a client asks them.
              </p>
              <h2 className="text-white font-black text-2xl mt-12 mb-4">What this means in practice</h2>
              <p>
                We scope every engagement to a fixed outcome, not a fixed number of hours. 
                That means we eat the cost if we're wrong — and we get better at not being wrong.
              </p>
            </div>
          </div>

          {/* Author note */}
          <div className="mt-16 border-t border-[#1e1e1e] pt-10 flex items-start gap-4">
            <div className="w-10 h-10 bg-[#d4ff00] flex items-center justify-center flex-shrink-0">
              <span className="text-black font-black text-sm">F</span>
            </div>
            <div>
              <p className="text-white font-bold text-sm">Forgee Studio</p>
              <p className="text-[#555] text-sm mt-0.5">Berlin · Lisbon · Remote</p>
            </div>
          </div>
        </div>
      </section>

      {/* More posts */}
      {others.length > 0 && (
        <section className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-16">
          <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
            <p className="text-[#444] text-[10px] tracking-[0.14em] uppercase font-medium mb-10">
              / MORE FROM THE JOURNAL
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 border border-[#1e1e1e]">
              {others.map((p, i) => (
                <Link key={p.id} href={`/journal/${p.slug}`}
                  className={`block p-8 hover:bg-[#0d0d0d] transition-colors group border-[#1e1e1e] ${i < others.length-1 ? "border-b md:border-b-0 md:border-r" : ""}`}>
                  <span className="text-[#d4ff00] text-[10px] font-bold tracking-[0.1em] uppercase block mb-4">{p.tag}</span>
                  <h3 className="text-white font-bold text-[0.95rem] leading-snug mb-2 group-hover:text-[#d4ff00] transition-colors">{p.title}</h3>
                  <p className="text-[#444] text-xs mt-3">{p.readTime} read</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CTASection
        heading={<>Build something<br />worth writing about.</>}
        subtext="We take 2–3 new engagements per quarter."
      />
    </>
  );
}
