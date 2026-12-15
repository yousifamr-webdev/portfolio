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
      className={`inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent sm:text-xs sm:tracking-[0.24em] ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="block h-3.5 w-[2px] shrink-0 rounded-full bg-accent"
      />
      <span>{children}</span>
    </div>
  );
}
