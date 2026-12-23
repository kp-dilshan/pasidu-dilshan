import { CircuitPaths } from './circuit-paths';

export function HeroBackground() {
  return (
    <div className="hero-environment" aria-hidden="true">
      <div className="hero-illumination" /><div className="hero-grid" />
      <CircuitPaths />
      <div className="hero-particles"><i /><i /><i /><i /><i /><i /></div>
    </div>
  );
}
