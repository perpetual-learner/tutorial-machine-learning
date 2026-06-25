import { ReactNode } from "react";
import Reveal from "./Reveal";

export function Eyebrow({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <span
      className={`eyebrow ${dark ? "!text-ink/50" : ""}`}
    >
      <span className="h-px w-7 bg-current-gradient" aria-hidden="true" />
      {children}
    </span>
  );
}

export default function SectionHeading({
  eyebrow,
  children,
  className = "",
  dark = false,
  align = "left",
}: {
  eyebrow?: ReactNode;
  children: ReactNode;
  className?: string;
  dark?: boolean;
  align?: "left" | "center";
}) {
  return (
    <div
      className={`flex flex-col gap-5 ${
        align === "center" ? "items-center text-center" : ""
      } ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <Eyebrow dark={dark}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={`max-w-3xl font-display text-3xl font-semibold leading-[1.08] tracking-tightest sm:text-4xl md:text-[44px] ${
            dark ? "text-ink" : "text-snow"
          }`}
        >
          {children}
        </h2>
      </Reveal>
    </div>
  );
}
