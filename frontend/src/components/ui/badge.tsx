import type { ReactNode } from "react";

/** Availability labels. Only these three are used on the site. */
export type Availability = "preview" | "planned" | "vision";

const AVAILABILITY_TEXT: Record<Availability, string> = {
  preview: "Available in development preview",
  planned: "Planned",
  vision: "Vision",
};

/** Monochrome marker: solid = available in preview, ring = planned, dashed ring = vision. */
function AvailabilityMarker({ status }: { status: Availability }) {
  const base = "inline-block w-2 h-2 rounded-full shrink-0";
  if (status === "preview") return <span aria-hidden="true" className={`${base} bg-white`} />;
  if (status === "planned") return <span aria-hidden="true" className={`${base} border border-white/80`} />;
  return <span aria-hidden="true" className={`${base} border border-dashed border-white/70`} />;
}

export function StatusLabel({ status, className = "" }: { status: Availability; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1 text-[11px] sm:text-xs tracking-wide text-neutral-200 ${className}`}
    >
      <AvailabilityMarker status={status} />
      {AVAILABILITY_TEXT[status]}
    </span>
  );
}

/** Marks example content that is not real data. */
export function IllustrativeTag({ children = "Illustrative example", className = "" }: { children?: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded border border-dashed border-white/40 px-2 py-0.5 text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-neutral-300 ${className}`}
    >
      {children}
    </span>
  );
}

/** Small pill above a section heading. */
export function SectionBadge({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={`inline-flex items-center px-5 sm:px-6 py-2.5 sm:py-3 rounded-full border border-white/15 text-[10px] sm:text-[11px] tracking-[0.18em] uppercase text-neutral-300 ${className}`}
    >
      {children}
    </p>
  );
}
