"use client";

import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full text-[15px] font-medium tracking-tight transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:opacity-60";

const sizes = "h-12 px-7";

const variants: Record<Variant, string> = {
  primary:
    "bg-current-gradient bg-[length:200%_auto] text-white shadow-[0_8px_30px_-8px_rgba(255,45,45,0.55)] hover:bg-[position:100%_50%] hover:shadow-[0_12px_44px_-8px_rgba(255,45,45,0.7)] hover:-translate-y-0.5",
  secondary:
    "border border-white/15 bg-white/[0.03] text-snow backdrop-blur-sm hover:border-white/35 hover:bg-white/[0.06] hover:-translate-y-0.5",
  ghost: "text-mist hover:text-snow",
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  arrow = true,
  onClick,
  type = "button",
}: {
  children: ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <svg
          viewBox="0 0 16 16"
          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M3 8h10M9 4l4 4-4 4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </>
  );

  const cls = `${base} ${sizes} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={cls} onClick={onClick}>
      {content}
    </button>
  );
}
