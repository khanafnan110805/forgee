import Link from "next/link";

interface LogoProps {
  className?: string;
}

export function Logo({ className = "" }: LogoProps) {
  return (
    <Link href="/" className={`flex items-center gap-2.5 group ${className}`} aria-label="Forgee Home">
      {/* F square logo mark */}
      <div className="relative w-9 h-9 bg-[#d4ff00] flex items-center justify-center flex-shrink-0">
        <span className="text-black font-black text-lg leading-none">F</span>
        {/* corner dot */}
        <div className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 bg-[#d4ff00]" />
      </div>
      <span className="text-white font-bold text-xl tracking-tight">forgee.</span>
    </Link>
  );
}
