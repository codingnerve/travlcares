/** Original artwork: a generic cruise ship at sea. Carries no cruise line branding. */
export function CruiseArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 400" className={className} aria-hidden="true">
      {/* sky glow and sun */}
      <circle cx="500" cy="96" r="44" fill="#f4b942" opacity="0.9" />
      <circle cx="500" cy="96" r="70" fill="#f4b942" opacity="0.12" />
      {/* distant island */}
      <path d="M40 262c30-22 70-34 110-30 24 2 40 14 58 30Z" fill="#fff" opacity="0.1" />
      <path d="M560 262c14-12 34-18 56-16l24 16Z" fill="#fff" opacity="0.1" />

      {/* funnel */}
      <path d="M402 92h44l-6 46h-44Z" fill="#20a39e" />
      <path d="M404 82h40v14h-40Z" fill="#0a1c2e" />
      {/* upper decks */}
      <path d="M232 168c0-8 6-14 14-14h232c10 0 18 6 22 14l6 14H232Z" fill="#fff" />
      <path d="M196 196c0-8 6-14 14-14h296c10 0 18 6 22 14l8 16H196Z" fill="#eef5fb" />
      <path d="M268 138h176c8 0 14 6 16 16H260c0-9 3-16 8-16Z" fill="#fff" />
      {/* bridge windows */}
      <path d="M446 142h12c3 0 5 2 6 5l2 5h-20Z" fill="#102a43" />
      {/* deck windows */}
      <g fill="#102a43">
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={`a${i}`} x={248 + i * 16} y="162" width="10" height="8" rx="2" />
        ))}
        {Array.from({ length: 18 }, (_, i) => (
          <rect key={`b${i}`} x={214 + i * 17} y="190" width="11" height="9" rx="2" />
        ))}
      </g>
      {/* hull */}
      <path
        d="M92 212h504c8 0 12 8 8 14l-46 66c-4 6-10 8-16 8H170c-8 0-14-4-18-10l-66-66c-5-6-1-12 6-12Z"
        fill="#1769aa"
      />
      <path d="M100 224h492l-6 10H110Z" fill="#fff" opacity="0.9" />
      {/* portholes */}
      <g fill="#fff" opacity="0.75">
        {Array.from({ length: 20 }, (_, i) => (
          <circle key={i} cx={156 + i * 20} cy="252" r="4" />
        ))}
      </g>
      <path d="M152 282h424" stroke="#125a91" strokeWidth="6" />

      {/* water */}
      <path d="M0 290h640v110H0Z" fill="#0a1c2e" opacity="0.55" />
      <g fill="none" stroke="#fff" strokeLinecap="round">
        <path d="M120 304c20-8 40-8 60 0s40 8 60 0" strokeWidth="4" opacity="0.35" />
        <path d="M420 306c20-8 40-8 60 0s40 8 60 0" strokeWidth="4" opacity="0.35" />
        <path d="M40 336c20-8 40-8 60 0s40 8 60 0M300 340c20-8 40-8 60 0s40 8 60 0" strokeWidth="3" opacity="0.2" />
        <path d="M160 372c20-8 40-8 60 0s40 8 60 0M480 368c20-8 40-8 60 0" strokeWidth="3" opacity="0.15" />
      </g>
    </svg>
  );
}
