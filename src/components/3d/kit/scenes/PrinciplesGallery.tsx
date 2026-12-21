'use client';

import { useMemo, useRef, useState, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMaterials, boxGeo, coneGeo, cylGeo } from '../materials';
import {
  LabelSprite,
  MonitorTower,
  Pad,
  SelectionRing,
  SecurityGate,
  SignalPath,
  type Clock,
} from '../Parts';
import { useSceneState } from '../IsoCanvas';

const Y0 = 0.32;

function Arch({ clock, reduced }: { clock: Clock; reduced: boolean }) {
  const m = getMaterials();
  const lineMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#E97845', toneMapped: false }), []);
  useFrame(() => {
    const t = clock.current;
    const on = t > 0.6;
    const pulse = reduced ? 1 : 0.55 + 0.45 * Math.abs(Math.sin(t * 1.3));
    lineMat.color.set(on ? `rgb(${Math.round(255 * pulse)}, ${Math.round(113 * pulse)}, ${Math.round(56 * pulse)})` : '#3D454A');
  });
  return (
    <group>
      <Pad size={[4.2, 3.2]} accent />
      <mesh geometry={boxGeo(0.75, 2.3, 0.95)} material={m.hull} position={[-1.35, Y0 + 1.15, 0]} />
      <mesh geometry={boxGeo(0.75, 2.3, 0.95)} material={m.hull} position={[1.35, Y0 + 1.15, 0]} />
      <mesh geometry={boxGeo(3.6, 0.55, 1.05)} material={m.steel} position={[0, Y0 + 2.55, 0]} />
      <mesh geometry={boxGeo(2.0, 0.12, 0.16)} material={lineMat} position={[0, Y0 + 2.2, 0.42]} />
      <mesh geometry={boxGeo(3.9, 0.14, 1.2)} material={m.elevated} position={[0, Y0 + 2.88, 0]} />
    </group>
  );
}

function Springs({ clock, reduced }: { clock: Clock; reduced: boolean }) {
  const m = getMaterials();
  const mass = useRef<THREE.Group>(null);
  useFrame(() => {
    if (mass.current && !reduced) {
      mass.current.position.y = Y0 + 1.85 + Math.sin(clock.current * 2.1) * 0.05;
    }
  });
  return (
    <group>
      <Pad size={[4.2, 3.2]} accent />
      <mesh geometry={boxGeo(2.7, 0.22, 2.1)} material={m.hullDark} position={[0, Y0 + 0.11, 0]} />
      {[0, 1, 2].map((i) => (
        <mesh key={i} geometry={cylGeo(0.72, 0.72, 0.16, 16)} material={m.steelLight} position={[0, Y0 + 0.42 + i * 0.3, 0]} />
      ))}
      <mesh geometry={boxGeo(2.5, 0.22, 1.95)} material={m.steel} position={[0, Y0 + 1.32, 0]} />
      <group ref={mass} position={[0, Y0 + 1.85, 0]}>
        <mesh geometry={boxGeo(1.45, 0.75, 1.25)} material={m.elevated} />
        <mesh geometry={boxGeo(1.5, 0.14, 1.3)} material={m.copper} position={[0, 0.1, 0]} />
      </group>
    </group>
  );
}

function Gear({ clock, reduced }: { clock: Clock; reduced: boolean }) {
  const m = getMaterials();
  const gear = useRef<THREE.Group>(null);
  const small = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (reduced) return;
    if (gear.current) gear.current.rotation.z += delta * 0.8;
    if (small.current) small.current.rotation.z -= delta * 1.2;
  });
  return (
    <group>
      <Pad size={[4.2, 3.2]} accent />
      <mesh geometry={boxGeo(3.0, 0.55, 1.8)} material={m.hull} position={[0, Y0 + 0.28, 0]} />
      {/* conveyor belt */}
      <mesh geometry={boxGeo(3.2, 0.12, 0.35)} material={m.steel} position={[0, Y0 + 0.65, 0.95]} />
      <mesh geometry={boxGeo(0.7, 0.5, 0.6)} material={m.ivoryLit} position={[-0.8, Y0 + 0.96, 0.95]} />
      <mesh geometry={boxGeo(0.7, 0.5, 0.6)} material={m.elevated} position={[0.8, Y0 + 0.96, 0.95]} />
      {/* large gear */}
      <group ref={gear} position={[-0.5, Y0 + 1.6, 0.15]}>
        <mesh geometry={cylGeo(0.82, 0.82, 0.2, 22)} material={m.steel} rotation={[Math.PI / 2, 0, 0]} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const a = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              geometry={boxGeo(0.34, 0.3, 0.22)}
              material={m.steelLight}
              position={[Math.cos(a) * 0.92, Math.sin(a) * 0.92, 0]}
              rotation={[0, 0, a]}
            />
          );
        })}
        <mesh geometry={cylGeo(0.3, 0.3, 0.24, 14)} material={m.orange} rotation={[Math.PI / 2, 0, 0]} />
      </group>
      {/* small gear */}
      <group ref={small} position={[1.1, Y0 + 1.3, 0.15]}>
        <mesh geometry={cylGeo(0.48, 0.48, 0.18, 18)} material={m.copper} rotation={[Math.PI / 2, 0, 0]} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh
              key={i}
              geometry={boxGeo(0.22, 0.2, 0.2)}
              material={m.copper}
              position={[Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0]}
              rotation={[0, 0, a]}
            />
          );
        })}
        <mesh geometry={cylGeo(0.15, 0.15, 0.22, 12)} material={m.ivory} rotation={[Math.PI / 2, 0, 0]} />
      </group>
    </group>
  );
}

