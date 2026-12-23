import { useEffect, useState } from 'react';

export function useRotatingRole(roles: readonly string[]) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let interval: number | undefined;
    function sync() {
      window.clearInterval(interval);
      if (!reducedMotion.matches && roles.length > 1) {
        interval = window.setInterval(() => setIndex((current) => (current + 1) % roles.length), 3000);
      }
    }
    sync();
    reducedMotion.addEventListener('change', sync);
    return () => {
      reducedMotion.removeEventListener('change', sync);
      window.clearInterval(interval);
    };
  }, [roles.length]);

  return roles[index] ?? roles[0] ?? '';
}
