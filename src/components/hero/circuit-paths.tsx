export function CircuitPaths({ intro = false }: { intro?: boolean }) {
  return (
    <svg className={intro ? 'intro-paths' : 'hero-paths'} viewBox="0 0 1200 700" fill="none" aria-hidden="true">
      <g vectorEffect="non-scaling-stroke">
        <path pathLength="1" d="M0 285 H133 L205 213 H390 L456 279 H544" />
        <path pathLength="1" d="M0 478 H195 L282 565 H447 L537 475 H629" />
        <path pathLength="1" d="M1200 141 H1057 L983 215 H822 L747 290 H662" />
        <path pathLength="1" d="M1200 539 H1094 L1032 601 H902 L783 482 H689" />
        <path pathLength="1" d="M1200 356 H1065 L1017 308 H936" />
        <path pathLength="1" d="M688 0 V116 L641 163 V237" />
        <path pathLength="1" d="M863 700 V642 L755 534 H632 L577 589 H526" />
      </g>
      <g className="circuit-nodes">
        <circle cx="544" cy="279" r="4" /><circle cx="629" cy="475" r="4" />
        <circle cx="662" cy="290" r="4" /><circle cx="689" cy="482" r="4" />
        <circle cx="936" cy="308" r="4" /><circle cx="641" cy="237" r="4" />
        <circle cx="526" cy="589" r="4" />
      </g>
    </svg>
  );
}
