const samples = 64;
const bands = Array.from({ length: 13 }, (_, i) => (i - 6) / 6);
function path(lane: number, mobile: boolean) {
  return Array.from({ length: samples + 1 }, (_, i) => {
    const x = -1.12 + i / samples * 2.24;
    const turn = Math.sin(x * 3.3 - .65);
    const y = (mobile ? .05 : -.23) + Math.sin(x * 3.15 - .8) * .24
      + lane * (.09 + .125 * (turn * .5 + .5)) + Math.cos(x * 6.3 + lane) * .028;
    return `${i === 0 ? 'M' : 'L'}${((x + 1) * 500).toFixed(1)},${((1 - y) * 350).toFixed(1)}`;
  }).join(' ');
}

export function SignalFallback() {
  return <svg className="signal-fallback" viewBox="0 0 1000 700" preserveAspectRatio="none" fill="none" aria-hidden="true">
    {[false,true].map((mobile) => <g key={String(mobile)} className={mobile ? 'signal-mobile' : 'signal-wide'}>
      {bands.map((lane,index) => <path key={lane} d={path(lane,mobile)} stroke="currentColor"
        strokeWidth={index === 6 ? 1.65 : .8} opacity={index === 6 ? .66 : .19 + (1 - Math.abs(lane)) * .22} />)}
    </g>)}
  </svg>;
}
