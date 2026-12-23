'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { useHeroMotion } from '../hero/hero-motion';
import { SignalFallback } from './signal-fallback';

const SignalCanvas = dynamic(() => import('./signal-canvas').then(({ SignalCanvas }) => SignalCanvas), { ssr: false });

export function SignalScene() {
  const { running, reduced, visible, pointer } = useHeroMotion();
  const [eligible, setEligible] = useState(false);
  const [requested, setRequested] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const device = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
    const frame = requestAnimationFrame(() => {
      setEligible((device.deviceMemory ?? 4) >= 4 && (device.hardwareConcurrency || 4) >= 4 && !device.connection?.saveData);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!eligible || !visible || reduced || requested) return;
    const start = window.setTimeout(() => setRequested(true), 180);
    return () => window.clearTimeout(start);
  }, [eligible, visible, reduced, requested]);

  const active = requested && !reduced && !failed;
  return <div className="signal-field" data-scene={active && ready ? 'webgl' : 'static'}
    data-rendering={active && ready && running}>
    <div className="signal-art" aria-hidden="true">
      <SignalFallback />
      {active && <SignalCanvas running={running} pointer={pointer} onReady={() => setReady(true)}
        onUnavailable={() => { setReady(false); setFailed(true); }} />}
    </div>
    {failed && !reduced && <button type="button" className="button button-secondary signal-retry"
      onClick={() => { setFailed(false); document.getElementById('home')?.focus({ preventScroll: true }); }}>Retry signal animation</button>}
  </div>;
}
