import type { ReactNode } from "react";

interface SectionEyebrowProps {
  children: ReactNode;
  className?: string;
}

export function SectionEyebrow({
  children,
  className = "",
}: SectionEyebrowProps) {
  return (
    <div
      className={`inline-flex items-center text-[11px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-xs sm:tracking-[0.24em] ${className}`.trim()}
    >
      <span>{children}</span>
    </div>
  );
}
