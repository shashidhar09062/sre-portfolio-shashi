'use client';

import { useMemo, useRef, useState, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMaterials, boxGeo, cylGeo, sphereGeo } from '../materials';
import {
  CloudPlatform,
  ContainerYard,
  Gateway,
  LabelSprite,
  MonitorTower,
  Pad,
  Pipeline,
  Rack,
  SelectionRing,
  SignalPath,
  type Clock,
  type Vec3,
} from '../Parts';
import { useSceneState } from '../IsoCanvas';

const Y0 = 0.32;

/* ---------- custom district structures ---------- */

function LinuxStation({ clock, reduced }: { clock: Clock; reduced: boolean }) {
  const m = getMaterials();
  return (
    <group>
      <Pad size={[7.8, 5.2]} accent />
      <Rack position={[-1.9, 0, -0.4]} clock={clock} reduced={reduced} delay={0.8} seed={1} scale={0.8} />
      <Rack position={[0.1, 0, 0.5]} clock={clock} reduced={reduced} delay={1.0} seed={2} scale={0.68} />
      {/* operations console */}
      <mesh geometry={boxGeo(1.9, 0.55, 1.0)} material={m.hull} position={[2.1, Y0 + 0.28, 0.4]} />
      <mesh geometry={boxGeo(1.6, 0.85, 0.08)} material={m.darkGlass} position={[2.1, Y0 + 1.0, 0.1]} />
      <mesh geometry={boxGeo(1.2, 0.1, 0.05)} material={m.orange} position={[2.1, Y0 + 1.1, 0.16]} />
      <mesh geometry={boxGeo(1.2, 0.07, 0.05)} material={m.ivoryLit} position={[2.1, Y0 + 0.9, 0.16]} />
    </group>
  );
}

function IacModules({ clock, reduced }: { clock: Clock; reduced: boolean }) {
  const m = getMaterials();
  const blockMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#3D454A', toneMapped: false }),
    [],
  );
  useFrame(() => {
    const t = clock.current;
    const on = t > 1.2;
    blockMat.color.set(on ? (reduced ? '#E97845' : `hsl(19, 80%, ${46 + Math.sin(t * 2.2) * 8}%)`) : '#3D454A');
  });
  return (
    <group>
      <Pad size={[7.8, 5.2]} accent />
      {/* stacked provisioning modules */}
      {[
        [-2.2, 0, -1.1, 1.9, 0.6],
        [-0.4, 0.6, -0.6, 1.9, 0.6],
        [1.5, 1.2, -0.1, 1.9, 0.6],
        [-1.3, 0, 1.0, 1.9, 0.6],
        [0.6, 0.6, 1.4, 1.7, 0.55],
      ].map(([x, y, z, w, h], i) => (
        <group key={i} position={[x, Y0 + y, z]}>
          <mesh geometry={boxGeo(w, h, 1.4)} material={i % 2 === 0 ? m.elevated : m.hull} position={[0, h / 2, 0]} />
          <mesh geometry={boxGeo(w * 0.82, 0.07, 0.1)} material={m.steelLight} position={[0, h + 0.02, 0.6]} />
        </group>
      ))}
      {/* provisioning frame */}
      <mesh geometry={boxGeo(0.18, 2.6, 0.18)} material={m.steel} position={[-2.9, Y0 + 1.3, 1.6]} />
      <mesh geometry={boxGeo(0.18, 2.6, 0.18)} material={m.steel} position={[2.9, Y0 + 1.3, 1.6]} />
      <mesh geometry={boxGeo(6.0, 0.2, 0.22)} material={m.steel} position={[0, Y0 + 2.6, 1.6]} />
      <mesh geometry={boxGeo(1.1, 0.75, 1.1)} material={m.hull} position={[0.6, Y0 + 2.0, 1.6]} />
      <mesh geometry={boxGeo(0.8, 0.14, 0.8)} material={blockMat} position={[0.6, Y0 + 2.42, 1.6]} />
    </group>
  );
}

