'use client';

import { Component, useEffect, useMemo, useRef, useSyncExternalStore, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { BufferGeometry, Color, Float32BufferAttribute, MathUtils, ShaderMaterial, Vector2 } from 'three';
import { themeChangeEvent } from '@/lib/theme';
import { heroScroll } from '@/lib/scroll-motion';

const vertex = `
uniform float uTime, uExit, uMobile, uPixelRatio;
uniform vec2 uPointer;
varying float vLane, vPosition, vDepth, vPulse;
void main() {
  float lane=position.y;
  float x=position.x;
  float beat=x*3.3-.65+uTime*.46;
  float z=sin(beat+lane*1.42)*.52+lane*.22;
  float y=mix(-.23,.05,uMobile)+sin(x*3.15-.8+uTime*.36)*.24
    +lane*(.09+.125*(sin(beat)*.5+.5))+cos(x*6.3+lane+uTime*.37)*.028;
  float perspective=1.0/(1.0-z*.20-uPointer.x*.027+uExit*.10);
  gl_Position=vec4((x+uPointer.x*.046)*perspective,(y+uPointer.y*.048-uExit*.08)*perspective,z*.3,1.);
  gl_PointSize=(2.2+z*1.1)*uPixelRatio;
  vLane=lane; vPosition=x; vDepth=z;
  vPulse=exp(-pow((x-fract(uTime*.12)*2.45+1.19)*14.,2.));
}`;
const fragment = `
uniform vec3 uInk, uGlint;
uniform float uLight, uPulses, uMobile;
varying float vLane, vPosition, vDepth, vPulse;
void main() {
  float focus=1.-abs(vLane);
  float alpha=(.23+.34*focus+.14*uMobile)*(.85+vDepth*.29);
  float pulse=vPulse*uPulses;
  #ifdef POINTS
    alpha*=(1.-smoothstep(.09,.5,length(gl_PointCoord-.5)))*pulse;
  #endif
  vec3 ink=mix(uInk,uGlint,.13*focus+.52*pulse);
  gl_FragColor=vec4(ink,(alpha+.10*pulse)*mix(1.,.81,uLight));
  #include <colorspace_fragment>
}`;

function subscribe(callback: () => void) {
  window.addEventListener(themeChangeEvent,callback);
  return () => window.removeEventListener(themeChangeEvent,callback);
}

class CanvasBoundary extends Component<{ onUnavailable: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onUnavailable(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function ContextMonitor({ onUnavailable }: { onUnavailable: () => void }) {
  const canvas = useThree(state => state.gl.domElement);
  useEffect(() => {
    const lost = (event: Event) => { event.preventDefault(); onUnavailable(); };
    canvas.addEventListener('webglcontextlost',lost);
    return () => canvas.removeEventListener('webglcontextlost',lost);
  }, [canvas,onUnavailable]);
  return null;
}

type Pointer = { current: { x: number; y: number } };
function SignalGeometry({ pointer, running, light }: { pointer: Pointer; running: boolean; light: boolean }) {
  const { line, points, uniforms, lineMaterial, pointMaterial } = useMemo(() => {
    const vertices: number[] = [];
    const motes: number[] = [];
    const samples = 120;
    for (let band = 0; band < 23; band++) {
      const lane = (band - 11) / 11;
      for (let step = 0; step < samples; step++) {
        vertices.push(-1.16 + step / samples * 2.32,lane,0,-1.16 + (step+1) / samples * 2.32,lane,0);
      }
      if (band % 2 === 0) {
        for (let index = 0; index < 8; index++) motes.push(-1.01 + index * .29 + (band % 5) * .029,lane,0);
      }
    }
    const line = new BufferGeometry().setAttribute('position',new Float32BufferAttribute(vertices,3));
    const points = new BufferGeometry().setAttribute('position',new Float32BufferAttribute(motes,3));
    const uniforms = { uTime:{value:0},uExit:{value:0},uMobile:{value:0},uPointer:{value:new Vector2()},
      uLight:{value:0},uPixelRatio:{value:1},uPulses:{value:0},uInk:{value:new Color('#b63749')},uGlint:{value:new Color('#f7b3a3')} };
    const options = { vertexShader:vertex, fragmentShader:fragment, uniforms, transparent:true, depthTest:false, depthWrite:false, toneMapped:false };
    return { line, points, uniforms, lineMaterial:new ShaderMaterial(options), pointMaterial:new ShaderMaterial({ ...options,defines:{POINTS:1} }) };
  }, []);
  const invalidate = useThree(state => state.invalidate);
  const width = useThree(state => state.size.width);
  const gl = useThree(state => state.gl);
  const field = useRef(uniforms);
  useEffect(() => () => { line.dispose(); points.dispose(); lineMaterial.dispose(); pointMaterial.dispose(); }, [line,points,lineMaterial,pointMaterial]);
  useEffect(() => {
    field.current = uniforms;
    const values = field.current;
    values.uMobile.value = Number(width <= 767);
    values.uPixelRatio.value = gl.getPixelRatio();
    values.uLight.value = Number(light);
    values.uInk.value.set(light ? '#9e4052' : '#bd3d53');
    values.uGlint.value.set(light ? '#b76462' : '#f7b3a3');
    invalidate();
  }, [gl,invalidate,light,uniforms,width]);
  useFrame((_,delta) => {
    if (!running) return;
    const uniforms = field.current;
    const dt = Math.min(delta,.045);
    uniforms.uTime.value += dt;
    uniforms.uExit.value = MathUtils.damp(uniforms.uExit.value,heroScroll.current,3.4,dt);
    uniforms.uPointer.value.x = MathUtils.damp(uniforms.uPointer.value.x, pointer.current.x,3.1,dt);
    uniforms.uPointer.value.y = MathUtils.damp(uniforms.uPointer.value.y, pointer.current.y,3.1,dt);
    uniforms.uPulses.value = MathUtils.smoothstep(uniforms.uTime.value,1.55,2.35);
  });
  return <><lineSegments geometry={line} material={lineMaterial} frustumCulled={false} />
    <points geometry={points} material={pointMaterial} frustumCulled={false} /></>;
}

export function SignalCanvas({ pointer,running,onReady,onUnavailable }: {
  pointer: Pointer; running: boolean; onReady: () => void; onUnavailable: () => void;
}) {
  const light = useSyncExternalStore(subscribe,() => document.documentElement.dataset.theme === 'light',() => false);
  const narrow = useSyncExternalStore(
    (notify) => { const media=matchMedia('(max-width: 767px)'); media.addEventListener('change',notify); return () => media.removeEventListener('change',notify); },
    () => matchMedia('(max-width: 767px)').matches,() => true,
  );
  return <CanvasBoundary onUnavailable={onUnavailable}><Canvas className="signal-canvas" frameloop={running ? 'always' : 'demand'}
    dpr={narrow ? 1 : [1,1.25]} gl={{ alpha:true,antialias:false,powerPreference:'low-power' }} onCreated={onReady}>
    <SignalGeometry pointer={pointer} running={running} light={light} />
    <ContextMonitor onUnavailable={onUnavailable} />
  </Canvas></CanvasBoundary>;
}