function SimpleBlock({ clock, reduced }: { clock: Clock; reduced: boolean }) {
  const m = getMaterials();
  const topMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#E97845', toneMapped: false }), []);
  useFrame(() => {
    const t = clock.current;
    const on = t > 0.5;
    const pulse = reduced ? 1 : 0.7 + 0.3 * Math.sin(t * 1.1);
    topMat.color.set(on ? `rgb(${Math.round(255 * pulse)}, ${Math.round(113 * pulse)}, ${Math.round(56 * pulse)})` : '#3D454A');
  });
  return (
    <group>
      <Pad size={[4.2, 3.2]} accent />
      <mesh geometry={boxGeo(2.7, 0.4, 2.0)} material={m.hullDark} position={[0, Y0 + 0.2, 0]} />
      <mesh geometry={boxGeo(1.65, 1.65, 1.65)} material={m.elevated} position={[0, Y0 + 1.18, 0]} />
      <mesh geometry={boxGeo(1.7, 0.1, 1.7)} material={m.ivory} position={[0, Y0 + 2.05, 0]} />
      <mesh geometry={boxGeo(1.2, 0.07, 0.1)} material={topMat} position={[0, Y0 + 0.42, 1.02]} />
    </group>
  );
}

function Stairs({ clock, reduced }: { clock: Clock; reduced: boolean }) {
  const m = getMaterials();
  const beaconMat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#E97845', toneMapped: false }), []);
  useFrame(() => {
    const t = clock.current;
    const on = t > 0.7;
    const pulse = reduced ? 1 : 0.55 + 0.45 * Math.abs(Math.sin(t * 1.8));
    beaconMat.color.set(on ? `rgb(${Math.round(255 * pulse)}, ${Math.round(113 * pulse)}, ${Math.round(56 * pulse)})` : '#3D454A');
  });
  return (
    <group>
      <Pad size={[4.2, 3.2]} accent />
      {[0, 1, 2, 3, 4].map((i) => {
        const h = 0.5 + i * 0.42;
        return (
          <mesh
            key={i}
            geometry={boxGeo(0.72, h, 1.6)}
            material={i === 4 ? m.steel : i % 2 === 0 ? m.elevated : m.hull}
            position={[-1.5 + i * 0.74, Y0 + h / 2, 0]}
          />
        );
      })}
      <mesh geometry={coneGeo(0.28, 0.6, 4)} material={beaconMat} position={[1.5, Y0 + 2.55, 0]} rotation={[0, Math.PI / 4, 0]} />
      <mesh geometry={boxGeo(0.14, 0.3, 0.14)} material={m.steel} position={[1.5, Y0 + 2.1, 0]} />
    </group>
  );
}

const POSITIONS: [number, number][] = [
  [-15, -1.2],
  [-10, 1.2],
  [-5, -1.2],
  [0, 1.2],
  [5, -1.2],
  [10, 1.2],
  [15, -1.2],
];

export default function PrinciplesGallery({
  activeIndex,
  onSelect,
}: {
  activeIndex: number | null;
  onSelect: (index: number) => void;
}) {
  const { reduced, compact } = useSceneState();
  const clock = useRef<Clock>({ current: reduced ? 20 : 0 });
  const [hovered, setHovered] = useState<number | null>(null);

  useFrame((_, delta) => {
    if (reduced) clock.current.current = 20;
    else clock.current.current = Math.min(clock.current.current + delta, 400);
  });

  const nodes: { labelY: number; node: ReactNode }[] = [
    { labelY: 4.3, node: <Arch clock={clock.current} reduced={reduced} /> },
    { labelY: 3.6, node: <Springs clock={clock.current} reduced={reduced} /> },
    {
      labelY: 4.8,
      node: (
        <group scale={0.82}>
          <MonitorTower clock={clock.current} reduced={reduced} delay={0.7} seed={3} />
        </group>
      ),
    },
    { labelY: 3.8, node: <Gear clock={clock.current} reduced={reduced} /> },
    {
      labelY: 4.2,
      node: (
        <group scale={0.85}>
          <SecurityGate clock={clock.current} reduced={reduced} />
        </group>
      ),
    },
    { labelY: 3.6, node: <SimpleBlock clock={clock.current} reduced={reduced} /> },
    { labelY: 4.2, node: <Stairs clock={clock.current} reduced={reduced} /> },
  ];

  return (
    <group>
      {nodes.map((item, i) => {
        const active = activeIndex === i;
        const hot = hovered === i;
        const [x, z] = POSITIONS[i];
        return (
          <group key={i} position={[x, 0, z]}>
            <group
              scale={active ? 1.07 : hot ? 1.03 : 1}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(i);
              }}
              onPointerOver={(e) => {
                e.stopPropagation();
                document.body.style.cursor = 'pointer';
                setHovered(i);
              }}
              onPointerOut={() => {
                document.body.style.cursor = '';
                setHovered(null);
              }}
            >
              {item.node}
            </group>
            {(active || hot) && <SelectionRing radius={2.9} clock={clock.current} reduced={reduced} />}
            <LabelSprite
              text={String(i + 1).padStart(2, '0')}
              position={[0, item.labelY, 0]}
              accent={active}
              scale={compact ? 0.62 : 0.72}
              clock={clock.current}
              delay={0.3 + i * 0.12}
            />
          </group>
        );
      })}

      {/* connecting baseline between principles */}
      <SignalPath
        points={[
          [-15, 0.7, 1.8],
          [-7.5, 1.0, 2.6],
          [0, 0.7, 2.0],
          [7.5, 1.0, 2.6],
          [15, 0.7, 1.8],
        ]}
        clock={clock.current}
        reduced={reduced}
        delay={1.4}
        packets={2}
        speed={0.12}
        radius={0.08}
        baseOpacity={0.22}
      />
    </group>
  );
}
