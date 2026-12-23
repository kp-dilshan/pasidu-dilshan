'use client';

import { T } from '@/components/ui/language';


import { useEffect, useState } from 'react';
import { useHeroMotion } from './hero-motion';

export function RotatingInterests({ interests }: { interests: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const { running } = useHeroMotion();

  useEffect(() => {
    if (!running || interests.length < 2) return;
    const timer = window.setInterval(() => setIndex((previous) => (previous + 1) % interests.length), 3100);
    return () => window.clearInterval(timer);
  }, [interests.length, running]);

  return (
    <p className="hero-interests">
      <span className="sr-only">Areas of interest: {interests.join(', ')}</span>
      <span aria-hidden="true" className="interest-label"><T>{"Exploring"}</T></span>
      <span aria-hidden="true" className="interest-mask"><span key={index} className="interest-value"><T>{interests[index]}</T></span></span>
    </p>
  );
}
