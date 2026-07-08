/**
 * Static BESS cabinet cross-section — engineering elevation drawing.
 * Serves as: (a) the reduced-motion / small-viewport / WebGL-failure
 * rendering of the flagship scene, (b) the pre-mount placeholder while the
 * 3D chunk loads. Accent appears once: the busbar trace.
 */
export default function StackDiagram({ className = "" }: { className?: string }) {
  const moduleRows = [0, 1, 2, 3, 4];
  return (
    <svg
      viewBox="0 0 560 640"
      role="img"
      aria-label="Cross-section of a battery energy storage cabinet: cells grouped into modules, modules stacked into a rack, connected through a busbar to the power conversion system."
      className={className}
    >
      {/* cabinet shell */}
      <rect x="90" y="40" width="380" height="560" fill="none" stroke="#B9BDC4" strokeWidth="2" />
      <rect x="104" y="54" width="352" height="532" fill="none" stroke="#26282C" strokeWidth="1" />

      {/* module shelves */}
      {moduleRows.map((r) => {
        const y = 78 + r * 88;
        return (
          <g key={r}>
            <rect x="120" y={y} width="272" height="64" fill="#141517" stroke="#3A3D42" strokeWidth="1" />
            {/* cells */}
            {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
              <rect
                key={c}
                x={128 + c * 33}
                y={y + 8}
                width="25"
                height="48"
                fill="none"
                stroke="#8A8F98"
                strokeWidth="1"
              />
            ))}
            {/* module tap to busbar */}
            <line x1="392" y1={y + 32} x2="418" y2={y + 32} stroke="#FF4D00" strokeWidth="1.5" />
          </g>
        );
      })}

      {/* busbar — the single accent trace */}
      <line x1="418" y1="110" x2="418" y2="530" stroke="#FF4D00" strokeWidth="2" />
      <line x1="418" y1="530" x2="418" y2="552" stroke="#FF4D00" strokeWidth="2" />

      {/* PCS block */}
      <rect x="120" y="520" width="272" height="52" fill="#141517" stroke="#8A8F98" strokeWidth="1.2" />
      <text x="136" y="551" fill="#B9BDC4" fontSize="13" fontFamily="var(--font-mono)">
        PCS · power conversion
      </text>
      <line x1="418" y1="552" x2="392" y2="552" stroke="#FF4D00" strokeWidth="1.5" />

      {/* leader labels */}
      <g fontFamily="var(--font-mono)" fontSize="12" fill="#8A8F98">
        <line x1="128" y1="30" x2="140" y2="86" stroke="#3A3D42" strokeWidth="1" />
        <text x="96" y="24">cell</text>
        <line x1="470" y1="166" x2="392" y2="166" stroke="#3A3D42" strokeWidth="1" />
        <text x="476" y="170">module</text>
        <line x1="470" y1="342" x2="456" y2="342" stroke="#3A3D42" strokeWidth="1" />
        <text x="476" y="346">rack</text>
        <text x="476" y="440" fill="#FF4D00">busbar</text>
        <line x1="470" y1="436" x2="422" y2="436" stroke="#FF4D00" strokeWidth="1" opacity="0.6" />
      </g>

      {/* dimension ticks — drawing furniture */}
      <g stroke="#3A3D42" strokeWidth="1">
        <line x1="70" y1="40" x2="70" y2="600" />
        <line x1="64" y1="40" x2="76" y2="40" />
        <line x1="64" y1="600" x2="76" y2="600" />
      </g>
      <text
        x="58"
        y="324"
        fill="#8A8F98"
        fontSize="11"
        fontFamily="var(--font-mono)"
        transform="rotate(-90 58 324)"
        textAnchor="middle"
      >
        rack elevation
      </text>
    </svg>
  );
}
