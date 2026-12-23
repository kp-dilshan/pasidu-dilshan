'use client';

import { useEffect, useLayoutEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { BoxGeometry, MeshStandardMaterial, Object3D, type Group, type InstancedMesh, type Mesh } from 'three';
import { boardSeparation, heroScroll } from '@/lib/scroll-motion';

type XYZ = [number, number, number];
type BoxInstance = { position: XYZ; size: XYZ; angle?: number };

const signalRoute: [number, number][] = [[-1.5, -.65], [-.78, -.65], [-.48, -.35], [.45, -.35], [.85, .05], [1.45, .05]];
const traces: [number, number][][] = [
  signalRoute,
  [[-1.6, .46], [-1.0, .46], [-.7, .76], [.48, .76], [.86, 1.03], [1.6, 1.03]],
  [[-1.57, .12], [-.95, .12], [-.72, -.11], [.53, -.11], [.86, .22], [1.56, .22]],
  [[-1.64, -.95], [-.55, -.95], [-.31, -.71], [.49, -.71], [.92, -.99], [1.64, -.99]],
  [[-1.49, .86], [-1.22, .86], [-.94, 1.12], [-.35, 1.12]],
  [[.13, -.84], [.57, -.84], [.75, -1.10], [1.34, -1.10]],
];

const headerPins: XYZ[] = Array.from({ length: 24 }, (_, index) => [
  -1.59 + (index % 12) * .28, index < 12 ? -1.02 : 1.02, .24,
]);
const contactPads = headerPins.map(([x, y]) => [x, y, .07] as XYZ);
const passiveComponents: XYZ[] = [[-1.42,.52,.12],[-1.17,.52,.12],[-1.4,.27,.12],[-.96,-.47,.12],[.58,.52,.12],[.82,.52,.12],[1.05,-.56,.12],[1.28,-.56,.12]];

const boxInstances = (points: XYZ[], size: XYZ): BoxInstance[] => points.map((position) => ({ position, size }));
const pinInstances = boxInstances(headerPins, [.055, .055, .30]);
const padInstances = boxInstances(contactPads, [.12, .19, .019]);
const passiveInstances = boxInstances(passiveComponents, [.13, .075, .07]);

function traceInstances(paths: [number, number][][]): BoxInstance[] {
  return paths.flatMap((line) => line.slice(1).map(([x, y], index) => {
    const [sx, sy] = line[index];
    return {
      position: [(x + sx) / 2, (y + sy) / 2, .079],
      angle: Math.atan2(y - sy, x - sx),
      size: [Math.hypot(x - sx, y - sy) + .022, .019, .012],
    };
  }));
}

const copperTraces = traceInstances(traces.slice(1));
const signalTraces = traceInstances([signalRoute]);

function Instances({ boxes, geometry, material }: {
  boxes: BoxInstance[];
  geometry: BoxGeometry;
  material: MeshStandardMaterial;
}) {
  const mesh = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const instance = mesh.current;
    if (!instance) return;
    const transform = new Object3D();
    boxes.forEach(({ position, size, angle = 0 }, index) => {
      transform.position.set(...position);
      transform.scale.set(...size);
      transform.rotation.z = angle;
      transform.updateMatrix();
      instance.setMatrixAt(index, transform.matrix);
    });
    instance.instanceMatrix.needsUpdate = true;
    instance.computeBoundingSphere();
  }, [boxes]);
  return <instancedMesh ref={mesh} args={[geometry, material, boxes.length]} />;
}

interface BoardProps {
  light: boolean;
  running: boolean;
  exploded: boolean;
  pointer: { current: { x: number; y: number } };
}

