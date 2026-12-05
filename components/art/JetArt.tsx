/** Original artwork: a generic blue airliner. Carries no airline branding. */
export function JetArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 360" className={className} aria-hidden="true">
      {/* clouds */}
      <g fill="#fff" opacity="0.1">
        <path d="M40 292c0-22 20-38 42-34 8-26 52-30 66-4 24-6 46 12 44 38Z" />
        <path d="M424 96c0-16 14-28 31-25 6-19 38-22 49-3 17-4 33 9 32 28Z" />
      </g>
      {/* contrails */}
      <g stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.35">
        <path d="M18 236h118" />
        <path d="M54 256h74" />
        <path d="M30 216h62" />
      </g>
      <g transform="rotate(-9 320 190)">
        {/* far wing and stabiliser */}
        <path d="M330 176 262 96h30l112 80Z" fill="#125a91" />
        <path d="M170 184l-40-34h22l62 34Z" fill="#125a91" />
        {/* tail fin */}
        <path d="M150 184 112 84h48l84 98Z" fill="#1769aa" />
        <path d="M132 110h40l20 24h-51Z" fill="#f4b942" />
        {/* fuselage */}
        <path
          d="M128 178h360c52 0 100 18 110 34-8 18-50 28-108 28H232c-48 0-92-24-104-62Z"
          fill="#fff"
        />
        <path d="M146 208h446c4 2 5 3 6 4-8 18-50 28-108 28H232c-36 0-70-12-86-32Z" fill="#2c83c6" />
        {/* cockpit */}
        <path d="M528 188c18 3 34 9 46 16h-38Z" fill="#102a43" />
        {/* windows */}
        <g fill="#102a43">
          {Array.from({ length: 15 }, (_, i) => (
            <rect key={i} x={230 + i * 18} y="190" width="8" height="11" rx="4" />
          ))}
        </g>
        {/* near wing */}
        <path d="M316 216 214 318h40l160-102Z" fill="#1769aa" />
        <path d="M214 318h40l8-5h-43Z" fill="#f4b942" />
        {/* engine */}
        <rect x="304" y="248" width="78" height="30" rx="15" fill="#c3d3e2" />
        <rect x="368" y="248" width="14" height="30" rx="7" fill="#102a43" />
        {/* near stabiliser */}
        <path d="M184 214l-62 34h28l76-30Z" fill="#1769aa" />
      </g>
    </svg>
  );
}
