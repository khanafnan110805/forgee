"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { navItems } from "@/data";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-[#0a0a0a] border-b border-[#1a1a1a]" : "bg-transparent"}`}>
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="flex items-center justify-between h-[68px]">
            <Logo />

            {/* Desktop nav */}
            <nav className="hidden md:flex items-center gap-8 lg:gap-10">
              {navItems.map(item => {
                const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <Link key={item.href} href={item.href}
                    className={`text-[0.88rem] font-medium transition-colors duration-150 ${active ? "text-[#d4ff00]" : "text-[#bbb] hover:text-white"}`}>
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <Button href="/contact" variant="primary" className="hidden md:inline-flex" showArrow>
                Start a Project
              </Button>
              <button onClick={() => setOpen(!open)} className="md:hidden p-1 text-white" aria-label="Menu">
                {open ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      {open && (
        <div className="fixed inset-0 z-40 bg-[#0a0a0a] pt-[68px] flex flex-col">
          <nav className="flex-1 px-6 py-8">
            {navItems.map((item, i) => {
              const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link key={item.href} href={item.href}
                  style={{ animationDelay: `${i*50}ms` }}
                  className={`flex items-center justify-between text-[2.5rem] font-black leading-none border-b border-[#1a1a1a] py-6 tracking-tight transition-colors duration-150 ${active ? "text-[#d4ff00]" : "text-white hover:text-[#d4ff00]"}`}>
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="px-6 pb-8">
            <Button href="/contact" variant="primary" className="w-full justify-center">Start a Project</Button>
            <p className="text-[#444] text-sm mt-6">hello@forgee.studio</p>
            <p className="text-[#333] text-sm mt-1">Berlin · Lisbon · Remote</p>
          </div>
        </div>
      )}
    </>
  );
}
