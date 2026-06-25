import Wordmark from "@/components/ui/Wordmark";
import { brand, nav } from "@/lib/copy";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.07] bg-ink">
      <div className="container-px py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Wordmark />
            <p className="max-w-sm text-[15px] leading-relaxed text-ash">
              {brand.shortBoilerplate}
            </p>
            <p className="mt-2 font-display text-sm font-medium tracking-tight text-mist">
              {brand.tagline}
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[12px] font-medium uppercase tracking-[0.18em] text-ash/70">
              Explore
            </span>
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[15px] text-mist transition-colors hover:text-snow"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-4">
            <span className="text-[12px] font-medium uppercase tracking-[0.18em] text-ash/70">
              Get started
            </span>
            <a
              href="#contact"
              className="text-[15px] text-mist transition-colors hover:text-snow"
            >
              {brand.primaryCta}
            </a>
            <a
              href="#contact"
              className="text-[15px] text-mist transition-colors hover:text-snow"
            >
              {brand.secondaryCta}
            </a>
            <span className="mt-2 text-[15px] text-mist">Malaysia · C&I</span>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 text-[13px] text-ash md:flex-row md:items-center">
          <span>© {year} FaradayBESS. All rights reserved.</span>
          <span className="text-ash/70">
            Data first. Engineering second. Capex last.
          </span>
        </div>
      </div>
    </footer>
  );
}