function TestStations({ clock, reduced }: { clock: Clock; reduced: boolean }) {
  const m = getMaterials();
  const beacons = useMemo(
    () =>
      [0, 1, 2].map(
        () => new THREE.MeshBasicMaterial({ color: '#394146', toneMapped: false }),
      ),
    [],
  );
  useFrame(() => {
    const t = clock.current;
    beacons.forEach((mat, i) => {
      const on = t > 0.9 + i * 0.3;
      if (!on) {
        mat.color.set('#394146');
        return;
      }
      const pulse = reduced ? 1 : 0.5 + 0.5 * Math.sin(t * 2.0 + i * 1.4);
      mat.color.setRGB(pulse, pulse * 0.44, pulse * 0.22);
    });
  });
  return (
    <group>
      <Pad size={[7.8, 5.2]} accent />
      {[-2.3, 0, 2.3].map((x, i) => (
        <group key={i} position={[x, Y0, 0]}>
          <mesh geometry={boxGeo(1.8, 0.5, 1.1)} material={m.hull} position={[0, 0.25, 0.3]} />
          <mesh geometry={boxGeo(1.45, 0.85, 0.08)} material={m.darkGlass} position={[0, 1.0, 0.1]} />
          <mesh geometry={boxGeo(1.15, 0.08, 0.05)} material={i === 1 ? m.ivoryLit : m.steelLight} position={[0, 1.12, 0.16]} />
          <mesh geometry={boxGeo(0.9, 0.06, 0.05)} material={m.steelLight} position={[0, 0.94, 0.16]} />
          <mesh geometry={cylGeo(0.045, 0.045, 0.5, 6)} material={m.steel} position={[0.75, 1.55, 0.1]} />
          <mesh geometry={sphereGeo(0.12, 10)} material={beacons[i]} position={[0.75, 1.86, 0.1]} />
        </group>
      ))}
      <mesh geometry={boxGeo(6.4, 0.08, 0.16)} material={m.copper} position={[0, Y0 + 0.04, 1.5]} />
    </group>
  );
}

function AiStation({ clock, reduced }: { clock: Clock; reduced: boolean }) {
  const m = getMaterials();
  const coreMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#E97845', toneMapped: false }),
    [],
  );
  const coreRef = useRef<THREE.Mesh>(null);
  useFrame(() => {
    const t = clock.current;
    const on = t > 1.0;
    if (coreRef.current) {
      coreRef.current.rotation.y = reduced ? 0.4 : t * 0.7;
      coreRef.current.rotation.x = reduced ? 0.2 : Math.sin(t * 0.5) * 0.2;
    }
    const pulse = reduced ? 1 : 0.55 + 0.45 * Math.abs(Math.sin(t * 1.7));
    coreMat.color.set(on ? `rgb(${Math.round(255 * pulse)}, ${Math.round(113 * pulse)}, ${Math.round(56 * pulse)})` : '#3D454A');
  });
  return (
    <group>
      <Pad size={[7.8, 5.2]} accent />
      <Rack position={[-2.2, 0, -0.2]} clock={clock} reduced={reduced} delay={0.8} seed={4} scale={0.74} />
      <Rack position={[-0.4, 0, 0.6]} clock={clock} reduced={reduced} delay={1.0} seed={5} scale={0.62} />
      {/* inference core */}
      <mesh geometry={boxGeo(1.8, 0.5, 1.8)} material={m.hull} position={[2.2, Y0 + 0.25, 0.2]} />
      <mesh geometry={cylGeo(0.55, 0.7, 0.3, 16)} material={m.steel} position={[2.2, Y0 + 0.65, 0.2]} />
      <mesh ref={coreRef} geometry={sphereGeo(0.42, 14)} material={coreMat} position={[2.2, Y0 + 1.25, 0.2]} />
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          geometry={boxGeo(0.1, 0.7, 0.1)}
          material={m.steelLight}
          position={[2.2 + Math.cos((i * Math.PI) / 2) * 0.85, Y0 + 0.85, 0.2 + Math.sin((i * Math.PI) / 2) * 0.85]}
        />
      ))}
    </group>
  );
}

