'use client';

import { Component, useEffect, type ReactNode } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { useSyncExternalStore } from 'react';
import { themeChangeEvent } from '@/lib/theme';
import { CircuitBoard } from './circuit-board';

function subscribeTheme(onChange: () => void) {
  window.addEventListener(themeChangeEvent, onChange);
  return () => window.removeEventListener(themeChangeEvent, onChange);
}

class CanvasBoundary extends Component<{ onUnavailable: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onUnavailable();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function ContextMonitor({ onUnavailable }: { onUnavailable: () => void }) {
  const canvas = useThree((state) => state.gl.domElement);
  useEffect(() => {
    const onLost = (event: Event) => {
      event.preventDefault();
      onUnavailable();
    };
    canvas.addEventListener('webglcontextlost', onLost);
    return () => canvas.removeEventListener('webglcontextlost', onLost);
  }, [canvas, onUnavailable]);
  return null;
}

interface CanvasProps {
  running: boolean;
  exploded: boolean;
  pointer: { current: { x: number; y: number } };
  onReady: () => void;
  onUnavailable: () => void;
}

export function BoardCanvas({ running, exploded, pointer, onReady, onUnavailable }: CanvasProps) {
  const light = useSyncExternalStore(subscribeTheme, () => document.documentElement.dataset.theme === 'light', () => false);

  return (
    <CanvasBoundary onUnavailable={onUnavailable}>
      <Canvas className="board-canvas" frameloop={running ? 'always' : 'demand'} dpr={[1, 1.4]}
        camera={{ position: [0, -5.5, 9], fov: 37 }} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
        onCreated={onReady}>
        <ambientLight color={light ? '#fff1dd' : '#f9dfcf'} intensity={light ? 1.65 : 1.15} />
        <directionalLight position={[-3, 4, 6]} color="#fff1dd" intensity={light ? 3.0 : 2.6} />
        <pointLight position={[3, 0, 3]} color="#ff4335" intensity={light ? 11 : 24} distance={12} decay={2} />
        <CircuitBoard light={light} running={running} pointer={pointer} exploded={exploded} />
        <ContextMonitor onUnavailable={onUnavailable} />
      </Canvas>
    </CanvasBoundary>
  );
}
