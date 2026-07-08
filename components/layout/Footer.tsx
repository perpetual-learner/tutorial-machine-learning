import Link from "next/link";
import Wordmark from "@/components/ui/Wordmark";
import { brand, footer, nav } from "@/lib/copy";

export default function Footer() {
  return (
    <footer className="border-t border-steel bg-carbon">
      <div className="container-px grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div className="max-w-sm">
          <Wordmark />
          <p className="mt-4 text-[14px] leading-relaxed text-ash">
            {brand.boilerplate}
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="eyebrow">Site</p>
          <ul className="mt-4 space-y-2.5">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[14px] text-titanium transition-colors duration-tick hover:text-paper"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="eyebrow">Engineering standards</p>
          <p className="mt-4 max-w-xs text-[14px] leading-relaxed text-ash">
            {footer.compliance}
          </p>
        </div>
      </div>

      <div className="border-t border-steel">
        <div className="container-px flex flex-col gap-2 py-6 font-mono text-[12px] text-ash sm:flex-row sm:items-center sm:justify-between">
          <span>{footer.legal}</span>
          <span>Peninsular Malaysia</span>
        </div>
      </div>
    </footer>
  );
}
