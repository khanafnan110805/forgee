import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "dark";
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  showArrow?: boolean;
  external?: boolean;
}

export function Button({ href, onClick, variant = "primary", children, className = "", type = "button", showArrow = true, external = false }: ButtonProps) {
  const base = "inline-flex items-center gap-2 font-bold text-[11px] tracking-[0.13em] uppercase transition-all duration-150 px-6 py-[14px] cursor-pointer select-none";
  const variants = {
    primary: "bg-[#d4ff00] text-black hover:bg-[#c8f500] active:scale-[0.98]",
    outline: "border border-white/25 text-white hover:border-white hover:bg-white/5 active:scale-[0.98]",
    dark: "bg-[#0a0a0a] text-white hover:bg-[#111] active:scale-[0.98]",
  };
  const cls = `${base} ${variants[variant]} ${className}`;
  const content = <>{children}{showArrow && <ArrowUpRight size={13} strokeWidth={2.5} />}</>;

  if (href) {
    return (
      <Link href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
      </Link>
    );
  }
  return <button type={type} onClick={onClick} className={cls}>{content}</button>;
}
