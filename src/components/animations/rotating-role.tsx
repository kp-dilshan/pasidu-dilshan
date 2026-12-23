'use client';

import { useRotatingRole } from '@/hooks/use-rotating-role';

export function RotatingRole({ roles }: { roles: readonly string[] }) {
  const role = useRotatingRole(roles);

  return (
    <p className="hero-role">
      <span className="sr-only">{roles.join(', ')}</span>
      <span aria-hidden>{role}</span>
    </p>
  );
}