/* ---------- district wrapper ---------- */

type DistrictProps = {
  position: Vec3;
  index: number;
  label: string;
  labelY: number;
  active: boolean;
  hovered: boolean;
  onSelect: (i: number) => void;
  onHover: (i: number | null) => void;
  clock: Clock;
  compact: boolean;
  children: ReactNode;
};

function District({
  position,
  index,
  label,
  labelY,
  active,
  hovered,
  onSelect,
  onHover,
  clock,
  compact,
  children,
}: DistrictProps) {
  const lift = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!lift.current) return;
    const target = active ? 1.045 : hovered ? 1.02 : 1;
    lift.current.scale.x += (target - lift.current.scale.x) * 0.12;
    lift.current.scale.y += (target - lift.current.scale.y) * 0.12;
    lift.current.scale.z += (target - lift.current.scale.z) * 0.12;
  });
  return (
    <group position={position}>
      <group
        ref={lift}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(index);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
          onHover(index);
        }}
        onPointerOut={() => {
          document.body.style.cursor = '';
          onHover(null);
        }}
      >
        {children}
      </group>
      {(active || hovered) && <SelectionRing radius={4.6} clock={clock} />}
      <LabelSprite
        text={label}
        position={[0, labelY, 0]}
        accent={active}
        scale={compact ? 0.72 : 0.85}
        clock={clock}
        delay={0.35 + index * 0.1}
      />
    </group>
  );
}

const COLS = [-9.8, 0, 9.8];
const ROWS = [-7.6, 0, 7.6];

