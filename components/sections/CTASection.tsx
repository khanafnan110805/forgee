import { Button } from "@/components/ui/Button";

interface CTASectionProps {
  label?: string;
  heading: React.ReactNode;
  subtext?: string;
  buttonLabel?: string;
  buttonHref?: string;
}

export function CTASection({
  label = "READY WHEN YOU ARE",
  heading,
  subtext = "We reply within 24 hours. No discovery fee for the first call. No NDA paperwork until you want one.",
  buttonLabel = "START A PROJECT",
  buttonHref = "/contact",
}: CTASectionProps) {
  return (
    <section className="px-6 md:px-10 lg:px-16 py-8 md:py-12 bg-[#0a0a0a]">
      <div className="max-w-[1400px] mx-auto">
        <div className="bg-[#d4ff00] px-10 md:px-16 py-14 md:py-20 relative overflow-hidden">
          {/* decorative rings */}
          <div className="absolute right-[-80px] top-0 bottom-0 flex items-center pointer-events-none" aria-hidden>
            <div className="w-[420px] h-[420px] rounded-full border border-black/8 absolute"/>
            <div className="w-[280px] h-[280px] rounded-full border border-black/10 absolute"/>
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
            <div className="max-w-xl">
              <p className="text-black/50 text-[10px] tracking-[0.16em] uppercase font-medium mb-6">
                / {label}
              </p>
              <h2 className="text-display-md text-black leading-[0.92]">{heading}</h2>
              {subtext && (
                <p className="text-black/60 text-sm mt-7 max-w-sm leading-[1.7]">{subtext}</p>
              )}
            </div>
            <div className="flex-shrink-0">
              <Button href={buttonHref} variant="dark" showArrow>{buttonLabel}</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
