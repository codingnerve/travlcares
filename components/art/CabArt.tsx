/** Original artwork: a generic cab. Carries no company branding. */
export function CabArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 320" className={className} aria-hidden="true">
      {/* skyline */}
      <g fill="#fff" opacity="0.08">
        <path d="M30 262V150h56v112ZM98 262V96h48v166ZM158 262v-82h60v82ZM440 262V120h52v142ZM504 262v-96h46v96ZM562 262V76h50v186Z" />
      </g>
      <path d="M10 266h620" stroke="#fff" strokeWidth="3" opacity="0.35" />
      <path d="M40 292h80M180 292h80M320 292h80M460 292h80" stroke="#fff" strokeWidth="4" opacity="0.25" />
      {/* roof sign */}
      <rect x="286" y="78" width="68" height="26" rx="5" fill="#fff" />
      <text x="320" y="97" textAnchor="middle" fontSize="17" fontWeight="800" fill="#102a43">
        CAB
      </text>
      {/* body */}
      <path
        d="M92 236v-38c0-14 10-24 26-27l62-12 54-48c8-6 16-8 26-8h128c14 0 24 5 32 15l36 43 66 12c20 4 32 17 32 35v28c0 8-6 14-14 14H106c-8 0-14-6-14-14Z"
        fill="#f4b942"
      />
      {/* windows */}
      <path d="M204 160l44-38c4-3 9-5 15-5h45v43Z" fill="#102a43" />
      <path d="M324 117h60c8 0 14 3 19 9l28 34H324Z" fill="#102a43" />
      {/* checker stripe */}
      <g fill="#102a43">
        {Array.from({ length: 22 }, (_, i) => (
          <rect key={i} x={122 + i * 18} y={i % 2 ? 192 : 183} width="18" height="9" />
        ))}
      </g>
      {/* lamps */}
      <rect x="534" y="196" width="20" height="14" rx="4" fill="#fff" />
      <rect x="92" y="196" width="14" height="14" rx="4" fill="#c0392b" />
      {/* wheels */}
      {[184, 462].map((x) => (
        <g key={x}>
          <circle cx={x} cy="250" r="40" fill="#0a1c2e" />
          <circle cx={x} cy="250" r="18" fill="#c3d3e2" />
          <circle cx={x} cy="250" r="6" fill="#102a43" />
        </g>
      ))}
    </svg>
  );
}