export default function SkillsCampus({
  activeIndex,
  onSelect,
  onHover,
}: {
  activeIndex: number | null;
  onSelect: (i: number) => void;
  onHover: (i: number | null) => void;
}) {
  const { reduced, compact } = useSceneState();
  const clock = useRef<Clock>({ current: reduced ? 20 : 0 });
  const [hovered, setHovered] = useState<number | null>(null);

  useFrame((_, delta) => {
    if (reduced) clock.current.current = 20;
    else clock.current.current = Math.min(clock.current.current + delta, 400);
  });

  const cells: { x: number; z: number; labelY: number; node: ReactNode }[] = [
    {
      x: COLS[0],
      z: ROWS[0],
      labelY: 3.2,
      node: <CloudPlatform clock={clock.current} reduced={reduced} delay={0.8} position={[0, 0, 0]} />,
    },
    {
      x: COLS[1],
      z: ROWS[0],
      labelY: 3.4,
      node: <LinuxStation clock={clock.current} reduced={reduced} />,
    },
    {
      x: COLS[2],
      z: ROWS[0],
      labelY: 3.3,
      node: (
        <group scale={0.92}>
          <ContainerYard clock={clock.current} reduced={reduced} delay={0.9} />
        </group>
      ),
    },
    {
      x: COLS[0],
      z: ROWS[1],
      labelY: 3.6,
      node: <IacModules clock={clock.current} reduced={reduced} />,
    },
    {
      x: COLS[1],
      z: ROWS[1],
      labelY: 2.8,
      node: (
        <group scale={0.76}>
          <Pipeline clock={clock.current} reduced={reduced} delay={1.0} />
        </group>
      ),
    },
    {
      x: COLS[2],
      z: ROWS[1],
      labelY: 4.8,
      node: (
        <group position={[-1.4, 0, 0]}>
          <MonitorTower clock={clock.current} reduced={reduced} delay={1.1} position={[0, 0, 0]} />
          {/* signal receiver posts */}
          {[-1, 1].map((s) => (
            <group key={s} position={[2.6 * s, 0, 0.4 * s]}>
              <mesh geometry={cylGeo(0.06, 0.08, 1.6, 8)} material={getMaterials().steel} position={[0, Y0 + 0.8, 0]} />
              <mesh geometry={sphereGeo(0.13, 10)} material={getMaterials().orange} position={[0, Y0 + 1.7, 0]} />
            </group>
          ))}
        </group>
      ),
    },
    {
      x: COLS[0],
      z: ROWS[2],
      labelY: 3.9,
      node: (
        <group scale={1.05} position={[-1.1, 0, 0]}>
          <Gateway clock={clock.current} reduced={reduced} delay={1.2} />
          <group position={[3.0, 0, 0]}>
            <mesh geometry={boxGeo(1.2, 0.5, 1.2)} material={getMaterials().hull} position={[0, Y0 + 0.25, 0]} />
            <mesh geometry={cylGeo(0.07, 0.07, 1.5, 8)} material={getMaterials().steel} position={[0, Y0 + 1.2, 0]} />
            <mesh geometry={sphereGeo(0.14, 10)} material={getMaterials().orange} position={[0, Y0 + 2.0, 0]} />
          </group>
        </group>
      ),
    },
    {
      x: COLS[1],
      z: ROWS[2],
      labelY: 3.5,
      node: <TestStations clock={clock.current} reduced={reduced} />,
    },
    {
      x: COLS[2],
      z: ROWS[2],
      labelY: 3.9,
      node: <AiStation clock={clock.current} reduced={reduced} />,
    },
  ];

  return (
    <group>
      {cells.map((cell, i) => (
        <District
          key={i}
          position={[cell.x, 0, cell.z]}
          index={i}
          label={String(i + 1).padStart(2, '0')}
          labelY={cell.labelY}
          active={activeIndex === i}
          hovered={hovered === i}
          onSelect={onSelect}
          onHover={(idx) => {
            setHovered(idx);
            onHover(idx);
          }}
          clock={clock.current}
          compact={compact}
        >
          {cell.node}
        </District>
      ))}

      {/* district backbone: signal lines between neighbouring pads */}
      {!compact && (
        <>
          <SignalPath points={[[-9.8, 0.9, -7.6], [-4.9, 1.4, -7.2], [0, 0.9, -7.6]]} clock={clock.current} reduced={reduced} delay={1.8} packets={1} speed={0.4} baseOpacity={0.2} />
          <SignalPath points={[[0, 0.9, -7.6], [4.9, 1.4, -7.2], [9.8, 0.9, -7.6]]} clock={clock.current} reduced={reduced} delay={2.0} packets={1} speed={0.4} baseOpacity={0.2} />
          <SignalPath points={[[-9.8, 0.9, 0], [-4.9, 1.4, 0.4], [0, 0.9, 0]]} clock={clock.current} reduced={reduced} delay={2.2} packets={1} speed={0.4} baseOpacity={0.2} />
          <SignalPath points={[[0, 0.9, 0], [4.9, 1.4, -0.4], [9.8, 0.9, 0]]} clock={clock.current} reduced={reduced} delay={2.4} packets={1} speed={0.4} baseOpacity={0.2} />
          <SignalPath points={[[-9.8, 0.9, 7.6], [-4.9, 1.4, 7.2], [0, 0.9, 7.6]]} clock={clock.current} reduced={reduced} delay={2.6} packets={1} speed={0.4} baseOpacity={0.2} />
          <SignalPath points={[[0, 0.9, 7.6], [4.9, 1.4, 7.2], [9.8, 0.9, 7.6]]} clock={clock.current} reduced={reduced} delay={2.8} packets={1} speed={0.4} baseOpacity={0.2} />
          <SignalPath points={[[0, 1.2, -7.6], [0.2, 1.6, -3.8], [0, 1.2, 0]]} clock={clock.current} reduced={reduced} delay={3.0} packets={1} speed={0.35} baseOpacity={0.2} />
          <SignalPath points={[[0, 1.2, 0], [-0.2, 1.6, 3.8], [0, 1.2, 7.6]]} clock={clock.current} reduced={reduced} delay={3.2} packets={1} speed={0.35} baseOpacity={0.2} />
        </>
      )}
    </group>
  );
}
