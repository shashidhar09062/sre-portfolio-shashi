'use client';

import { useMemo, useRef, useState, type ReactNode } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMaterials, boxGeo, sphereGeo } from '../materials';
import {
  Gateway,
  K8sCluster,
  LabelSprite,
  MonitorTower,
  Pad,
  Pipeline,
  Rack,
  SelectionRing,
  SignalPath,
  type Clock,
} from '../Parts';
import { useSceneState } from '../IsoCanvas';

const Y0 = 0.32;
const STATION_X = [-13.6, -8.2, -2.8, 2.6, 8.0, 13.4];

function OperationsStation({ clock, reduced }: { clock: Clock; reduced: boolean }) {
  const m = getMaterials();
  return (
    <group>
      <Pad size={[4.6, 3.6]} accent />
      <Rack position={[-0.95, 0, -0.2]} clock={clock} reduced={reduced} delay={0.5} seed={1} scale={0.52} />
      <Rack position={[0.85, 0, 0.3]} clock={clock} reduced={reduced} delay={0.65} seed={2} scale={0.52} />
      <mesh geometry={boxGeo(1.2, 0.14, 0.5)} material={m.steel} position={[0, Y0 + 0.07, 1.45]} />
    </group>
  );
}

function LinuxStation({ clock, reduced }: { clock: Clock; reduced: boolean }) {
  const m = getMaterials();
  return (
    <group>
      <Pad size={[4.6, 3.6]} accent />
      <Rack position={[-0.9, 0, -0.1]} clock={clock} reduced={reduced} delay={0.55} seed={3} scale={0.56} />
      <mesh geometry={boxGeo(1.7, 0.45, 1.0)} material={m.hull} position={[1.0, Y0 + 0.23, 0.5]} />
      <mesh geometry={boxGeo(1.4, 0.7, 0.07)} material={m.darkGlass} position={[1.0, Y0 + 0.85, 0.25]} />
      <mesh geometry={boxGeo(1.0, 0.08, 0.05)} material={m.orange} position={[1.0, Y0 + 0.95, 0.3]} />
    </group>
  );
}

function RecoveryStation({ clock, reduced }: { clock: Clock; reduced: boolean }) {
  const m = getMaterials();
  const ringMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#E97845', transparent: true, opacity: 0.7, toneMapped: false }),
    [],
  );
  const ring = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ring.current && !reduced) ring.current.rotation.z += delta * 0.9;
    {
      const t = clock.current;
      ringMat.opacity = t > 0.8 ? (reduced ? 0.75 : 0.45 + 0.35 * Math.sin(t * 2)) : 0.1;
    }
  });
  return (
    <group>
      <Pad size={[4.6, 3.6]} accent />
      <group scale={0.78} position={[0, 0, 0]}>
        <Gateway clock={clock} reduced={reduced} delay={0.7} />
      </group>
      <mesh ref={ring} geometry={new THREE.TorusGeometry(0.75, 0.07, 8, 28)} material={ringMat} position={[0, Y0 + 1.3, 0]} />
      <mesh geometry={sphereGeo(0.16, 10)} material={m.orange} position={[0, Y0 + 1.3, 0]} />
    </group>
  );
}

export default function ExperienceLine({
  activeStep,
  onSelect,
}: {
  activeStep: number | null;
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
    { labelY: 2.7, node: <OperationsStation clock={clock.current} reduced={reduced} /> },
    { labelY: 2.7, node: <LinuxStation clock={clock.current} reduced={reduced} /> },
    {
      labelY: 2.8,
      node: (
        <group scale={0.5}>
          <K8sCluster clock={clock.current} reduced={reduced} delay={0.6} />
        </group>
      ),
    },
    {
      labelY: 2.5,
      node: (
        <group scale={0.48}>
          <Pipeline clock={clock.current} reduced={reduced} delay={0.7} />
        </group>
      ),
    },
    {
      labelY: 3.7,
      node: (
        <group scale={0.72}>
          <MonitorTower clock={clock.current} reduced={reduced} delay={0.8} seed={2} />
        </group>
      ),
    },
    { labelY: 3.2, node: <RecoveryStation clock={clock.current} reduced={reduced} /> },
  ];

  return (
    <group>
      {nodes.map((item, i) => {
        const active = activeStep === i;
        const hot = hovered === i;
        return (
          <group key={i} position={[STATION_X[i], 0, 0]}>
            <group
              scale={active ? 1.06 : hot ? 1.03 : 1}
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

      {/* timeline conduit between stations */}
      {STATION_X.slice(0, -1).map((x, i) => {
        const x2 = STATION_X[i + 1];
        const mid = (x + x2) / 2;
        return (
          <SignalPath
            key={i}
            points={[
              [x + 2.0, 1.0, 1.0],
              [mid, 1.55, 1.6],
              [x2 - 2.0, 1.0, 1.0],
            ]}
            clock={clock.current}
            reduced={reduced}
            delay={1.1 + i * 0.35}
            packets={1}
            speed={0.42}
            radius={0.08}
            baseOpacity={0.3}
          />
        );
      })}
    </group>
  );
}
