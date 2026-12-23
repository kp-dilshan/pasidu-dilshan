'use client';

import { T } from '@/components/ui/language';


import { useEffect, useState } from 'react';
import { CircuitPaths } from './circuit-paths';

export function CinematicIntro() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (media.matches || location.hash) return;
    try {
      if (sessionStorage.getItem('pdk-intro-v1')) return;
    } catch {
      return;
    }

    const listeners = new AbortController();
    const frame = requestAnimationFrame(() => {
      try {
        sessionStorage.setItem('pdk-intro-v1', 'seen');
        setPlaying(true);
      } catch {
        // Skip the optional intro when the session cannot be remembered.
      }
    });
    const stop = () => {
      cancelAnimationFrame(frame);
      listeners.abort();
      setPlaying(false);
    };
    const timer = window.setTimeout(stop, 1250);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') stop();
    };
    const onFocus = (event: FocusEvent) => {
      if (event.target instanceof Element && !event.target.closest('.cinematic-intro')) stop();
    };
    window.addEventListener('keydown', onKey, { signal: listeners.signal });
    document.addEventListener('focusin', onFocus, { signal: listeners.signal });
    media.addEventListener('change', stop, { signal: listeners.signal });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      listeners.abort();
    };
  }, []);

  return playing ? (
    <div className="cinematic-intro" onAnimationEnd={(event) => {
      if (event.target === event.currentTarget) setPlaying(false);
    }}>
      <CircuitPaths intro />
      <span className="intro-monogram" aria-hidden="true">PD<span>K</span></span>
      <button type="button" className="button intro-skip" onClick={() => setPlaying(false)}><T>{"Skip intro"}</T></button>
    </div>
  ) : null;
}
