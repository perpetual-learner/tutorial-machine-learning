import type { ReactNode } from "react";

/** Inner-page opening band: mono eyebrow + oversized H1, quiet by design. */
export default function PageHero({
  eyebrow,
  title,
  children,
  tone = "dark",
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={
        tone === "dark"
          ? "border-b border-steel bg-carbon"
          : "on-paper border-b border-carbon/15 bg-paper"
      }
    >
      <div className="container-px pb-16 pt-36 md:pb-24 md:pt-48">
        <p className="eyebrow">{eyebrow}</p>
        <h1
          className={`mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.02] tracking-display sm:text-5xl lg:text-[64px] ${
            tone === "dark" ? "text-paper" : "text-carbon"
          }`}
        >
          {title}
        </h1>
        {children && (
          <div
            className={`mt-8 max-w-2xl space-y-4 text-[16.5px] leading-relaxed ${
              tone === "dark" ? "text-titanium" : "text-iron"
            }`}
          >
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
