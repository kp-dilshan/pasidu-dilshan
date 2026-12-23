'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useSyncExternalStore, useState } from 'react';
import { Layers3, RotateCcw } from 'lucide-react';
import { useHeroMotion } from '../hero/hero-motion';
import { BoardFallback } from './board-fallback';

const BoardCanvas = dynamic(() => import('./board-canvas').then((module) => module.BoardCanvas), {
  ssr: false,
});

const desktopQuery = '(min-width: 900px) and (hover: hover) and (pointer: fine)';
function subscribe(callback: () => void) {
  const media = window.matchMedia(desktopQuery);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}
function canUse3D() {
  return window.matchMedia(desktopQuery).matches && ((navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8) >= 4;
}

function InteractiveBoard({ onUnavailable }: { onUnavailable: () => void }) {
  const { running, reduced, pointer } = useHeroMotion();
  const [ready, setReady] = useState(false);
  const [exploded, setExploded] = useState(false);
  const [visible, setVisible] = useState(false);
  const display = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!display.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(display.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={display} className="engineering-scene" data-scene={ready ? 'webgl' : 'static'}
      data-rendering={running && visible && ready}>
      <div className="engineering-display" aria-hidden="true">
        <BoardFallback />
        <BoardCanvas running={running && visible && !reduced} exploded={exploded} pointer={pointer}
          onReady={() => setReady(true)} onUnavailable={onUnavailable} />
      </div>
      {ready && (
        <button type="button" className="button button-icon scene-layer-control" aria-label="Exploded board view"
          aria-pressed={exploded} title="Exploded board view"
          onClick={() => setExploded(!exploded)}><Layers3 size={17} aria-hidden /></button>
      )}
    </div>
  );
}

export function EngineeringScene() {
  const { reduced } = useHeroMotion();
  const desktop = useSyncExternalStore(subscribe, canUse3D, () => false);
  const [failed, setFailed] = useState(false);

  if (desktop && !reduced && !failed) return <InteractiveBoard onUnavailable={() => setFailed(true)} />;

  return (
    <div className="engineering-scene" data-scene="static">
      <div className="engineering-display" aria-hidden="true"><BoardFallback /></div>
      {desktop && !reduced && failed && (
        <button type="button" className="button button-icon scene-layer-control" aria-label="Retry 3D board"
          title="Retry 3D board" onClick={() => setFailed(false)}><RotateCcw size={17} aria-hidden /></button>
      )}
    </div>
  );
}
