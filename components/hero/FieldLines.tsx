"use client";

/**
 * Slow-drifting electromagnetic field lines — a nod to Faraday.
 * Pure SVG + CSS, decorative only.
 */
export default function FieldLines({
  className = "",
}: {
  className?: string;
}) {
  const lines = [0, 1, 2, 3, 4, 5];

  return (
    <svg
      className={className}
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="field-stroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2FD4FF" stopOpacity="0" />
          <stop offset="0.5" stopColor="#2FD4FF" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FF2D2D" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="field-node" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FF6B2C" />
          <stop offset="1" stopColor="#FF2D2D" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="origin-center" opacity="0.7">
        {lines.map((i) => {
          const spread = (i - 2.5) * 70;
          return (
            <path
              key={i}
              d={`M -100 ${400 + spread * 0.2}
                  C 250 ${260 + spread}, 500 ${540 + spread}, 700 ${400 + spread * 0.4}
                  S 1100 ${300 + spread}, 1320 ${400 + spread * 0.1}`}
              stroke="url(#field-stroke)"
              strokeWidth="1.2"
              style={{
                strokeDasharray: "10 16",
                animation: `field-drift ${18 + i * 3}s linear infinite`,
                animationDelay: `${i * -2.4}s`,
              }}
            />
          );
        })}
      </g>

      <circle cx="700" cy="400" r="120" fill="url(#field-node)" opacity="0.22" />

      <style>{`
        @keyframes field-drift {
          to { stroke-dashoffset: -260; }
        }
        @media (prefers-reduced-motion: reduce) {
          path { animation: none !important; }
        }
      `}</style>
    </svg>
  );
}