export function CircuitBoard({ light, running, exploded, pointer }: BoardProps) {
  const board = useRef<Group>(null);
  const chip = useRef<Group>(null);
  const usb = useRef<Group>(null);
  const connectors = useRef<Group>(null);
  const upperLayer = useRef<Group>(null);
  const pulse = useRef<Mesh>(null);
  const elapsed = useRef(0);
  const assets = useMemo(() => ({
    box: new BoxGeometry(),
    substrate: new MeshStandardMaterial({ color: light ? '#512f30' : '#211316', roughness: .72 }),
    mask: new MeshStandardMaterial({ color: light ? '#6b3538' : '#35191e', roughness: .6 }),
    copper: new MeshStandardMaterial({ color: '#bf895b', metalness: .58, roughness: .32 }),
    gold: new MeshStandardMaterial({ color: '#dbab57', metalness: .64, roughness: .27 }),
    chip: new MeshStandardMaterial({ color: '#171619', roughness: .63 }),
    nickel: new MeshStandardMaterial({ color: light ? '#d2c1af' : '#a9a5a2', metalness: .55, roughness: .34 }),
    silk: new MeshStandardMaterial({ color: '#eee3d0', roughness: .8 }),
    signal: new MeshStandardMaterial({ color: '#ed6861', emissive: '#b91216', emissiveIntensity: .82, roughness: .5 }),
  }), [light]);
  const { box, substrate, mask, copper, gold, nickel, silk, signal } = assets;

  useEffect(() => () => Object.values(assets).forEach((asset) => asset.dispose()), [assets]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, .05);
    if (running) elapsed.current += dt;
    const time = elapsed.current;
    const t = running ? 1 - Math.exp(-dt * 5) : 1;
    const exit = heroScroll.current;
    const separation = boardSeparation(exit, exploded);
    if (board.current) {
      const { x, y } = pointer.current;
      const pointerWeight = 1 - exit * .58;
      board.current.rotation.x += ((.2 + exit * .31 + Math.sin(time * .68) * .09 + y * .10 * pointerWeight) - board.current.rotation.x) * t;
      board.current.rotation.y += ((.11 + exit * .15 + Math.cos(time * .47) * .12 + x * .16 * pointerWeight) - board.current.rotation.y) * t;
      board.current.rotation.z += ((-.35 + exit * .18 + x * .06 * pointerWeight) - board.current.rotation.z) * t;
      board.current.position.z += ((Math.sin(time * .7) * .13 - y * .11 - exit * .78) - board.current.position.z) * t;
      board.current.position.x += (exit * .27 - board.current.position.x) * t;
    }

    for (const [part, lift] of [[chip, .86], [usb, .49], [connectors, .32], [upperLayer, .13]] as const) {
      if (part.current) part.current.position.z += (separation * lift - part.current.position.z) * t;
    }
    if (pulse.current) {
      const material = pulse.current.material;
      if (material instanceof MeshStandardMaterial) material.emissiveIntensity = .82 + separation * .92;
      const progress = (time * 1.6) % (signalRoute.length - 1);
      const index = Math.floor(progress);
      const a = signalRoute[index];
      const b = signalRoute[index + 1];
      const f = progress - index;
      pulse.current.position.set(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, .095);
    }
  });

  return (
    <group ref={board} rotation={[.2, .1, -.35]} dispose={null}>
      <mesh geometry={box} material={substrate} scale={[3.78, 2.42, .13]} />
      <group ref={upperLayer}>
        <mesh geometry={box} material={mask} position={[0, 0, .063]} scale={[3.75, 2.39, .02]} />
        <Instances boxes={copperTraces} geometry={box} material={copper} />
        <Instances boxes={signalTraces} geometry={box} material={signal} />
        <mesh ref={pulse} geometry={box} material={signal} scale={[.095, .073, .03]} />
        <Instances boxes={padInstances} geometry={box} material={gold} />
      </group>
      <group ref={connectors}>
        <mesh geometry={box} material={assets.chip} position={[-.045,1.02,.14]} scale={[3.27,.13,.15]} />
        <mesh geometry={box} material={assets.chip} position={[-.045,-1.02,.14]} scale={[3.27,.13,.15]} />
        <Instances boxes={pinInstances} geometry={box} material={gold} />
      </group>
      <group ref={chip}>
        <mesh geometry={box} material={assets.chip} position={[-.42,0,.16]} scale={[1.3,1.04,.16]} />
        <mesh geometry={box} material={nickel} position={[-.44,.02,.253]} scale={[1.13,.82,.034]} />
        <mesh geometry={box} material={silk} position={[-.82,.27,.275]} scale={[.14,.04,.008]} />
        <mesh geometry={box} material={silk} position={[-.68,.18,.275]} scale={[.42,.025,.008]} />
      </group>
      <group ref={usb}>
        <mesh geometry={box} material={nickel} position={[1.57,0,.21]} scale={[.68,.5,.28]} />
        <mesh geometry={box} material={assets.chip} position={[1.917,0,.21]} scale={[.012,.36,.15]} />
        <mesh geometry={box} material={gold} position={[1.926,0,.209]} scale={[.013,.26,.039]} />
      </group>
      <Instances boxes={passiveInstances} geometry={box} material={nickel} />
      <mesh geometry={box} material={assets.chip} position={[.68,-.28,.126]} scale={[.4,.27,.085]} />
      <mesh geometry={box} material={signal} position={[-1.4,-.56,.113]} scale={[.12,.10,.061]} />
    </group>
  );
}
