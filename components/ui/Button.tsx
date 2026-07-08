import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

// 2px radius, hairline borders, no shadows — DESIGN_PLAN §5.
// Primary spends the accent; carbon text on accent = 5.95:1.
const base =
  "inline-flex h-12 select-none items-center justify-center gap-2 rounded-[2px] px-6 text-[15px] font-medium tracking-tight transition-colors duration-tick ease-settle";

const variants: Record<Variant, string> = {
  primary:
    "bg-accent text-carbon hover:bg-[#FF5C14] active:bg-accent-deep active:text-paper",
  secondary: "border border-steel text-titanium hover:border-ash hover:text-paper",
  ghost: "px-2 text-titanium underline-offset-4 hover:text-paper hover:underline",
};

export default function Button({
  href,
  variant = "primary",
  children,
  className = "",
  type,
}: {
  href?: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  type?: "submit" | "button";
}) {
  const cls = `${base} ${variants[variant]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type ?? "button"} className={cls}>
      {children}
    </button>
  );
}
