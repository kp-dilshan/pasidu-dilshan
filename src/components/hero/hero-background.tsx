import { SignalScene } from '../three/signal-scene';

export function HeroBackground() {
  return <div className="hero-environment">
    <div className="hero-illumination" aria-hidden="true" />
    <div className="hero-grid" aria-hidden="true" />
    <SignalScene />
  </div>;
}
