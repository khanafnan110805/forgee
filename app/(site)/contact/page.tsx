import type { Metadata } from "next";
import { Mail, MapPin, Clock } from "lucide-react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Start a Project",
  description: "Tell us about the thing you're trying to ship. A founder reads every message.",
};

const contactDetails = [
  {
    Icon: Mail,
    label: "EMAIL US",
    value: "hello@forgee.studio",
    sub: null,
    href: "mailto:hello@forgee.studio",
  },
  {
    Icon: MapPin,
    label: "FIND US",
    value: "Berlin · Lisbon",
    sub: "Remote-first, EU & US hours",
    href: null,
  },
  {
    Icon: Clock,
    label: "RESPONSE TIME",
    value: "24 hours, Mon–Fri.",
    sub: null,
    href: null,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-[#0a0a0a] min-h-[52vh] flex flex-col justify-center pt-16 pb-16">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16 w-full">
          <SectionLabel>CONTACT</SectionLabel>
          <h1 className="text-display-lg">
            <span className="text-white block">Tell us about</span>
            <span className="block">
              <span className="text-white">the </span>
              <span className="text-[#d4ff00]">thing</span>
              <span className="text-white"> you&apos;re trying</span>
            </span>
            <span className="text-white block">to ship.</span>
          </h1>
          <p className="text-[#888] text-base md:text-lg mt-8 max-w-[480px] leading-[1.7]">
            Drop a few sentences below. A founder reads every message. We reply within one
            business day with either a meeting link or an honest &ldquo;we&apos;re not the right team.&rdquo;
          </p>
        </div>
      </section>

      {/* FORM + CONTACT DETAILS */}
      <section className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-14 pb-28 md:pb-36">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left — contact info */}
            <div className="lg:col-span-4 space-y-4">
              {contactDetails.map((d, i) => (
                <div key={i} className="border border-[#1e1e1e] p-6 hover:bg-[#0d0d0d] transition-colors duration-200">
                  <d.Icon size={18} strokeWidth={1.5} className="text-[#d4ff00] mb-4" />
                  <p className="text-[#555] text-[10px] tracking-[0.13em] uppercase font-medium mb-2">{d.label}</p>
                  {d.href ? (
                    <a href={d.href} className="text-white font-bold text-[1rem] hover:text-[#d4ff00] transition-colors">
                      {d.value}
                    </a>
                  ) : (
                    <p className="text-white font-bold text-[1rem]">{d.value}</p>
                  )}
                  {d.sub && <p className="text-[#555] text-sm mt-1">{d.sub}</p>}
                </div>
              ))}
            </div>

            {/* Right — form */}
            <div className="lg:col-span-8 border border-[#1e1e1e] p-8 md:p-12">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
