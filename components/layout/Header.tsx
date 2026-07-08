"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Wordmark from "@/components/ui/Wordmark";
import Button from "@/components/ui/Button";
import { nav } from "@/lib/copy";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close the menu on navigation and lock body scroll while open
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-move ease-settle ${
        scrolled || open
          ? "border-b border-steel bg-carbon/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="container-px flex h-16 items-center justify-between md:h-[72px]">
        <Wordmark />

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={`text-[14px] tracking-tight transition-colors duration-tick ${
                pathname === item.href
                  ? "text-paper"
                  : "text-titanium hover:text-paper"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Button href="/contact" className="!h-10 !px-5 text-[14px]">
            Estimate savings
          </Button>
        </nav>

        {/* mobile trigger */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="grid h-10 w-10 place-items-center text-paper md:hidden"
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span aria-hidden className="relative block h-3 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-move ease-relay ${
                open ? "translate-y-[5.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-px w-5 bg-current transition-transform duration-move ease-relay ${
                open ? "-translate-y-[5.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {/* mobile menu — schedule-table rows, no card carnival */}
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-steel bg-carbon md:hidden"
        >
          <ul className="container-px py-6">
            {nav.map((item, i) => (
              <li key={item.href} className="sched-row !py-4">
                <span className="sched-index">{String(i + 1).padStart(2, "0")}</span>
                <Link
                  href={item.href}
                  className="font-display text-2xl font-medium tracking-tight text-paper"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="container-px pb-10">
            <Button href="/contact" className="w-full">
              Estimate savings
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
