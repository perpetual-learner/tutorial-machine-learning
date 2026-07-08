import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { problem } from "@/lib/copy";

/**
 * The demand-curve visual stays 2D (standing decision) and static — a load
 * profile with the shaved peak as the single accent data point.
 */
function DemandCurve() {
  return (
    <figure className="border border-steel bg-graphite/60 p-4 sm:p-6">
      <svg
        viewBox="0 0 640 320"
        role="img"
        aria-label="A daily load profile: demand peaks briefly above the battery-supported level; the battery discharge shaves the peak that sets the maximum demand charge."
        className="w-full"
      >
        {/* grid */}
        {[60, 110, 160, 210, 260].map((y) => (
          <line key={y} x1="52" x2="620" y1={y} y2={y} stroke="#26282C" strokeWidth="1" />
        ))}
        {/* axes labels */}
        <text x="14" y="64" fill="#8A8F98" fontSize="11" fontFamily="var(--font-mono)">kW</text>
        {["00", "06", "12", "18", "24"].map((t, i) => (
          <text
            key={t}
            x={52 + i * 142}
            y="300"
            fill="#8A8F98"
            fontSize="11"
            fontFamily="var(--font-mono)"
            textAnchor="middle"
          >
            {t}
          </text>
        ))}

        {/* original metered peak — what TNB bills */}
        <line x1="52" x2="620" y1="72" y2="72" stroke="#3A3D42" strokeWidth="1" strokeDasharray="2 4" />
        <text x="620" y="64" fill="#8A8F98" fontSize="11" fontFamily="var(--font-mono)" textAnchor="end">
          metered MD
        </text>

        {/* peak shaved with BESS — the accent data point */}
        <line x1="52" x2="620" y1="128" y2="128" stroke="#FF4D00" strokeWidth="1.5" strokeDasharray="6 5" />
        <text x="620" y="120" fill="#FF4D00" fontSize="11" fontFamily="var(--font-mono)" textAnchor="end">
          MD with BESS
        </text>

        {/* battery discharge region — engineering hatch, not a wash */}
        <defs>
          <pattern id="hatch" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#FF4D00" strokeWidth="1.1" opacity="0.55" />
          </pattern>
        </defs>
        <path d="M 388 128 L 396 96 L 404 72 L 418 72 L 428 92 L 438 128 Z" fill="url(#hatch)" />

        {/* load profile */}
        <path
          d="M 52 250 L 96 250 L 96 232 L 148 232 L 148 208 L 210 208 L 210 188 L 268 188 L 268 172 L 330 172 L 330 156 L 388 156 L 388 128 L 396 96 L 404 72 L 418 72 L 428 92 L 438 128 L 470 128 L 470 156 L 520 156 L 520 196 L 566 196 L 566 236 L 620 236"
          fill="none"
          stroke="#B9BDC4"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* delta marker */}
        <line x1="368" y1="72" x2="368" y2="128" stroke="#FF4D00" strokeWidth="1.5" />
        <line x1="362" y1="72" x2="374" y2="72" stroke="#FF4D00" strokeWidth="1.5" />
        <line x1="362" y1="128" x2="374" y2="128" stroke="#FF4D00" strokeWidth="1.5" />
        <text x="356" y="106" fill="#FF4D00" fontSize="12" fontFamily="var(--font-mono)" textAnchor="end">
          billed kW ↓
        </text>
      </svg>
      <figcaption className="mt-4 border-t border-steel pt-3 font-mono text-[12px] leading-relaxed text-ash">
        A short spike sets the month&apos;s maximum demand charge. The battery
        discharges through the spike; the metered peak never happens.
      </figcaption>
    </figure>
  );
}

export default function Problem() {
  return (
    <section className="border-t border-steel bg-carbon">
      <div className="container-px grid gap-12 py-20 md:py-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <SectionHeading index="02" eyebrow="The problem">
            {problem.h2}
          </SectionHeading>
          <div className="mt-8 max-w-xl space-y-5 text-[16px] leading-relaxed text-titanium">
            {problem.body.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal delay={0.12} className="self-center">
          <DemandCurve />
        </Reveal>
      </div>
    </section>
  );
}
