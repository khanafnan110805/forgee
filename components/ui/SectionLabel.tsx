interface SectionLabelProps { children: React.ReactNode; className?: string; }

export function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <p className={`text-[#555] text-[10px] tracking-[0.15em] uppercase font-medium mb-6 ${className}`}>
      / {children}
    </p>
  );
}
