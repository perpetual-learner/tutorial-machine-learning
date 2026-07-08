import Link from "next/link";

/** Monochrome type wordmark — the accent is never spent on branding. */
export default function Wordmark({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <Link
      href="/"
      className={`font-display text-[17px] font-semibold tracking-tight ${
        tone === "dark" ? "text-paper" : "text-carbon"
      }`}
      aria-label="FaradayBESS — home"
    >
      Faraday<span className="font-normal">BESS</span>
    </Link>
  );
}
