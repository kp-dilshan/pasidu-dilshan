import type { ReactNode } from 'react';

export function BentoGrid({ children, layout }: { children: ReactNode; layout: 'balanced' | 'featured' }) {
  const layoutClass = layout === 'balanced' ? 'bento-balanced' : 'bento-featured';
  return <div className={`bento-grid ${layoutClass}`}>{children}</div>;
}
