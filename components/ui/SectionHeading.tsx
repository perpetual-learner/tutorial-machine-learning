import type { ReactNode } from "react";

/**
 * Section header pattern: mono eyebrow index + oversized display h2.
 * `tone` follows the surface the section sits on.
 */
export default function SectionHeading({
  index,
  eyebrow,
  children,
  tone = "dark",
  className = "",
}: {
  index?: string;
  eyebrow: string;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  const heading = tone === "dark" ? "text-paper" : "text-carbon";
  return (
    <div className={className}>
      <p className="eyebrow">
        {index && <span className="mr-3">{index}</span>}
        {eyebrow}
      </p>
      <h2
        className={`mt-4 max-w-4xl font-display text-3xl font-semibold leading-[1.04] tracking-display sm:text-4xl lg:text-[44px] ${heading}`}
      >
        {children}
      </h2>
    </div>
  );
}
