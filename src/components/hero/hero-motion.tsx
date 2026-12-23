'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { Pause, Play } from 'lucide-react';

interface MotionState {
  running: boolean;
  reduced: boolean;
  visible: boolean;
  pointer: { current: { x: number; y: number } };
}

const HeroMotionContext = createContext<MotionState | null>(null);

export function useHeroMotion() {
  const motion = useContext(HeroMotionContext);
  if (!motion) throw new Error('Hero motion controls require HeroMotion');
  return motion;
}

export function HeroMotion({ children }: { children: ReactNode }) {
  const section = useRef<HTMLElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [paused, setPaused] = useState(false);
  const running = visible && !reduced && !paused;

  useEffect(() => {
    const hero = section.current;
    if (!hero) return;

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;
    const syncVisibility = () => setVisible(inView && !document.hidden);
    const syncPreference = () => setReduced(preference.matches);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncVisibility();
    });
    observer.observe(hero);
    syncPreference();
    preference.addEventListener('change', syncPreference);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', syncPreference);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  function resetPointer() {
    pointer.current.x = 0;
    pointer.current.y = 0;
    section.current?.style.removeProperty('--hero-x');
    section.current?.style.removeProperty('--hero-y');
  }

  return (
    <HeroMotionContext.Provider value={{ running, reduced, visible, pointer }}>
      <section ref={section} id="home" className="cinematic-hero" tabIndex={-1}
        data-running={running} data-reduced={reduced}
        onPointerMove={(event) => {
          if (!running || event.pointerType !== 'mouse') return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
          const y = (event.clientY - bounds.top) / bounds.height * 2 - 1;
          pointer.current.x = x;
          pointer.current.y = y;
          event.currentTarget.style.setProperty('--hero-x', String(x));
          event.currentTarget.style.setProperty('--hero-y', String(y));
        }}
        onPointerLeave={resetPointer}>
        {children}
        <button className="button button-icon hero-pause" type="button"
          aria-label={paused ? 'Resume hero motion' : 'Pause hero motion'} title={paused ? 'Resume hero motion' : 'Pause hero motion'}
          disabled={reduced} onClick={() => { resetPointer(); setPaused(!paused); }}>
          {paused ? <Play size={16} aria-hidden /> : <Pause size={16} aria-hidden />}
        </button>
      </section>
    </HeroMotionContext.Provider>
  );
}
