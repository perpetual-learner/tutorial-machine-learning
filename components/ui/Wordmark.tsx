import Link from "next/link";

export default function Wordmark({
  className = "",
}: {
  className?: string;
}) {
  return (
    <Link
      href="#top"
      aria-label="FaradayBESS home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="relative grid h-7 w-7 place-items-center">
        <svg
          viewBox="0 0 28 28"
          className="h-7 w-7"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="1"
            y="1"
            width="26"
            height="26"
            rx="8"
            stroke="url(#fb-grad)"
            strokeWidth="1.5"
          />
          <path
            d="M15.5 6.5 9 15.2h4.2L12 21.5l7-9.4h-4.4l1.9-5.6Z"
            fill="url(#fb-grad)"
          />
          <defs>
            <linearGradient
              id="fb-grad"
              x1="2"
              y1="2"
              x2="26"
              y2="26"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#FF2D55" />
              <stop offset="0.5" stopColor="#FF2D2D" />
              <stop offset="1" stopColor="#FF6B2C" />
            </linearGradient>
          </defs>
        </svg>
        <span className="pointer-events-none absolute inset-0 rounded-[8px] bg-current/30 opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-100" />
      </span>
      <span className="font-display text-[17px] font-bold tracking-tightest text-snow">
        Faraday<span className="text-ash font-medium">BESS</span>
      </span>
    </Link>
  );
}
