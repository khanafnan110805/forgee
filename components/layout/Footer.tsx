import Link from "next/link";
import { Mail, Github, Linkedin, Twitter } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a]">
      {/* Main content */}
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* CTA left */}
          <div className="lg:col-span-5">
            <p className="text-[#444] text-[10px] tracking-[0.14em] uppercase font-medium mb-8">
              / FORGEE — MVP STUDIO
            </p>
            <h2 className="text-[2.8rem] md:text-[3.5rem] font-black leading-[0.92] tracking-tight mb-10">
              Got a thing<br />
              you want <span className="text-[#d4ff00]">built?</span>
            </h2>
            <div className="flex flex-wrap items-center gap-5">
              <Button href="/contact" variant="primary">Start a Project</Button>
              <a href="mailto:hello@forgee.studio" className="flex items-center gap-2 text-[#666] hover:text-white text-sm transition-colors">
                <Mail size={13} strokeWidth={1.5} />
                hello@forgee.studio
              </a>
            </div>
          </div>

          {/* Nav cols */}
          <div className="lg:col-span-7 grid grid-cols-3 gap-8 lg:pl-8">
            <div>
              <p className="text-[#333] text-[10px] tracking-[0.14em] uppercase font-medium mb-6">STUDIO</p>
              <ul className="space-y-4">
                {["Services","Work","About","Careers"].map(l=>(
                  <li key={l}>
                    <Link href={`/${l.toLowerCase()}`} className="text-[#888] hover:text-white text-sm transition-colors">{l}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[#333] text-[10px] tracking-[0.14em] uppercase font-medium mb-6">RESOURCES</p>
              <ul className="space-y-4">
                <li><Link href="/journal" className="text-[#888] hover:text-white text-sm transition-colors">Journal</Link></li>
                <li><Link href="/contact" className="text-[#888] hover:text-white text-sm transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-[#333] text-[10px] tracking-[0.14em] uppercase font-medium mb-6">WHERE</p>
              <p className="text-[#888] text-sm">Berlin · Lisbon</p>
              <p className="text-[#555] text-sm mt-2 leading-relaxed">Remote-first, EU & US hours</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#141414]">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="text-[#333] text-xs">© {year} Forgee Studio. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-5">
            {[
              { Icon: Github, href: "https://github.com", label: "GitHub" },
              { Icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
              { Icon: Twitter, href: "https://twitter.com", label: "Twitter" },
            ].map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                aria-label={label} className="text-[#333] hover:text-white transition-colors">
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
