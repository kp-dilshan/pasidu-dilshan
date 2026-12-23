const pins = Array.from({ length: 12 }, (_, index) => 23 + index * 13);

export function BoardFallback() {
  return (
    <svg className="board-fallback" viewBox="0 0 290 245" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="board-metal" x2="1" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#cbc5b9" /><stop offset=".52" stopColor="#777773" /><stop offset="1" stopColor="#b1a699" />
        </linearGradient>
      </defs>
      <g transform="matrix(.98,-.24,.35,.74,5,61)">
        <rect x="5" y="9" width="202" height="163" rx="10" fill="#271819" stroke="#996961" />
        <rect x="5" y="3" width="202" height="163" rx="10" className="fallback-substrate" stroke="#9f6e65" />
        <path d="M20 48H57L74 65H115L142 38H193M20 64H43L64 85H117L139 64H193M20 116H68L80 104H132L149 123H193M22 137H75L94 118H147L167 138H192" stroke="#a67565" strokeWidth="1.2" />
        <path d="M28 119H67L84 102H123L141 84H175" stroke="#e8726f" strokeWidth="2" />
        {[20, 192].flatMap(x => [16, 151].map(y => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#251515" stroke="#c39669" strokeWidth="2" />))}
        {pins.flatMap(x => [11, 145].map(y => <g key={`${x}-${y}`}><rect x={x} y={y} width="6" height="13" rx="1" fill="#bd905b" /><rect x={x + 2} y={y - 3} width="2" height="15" fill="#e6c88d" /></g>))}
        <rect x="67" y="43" width="74" height="65" rx="3" fill="#100d0d" stroke="#97615d" />
        <rect x="73" y="46" width="62" height="54" rx="2" fill="url(#board-metal)" />
        <text x="81" y="69" fill="#241416" fontSize="9" fontFamily="monospace">ESP32</text>
        <path d="M82 78H121M82 83H107" stroke="#332526" opacity=".55" />
        <rect x="164" y="67" width="48" height="35" rx="3" fill="url(#board-metal)" stroke="#d5c7b6" />
        <rect x="201" y="75" width="9" height="19" rx="2" fill="#2e2424" />
        {[31, 45, 151, 163].map((x, index) => <rect key={x} x={x} y={index < 2 ? 76 : 116} width="9" height="5" rx="1" fill="#cfab72" />)}
        <circle cx="28" cy="119" r="3" fill="#ee8a83" />
      </g>
    </svg>
  );
}
