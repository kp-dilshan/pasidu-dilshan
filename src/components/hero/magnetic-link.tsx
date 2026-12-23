'use client';

import { T } from '@/components/ui/language';


import { ArrowUpRight } from 'lucide-react';
import { useHeroMotion } from './hero-motion';

export function MagneticLink({ href, variant, children }: {
  href: string;
  variant: 'primary' | 'secondary';
  children: string;
}) {
  const { running } = useHeroMotion();
  return (
    <a href={href} className={`button button-${variant} hero-action`}
      onPointerMove={(event) => {
        if (!running || event.pointerType !== 'mouse') return;
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--magnet-x', `${(event.clientX - bounds.left - bounds.width / 2) * .12}px`);
        event.currentTarget.style.setProperty('--magnet-y', `${(event.clientY - bounds.top - bounds.height / 2) * .19}px`);
      }}
      onPointerLeave={(event) => {
        event.currentTarget.style.removeProperty('--magnet-x');
        event.currentTarget.style.removeProperty('--magnet-y');
      }}>
      <span><T>{children}</T><ArrowUpRight size={17} aria-hidden /></span>
    </a>
  );
}
