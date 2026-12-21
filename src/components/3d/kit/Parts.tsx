'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getMaterials, boxGeo, cylGeo, sphereGeo, coneGeo } from './materials';

export type Vec3 = [number, number, number];
export type Clock = { current: number };

const Y0 = 0.32; // top surface of a standard pad

/* ------------------------------------------------------------------ */
/* Pad                                                                 */
/* ------------------------------------------------------------------ */

export function Pad({
  position = [0, 0, 0],
  size = [4, 4],
  accent = false,
}: {
  position?: Vec3;
  size?: [number, number];
  accent?: boolean;
}) {
  const m = getMaterials();
  return (
    <group position={position}>
      <mesh geometry={boxGeo(size[0], 0.22, size[1])} material={m.hullDark} position={[0, 0.11, 0]} />
      <mesh geometry={boxGeo(size[0] - 0.26, 0.1, size[1] - 0.26)} material={m.panel} position={[0, 0.27, 0]} />
      {accent && (
        <mesh
          geometry={boxGeo(size[0] - 0.26, 0.03, 0.08)}
          material={m.copper}
          position={[0, 0.325, size[1] / 2 - 0.2]}
        />
      )}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Server rack                                                         */
/* ------------------------------------------------------------------ */

export function Rack({
  position = [0, 0, 0],
  clock,
  reduced = false,
  delay = 0,
  seed = 0,
  scale = 1,
}: {
  position?: Vec3;
  clock: Clock;
  reduced?: boolean;
  delay?: number;
  seed?: number;
  scale?: number;
}) {
  const m = getMaterials();
  const ledMats = useMemo(
    () =>
      [0, 1, 2].map(
        () => new THREE.MeshBasicMaterial({ color: '#394146', toneMapped: false }),
      ),
    [],
  );
  const bodyH = 3.2;

  useFrame(() => {
    const t = clock.current;
    ledMats.forEach((led, i) => {
      const on = t > delay + i * 0.28;
      if (!on) {
        led.color.set('#394146');
        return;
      }
      const pulse = reduced ? 1 : 0.55 + 0.45 * Math.abs(Math.sin(t * (1.1 + i * 0.4) + seed * 1.7 + i));
      led.color.setRGB(pulse * 0.91, pulse * 0.47, pulse * 0.27);
    });
  });

  return (
    <group position={position} scale={scale}>
      {/* cabinet */}
      <mesh geometry={boxGeo(1.7, bodyH, 1.4)} material={m.hull} position={[0, Y0 + bodyH / 2, 0]} />
      {/* dark front face */}
      <mesh geometry={boxGeo(1.42, bodyH - 0.42, 0.06)} material={m.darkGlass} position={[0, Y0 + bodyH / 2, 0.71]} />
      {/* server units */}
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh
          key={i}
          geometry={boxGeo(1.26, 0.3, 0.08)}
          material={i === 2 ? m.steel : m.steelLight}
          position={[0, Y0 + 0.48 + i * 0.55, 0.75]}
        />
      ))}
      {/* LED bands */}
      {[0, 1, 2].map((i) => (
        <mesh
          key={`led-${i}`}
          geometry={boxGeo(1.0, 0.06, 0.05)}
          material={ledMats[i]}
          position={[0, Y0 + 0.62 + i * 0.96, 0.815]}
        />
      ))}
      {/* side vents */}
      <mesh geometry={boxGeo(0.06, 2.2, 0.9)} material={m.hullDark} position={[0.86, Y0 + bodyH / 2, 0]} />
      {/* top cap */}
      <mesh geometry={boxGeo(1.8, 0.12, 1.5)} material={m.steel} position={[0, Y0 + bodyH + 0.06, 0]} />
      {/* antenna */}
      <mesh geometry={cylGeo(0.025, 0.025, 0.55, 6)} material={m.steel} position={[0.62, Y0 + bodyH + 0.36, -0.4]} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Data centre                                                         */
/* ------------------------------------------------------------------ */

export function DataCentre({
  position = [0, 0, 0],
  clock,
  reduced = false,
}: {
  position?: Vec3;
  clock: Clock;
  reduced?: boolean;
}) {
  const m = getMaterials();
  const wallH = 2.5;
  const signMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#E97845', toneMapped: false }),
    [],
  );
  const windowMats = useMemo(
    () =>
      [0, 1, 2, 3, 4].map(
        () => new THREE.MeshBasicMaterial({ color: '#3B3A33', toneMapped: false }),
      ),
    [],
  );

  useFrame(() => {
    const t = clock.current;
    const on = t > 0.6;
    windowMats.forEach((mat, i) => {
      const lit = on && t > 0.9 + i * 0.2;
      if (!lit) {
        mat.color.set('#3B3A33');
        return;
      }
      const flick = reduced ? 1 : 0.55 + 0.45 * Math.abs(Math.sin(t * 0.9 + i * 1.3));
      mat.color.setRGB(0.95 * flick, 0.92 * flick, 0.82 * flick);
    });
    signMat.color.set(on ? (reduced ? '#E97845' : `hsl(19, 80%, ${48 + Math.sin(t * 2.2) * 6}%)`) : '#5A3A2A');
  });

  return (
    <group position={position}>
      <Pad size={[11.4, 6.4]} accent />
      {/* floor */}
      <mesh geometry={boxGeo(10.8, 0.08, 5.8)} material={m.elevated} position={[0, Y0 + 0.04, 0]} />

      {/* back wall */}
      <mesh geometry={boxGeo(10.8, wallH, 0.22)} material={m.hull} position={[0, Y0 + wallH / 2, -2.8]} />
      {/* side walls */}
      <mesh geometry={boxGeo(0.22, wallH, 5.8)} material={m.hull} position={[-5.3, Y0 + wallH / 2, 0]} />
      <mesh geometry={boxGeo(0.22, wallH, 5.8)} material={m.hull} position={[5.3, Y0 + wallH / 2, 0]} />

      {/* back wall windows */}
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh
          key={i}
          geometry={boxGeo(1.1, 0.7, 0.06)}
          material={windowMats[i]}
          position={[-3.8 + i * 1.9, Y0 + 1.65, -2.68]}
        />
      ))}

      {/* wall trim */}
      <mesh geometry={boxGeo(11.0, 0.14, 0.3)} material={m.steel} position={[0, Y0 + wallH + 0.07, -2.8]} />
      <mesh geometry={boxGeo(0.3, 0.14, 6.0)} material={m.steel} position={[-5.3, Y0 + wallH + 0.07, 0]} />
      <mesh geometry={boxGeo(0.3, 0.14, 6.0)} material={m.steel} position={[5.3, Y0 + wallH + 0.07, 0]} />

      {/* open roof trusses */}
      {[-4.6, -2.3, 0, 2.3, 4.6].map((x) => (
        <mesh key={x} geometry={boxGeo(0.16, 0.16, 5.9)} material={m.steel} position={[x, Y0 + wallH + 0.2, 0]} />
      ))}
      {[-2.8, -0.95, 0.95, 2.8].map((z) => (
        <mesh key={z} geometry={boxGeo(10.9, 0.14, 0.14)} material={m.steel} position={[0, Y0 + wallH + 0.32, z]} />
      ))}

      {/* status sign on front beam */}
      <mesh geometry={boxGeo(2.6, 0.5, 0.14)} material={m.hullDark} position={[0, Y0 + wallH + 0.32, 2.8]} />
      <mesh geometry={boxGeo(2.2, 0.16, 0.06)} material={signMat} position={[0, Y0 + wallH + 0.32, 2.9]} />

      {/* racks inside */}
      <Rack position={[-3.2, 0, 0.2]} clock={clock} reduced={reduced} delay={0.8} seed={1} scale={0.8} />
      <Rack position={[0, 0, 0.2]} clock={clock} reduced={reduced} delay={1.0} seed={2} scale={0.8} />
      <Rack position={[3.2, 0, 0.2]} clock={clock} reduced={reduced} delay={1.2} seed={3} scale={0.8} />

      {/* front bumper rail */}
      <mesh geometry={boxGeo(10.2, 0.16, 0.16)} material={m.steel} position={[0, Y0 + 0.45, 2.75]} />
      <mesh geometry={boxGeo(0.16, 0.45, 0.16)} material={m.steel} position={[-5.0, Y0 + 0.22, 2.75]} />
      <mesh geometry={boxGeo(0.16, 0.45, 0.16)} material={m.steel} position={[5.0, Y0 + 0.22, 2.75]} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Containers                                                          */
/* ------------------------------------------------------------------ */

function ContainerBox({
  position,
  tone = 'hull',
  clock,
  reduced = false,
  delay = 0,
  seed = 0,
}: {
  position: Vec3;
  tone?: 'hull' | 'steel' | 'copper';
  clock: Clock;
  reduced?: boolean;
  delay?: number;
  seed?: number;
}) {
  const m = getMaterials();
  const body = tone === 'copper' ? m.copper : tone === 'steel' ? m.steel : m.hull;
  const lightMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#394146', toneMapped: false }),
    [],
  );
  useFrame(() => {
    const t = clock.current;
    const on = t > delay;
    if (!on) {
      lightMat.color.set('#394146');
      return;
    }
    const pulse = reduced ? 1 : 0.45 + 0.55 * Math.abs(Math.sin(t * 1.6 + seed));
    lightMat.color.setRGB(pulse * 0.91, pulse * 0.47, pulse * 0.27);
  });
  return (
    <group position={position}>
      <mesh geometry={boxGeo(2.25, 1.08, 1.25)} material={body} position={[0, 0.54, 0]} />
      {/* corrugation ribs */}
      {[-0.78, -0.39, 0, 0.39, 0.78].map((x) => (
        <mesh key={x} geometry={boxGeo(0.06, 0.96, 0.05)} material={m.hullDark} position={[x, 0.54, 0.645]} />
      ))}
      {/* corner posts */}
      {[
        [-1.08, -0.58],
        [1.08, -0.58],
        [-1.08, 0.58],
        [1.08, 0.58],
      ].map(([x, z], i) => (
        <mesh key={i} geometry={boxGeo(0.1, 1.08, 0.1)} material={m.steel} position={[x, 0.54, z]} />
      ))}
      {/* status light */}
      <mesh geometry={boxGeo(0.22, 0.05, 0.22)} material={lightMat} position={[0.85, 1.1, 0.4]} />
    </group>
  );
}

export function ContainerYard({
  position = [0, 0, 0],
  clock,
  reduced = false,
  delay = 0,
}: {
  position?: Vec3;
  clock: Clock;
  reduced?: boolean;
  delay?: number;
}) {
  const m = getMaterials();
  return (
    <group position={position}>
      <Pad size={[7.6, 4.6]} accent />
      {/* crane rail */}
      <mesh geometry={boxGeo(7.0, 0.14, 0.2)} material={m.steel} position={[0, Y0 + 0.07, -1.9]} />
      <mesh geometry={boxGeo(0.2, 2.6, 0.2)} material={m.steel} position={[-3.1, Y0 + 1.3, -1.9]} />
      <mesh geometry={boxGeo(0.2, 2.6, 0.2)} material={m.steel} position={[3.1, Y0 + 1.3, -1.9]} />
      <mesh geometry={boxGeo(6.6, 0.18, 0.24)} material={m.steel} position={[0, Y0 + 2.6, -1.9]} />
      <mesh geometry={boxGeo(0.1, 0.5, 0.1)} material={m.copper} position={[0.4, Y0 + 2.25, -1.9]} />
      <mesh geometry={boxGeo(0.5, 0.14, 0.5)} material={m.orange} position={[0.4, Y0 + 2.0, -1.9]} />

      <ContainerBox position={[-2.35, Y0, -0.4]} clock={clock} reduced={reduced} delay={delay + 0.5} seed={1} />
      <ContainerBox position={[0, Y0, -0.4]} tone="steel" clock={clock} reduced={reduced} delay={delay + 0.65} seed={2} />
      <ContainerBox position={[2.35, Y0, -0.4]} clock={clock} reduced={reduced} delay={delay + 0.8} seed={3} />
      <ContainerBox position={[-1.15, Y0 + 1.12, -0.4]} tone="copper" clock={clock} reduced={reduced} delay={delay + 1.0} seed={4} />
      <ContainerBox position={[1.15, Y0 + 1.12, -0.4]} clock={clock} reduced={reduced} delay={delay + 1.15} seed={5} />
      <ContainerBox position={[0.95, Y0, 1.1]} tone="steel" clock={clock} reduced={reduced} delay={delay + 0.9} seed={6} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Kubernetes nodes                                                    */
/* ------------------------------------------------------------------ */

function K8sNode({
  position,
  control = false,
  clock,
  reduced = false,
  delay = 0,
}: {
  position: Vec3;
  control?: boolean;
  clock: Clock;
  reduced?: boolean;
  delay?: number;
}) {
  const m = getMaterials();
  const beaconMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#394146', toneMapped: false }),
    [],
  );
  useFrame(() => {
    const t = clock.current;
    const on = t > delay;
    if (!on) {
      beaconMat.color.set('#394146');
      return;
    }
    const pulse = reduced ? 1 : 0.5 + 0.5 * Math.sin(t * 2.4);
    beaconMat.color.setRGB(pulse * 0.91, pulse * 0.47, pulse * 0.27);
  });
  return (
    <group position={position}>
      <mesh geometry={boxGeo(1.9, 0.5, 1.5)} material={control ? m.steel : m.hull} position={[0, Y0 + 0.25, 0]} />
      {/* pods */}
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          geometry={boxGeo(0.34, 0.3, 0.34)}
          material={i % 2 === 0 ? m.ivoryLit : m.elevated}
          position={[-0.6 + (i % 2) * 0.5, Y0 + 0.65, -0.36 + Math.floor(i / 2) * 0.68]}
        />
      ))}
      {control && (
        <>
          <mesh geometry={cylGeo(0.05, 0.05, 1.25, 6)} material={m.steel} position={[0.78, Y0 + 1.1, -0.55]} />
          <mesh geometry={sphereGeo(0.13, 10)} material={beaconMat} position={[0.78, Y0 + 1.8, -0.55]} />
        </>
      )}
    </group>
  );
}

export function K8sCluster({
  position = [0, 0, 0],
  clock,
  reduced = false,
  delay = 0,
}: {
  position?: Vec3;
  clock: Clock;
  reduced?: boolean;
  delay?: number;
}) {
  const m = getMaterials();
  return (
    <group position={position}>
      <Pad size={[8.8, 4.4]} accent />
      {/* service rail */}
      <mesh geometry={boxGeo(8.0, 0.12, 0.2)} material={m.steel} position={[0, Y0 + 0.06, 1.5]} />
      <K8sNode position={[-2.8, 0, 0]} control clock={clock} reduced={reduced} delay={delay + 0.7} />
      <K8sNode position={[0, 0, 0]} clock={clock} reduced={reduced} delay={delay + 0.9} />
      <K8sNode position={[2.8, 0, 0]} clock={clock} reduced={reduced} delay={delay + 1.1} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Gateway                                                             */
/* ------------------------------------------------------------------ */

export function Gateway({
  position = [0, 0, 0],
  clock,
  reduced = false,
  delay = 0,
  rotation = 0,
}: {
  position?: Vec3;
  clock: Clock;
  reduced?: boolean;
  delay?: number;
  rotation?: number;
}) {
  const m = getMaterials();
  const scannerMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#3D454A', toneMapped: false }),
    [],
  );
  useFrame(() => {
    const t = clock.current;
    const on = t > delay;
    if (!on) {
      scannerMat.color.set('#3D454A');
      return;
    }
    // state change: orange (passing), ivory (idle), copper (verifying)
    const phase = reduced ? 0 : Math.floor((t * 0.6) % 3);
    scannerMat.color.set(phase === 0 ? '#E97845' : phase === 1 ? '#F2F0E9' : '#A56B4D');
  });
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Pad size={[3.8, 2.6]} />
      <mesh geometry={boxGeo(0.34, 2.3, 0.34)} material={m.hull} position={[-1.25, Y0 + 1.15, 0]} />
      <mesh geometry={boxGeo(0.34, 2.3, 0.34)} material={m.hull} position={[1.25, Y0 + 1.15, 0]} />
      <mesh geometry={boxGeo(3.1, 0.4, 0.52)} material={m.steel} position={[0, Y0 + 2.42, 0]} />
      <mesh geometry={boxGeo(2.1, 0.12, 0.14)} material={scannerMat} position={[0, Y0 + 2.15, 0]} />
      {/* route arrow */}
      <mesh geometry={coneGeo(0.22, 0.42, 4)} material={m.orange} position={[0, Y0 + 2.86, 0]} rotation={[0, Math.PI / 4, 0]} />
      {/* base cable */}
      <mesh geometry={boxGeo(2.6, 0.06, 0.16)} material={m.copper} position={[0, Y0 + 0.04, 0.6]} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Monitoring tower                                                    */
/* ------------------------------------------------------------------ */

export function MonitorTower({
  position = [0, 0, 0],
  clock,
  reduced = false,
  delay = 0,
  seed = 0,
  rotation = 0,
}: {
  position?: Vec3;
  clock: Clock;
  reduced?: boolean;
  delay?: number;
  seed?: number;
  rotation?: number;
}) {
  const m = getMaterials();
  const bars = useRef<(THREE.Mesh | null)[]>([]);
  const beaconMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#394146', toneMapped: false }),
    [],
  );
  const barMats = useMemo(
    () =>
      ['#E97845', '#F2F0E9', '#A56B4D', '#B5BBC0'].map(
        (c) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false }),
      ),
    [],
  );

  useFrame(() => {
    const t = clock.current;
    const on = t > delay;
    beaconMat.color.set(on ? (reduced ? '#E97845' : `hsl(19, 80%, ${46 + Math.sin(t * 2.5 + seed) * 10}%)`) : '#394146');
    bars.current.forEach((bar, i) => {
      if (!bar) return;
      const target = on
        ? reduced
          ? 0.4 + ((i * 37) % 50) / 100
          : 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(t * (0.9 + i * 0.35) + seed + i * 1.4))
        : 0.12;
      bar.scale.y = target;
    });
  });

  const barHeights = [0.7, 0.95, 0.6, 0.85];

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Pad size={[3.4, 3.0]} />
      <mesh geometry={boxGeo(1.7, 0.5, 1.4)} material={m.hull} position={[0, Y0 + 0.25, 0]} />
      <mesh geometry={boxGeo(0.86, 2.0, 0.86)} material={m.steel} position={[0, Y0 + 1.4, 0]} />
      {/* screen board */}
      <mesh geometry={boxGeo(2.4, 1.4, 0.18)} material={m.hull} position={[0, Y0 + 2.85, 0.1]} />
      <mesh geometry={boxGeo(2.1, 1.1, 0.05)} material={m.darkGlass} position={[0, Y0 + 2.85, 0.21]} />
      {/* chart bars */}
      {barHeights.map((h, i) => (
        <mesh
          key={i}
          ref={(el) => {
            bars.current[i] = el;
          }}
          geometry={boxGeo(0.24, 1, 0.04)}
          material={barMats[i]}
          position={[-0.72 + i * 0.48, Y0 + 2.4, 0.25]}
        />
      ))}
      {/* antenna + beacon */}
      <mesh geometry={cylGeo(0.035, 0.035, 0.8, 6)} material={m.steel} position={[-0.85, Y0 + 3.9, 0.1]} />
      <mesh geometry={sphereGeo(0.11, 10)} material={beaconMat} position={[-0.85, Y0 + 4.35, 0.1]} />
      {/* dish */}
      <mesh geometry={cylGeo(0.34, 0.16, 0.16, 14)} material={m.steelLight} position={[0.9, Y0 + 3.65, 0.1]} rotation={[0.9, 0, 0.5]} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Deployment pipeline                                                 */
/* ------------------------------------------------------------------ */

export function Pipeline({
  position = [0, 0, 0],
  clock,
  reduced = false,
  delay = 0,
  rotation = 0,
}: {
  position?: Vec3;
  clock: Clock;
  reduced?: boolean;
  delay?: number;
  rotation?: number;
}) {
  const m = getMaterials();
  const stageMats = useMemo(
    () =>
      [0, 1, 2, 3].map(
        () => new THREE.MeshBasicMaterial({ color: '#394146', toneMapped: false }),
      ),
    [],
  );
  const packetMats = useMemo(
    () =>
      [0, 1].map(
        () => new THREE.MeshBasicMaterial({ color: '#E97845', transparent: true, opacity: 0, toneMapped: false }),
      ),
    [],
  );
  const packets = useRef<(THREE.Mesh | null)[]>([]);
  const stageX = [-3.3, -1.1, 1.1, 3.3];

  useFrame(() => {
    const t = clock.current;
    const running = t > delay;
    const cycle = reduced ? 1.0 : ((t - delay) * 0.55) % 1;
    const active = Math.floor(cycle * 4) % 4;
    stageMats.forEach((mat, i) => {
      if (!running) {
        mat.color.set('#394146');
        return;
      }
      if (i < active) mat.color.set('#6B6F6B');
      else if (i === active) {
        const pulse = reduced ? 1 : 0.7 + 0.3 * Math.sin(t * 8);
        mat.color.setRGB(pulse * 0.91, pulse * 0.47, pulse * 0.27);
      } else mat.color.set('#3D454A');
    });
    packetMats.forEach((mat, i) => {
      const mesh = packets.current[i];
      if (!mesh) return;
      if (!running) {
        mat.opacity = 0;
        return;
      }
      mat.opacity = 0.95;
      const local = reduced ? (i + 1) / 3 : (((t - delay) * 0.55 + i * 0.5) % 1);
      mesh.position.x = -4.5 + local * 9.0;
    });
  });

  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Pad size={[9.8, 3.2]} accent />
      {/* conveyor */}
      <mesh geometry={boxGeo(8.8, 0.14, 0.5)} material={m.steel} position={[0, Y0 + 0.09, 1.05]} />
      {[-4.0, -2.0, 0, 2.0, 4.0].map((x) => (
        <mesh key={x} geometry={cylGeo(0.1, 0.1, 0.54, 10)} material={m.steelLight} position={[x, Y0 + 0.16, 1.05]} rotation={[Math.PI / 2, 0, 0]} />
      ))}
      {stageX.map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh geometry={boxGeo(1.5, 0.85, 1.4)} material={m.hull} position={[0, Y0 + 0.425, 0]} />
          <mesh geometry={boxGeo(1.5, 0.05, 1.4)} material={stageMats[i]} position={[0, Y0 + 0.87, 0]} />
          <mesh geometry={boxGeo(0.9, 0.22, 0.06)} material={m.darkGlass} position={[0, Y0 + 0.45, 0.72]} />
        </group>
      ))}
      {packetMats.map((mat, i) => (
        <mesh
          key={i}
          ref={(el) => {
            packets.current[i] = el;
          }}
          geometry={sphereGeo(0.13, 10)}
          material={mat}
          position={[-4.5, Y0 + 1.15, 1.05]}
        />
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Support structures                                                  */
/* ------------------------------------------------------------------ */

export function Cooling({
  position = [0, 0, 0],
  rotation = 0,
  reduced = false,
}: {
  position?: Vec3;
  rotation?: number;
  reduced?: boolean;
}) {
  const m = getMaterials();
  const fans = useRef<(THREE.Group | null)[]>([]);
  useFrame((_, delta) => {
    if (reduced) return;
    fans.current.forEach((fan, i) => {
      if (fan) fan.rotation.y += delta * (i === 0 ? 2.6 : -2.2);
    });
  });
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh geometry={boxGeo(2.5, 1.4, 1.9)} material={m.hull} position={[0, 0.7, 0]} />
      <mesh geometry={boxGeo(2.56, 0.12, 1.96)} material={m.steel} position={[0, 1.46, 0]} />
      {[-0.6, 0.6].map((x, i) => (
        <group key={i} position={[x, 1.56, 0]}>
          <mesh geometry={cylGeo(0.42, 0.42, 0.06, 16)} material={m.hullDark} />
          <group
            ref={(el) => {
              fans.current[i] = el;
            }}
            position={[0, 0.06, 0]}
          >
            {[0, 1, 2, 3].map((b) => (
              <mesh
                key={b}
                geometry={boxGeo(0.66, 0.04, 0.13)}
                material={m.steelLight}
                rotation={[0, (b * Math.PI) / 2, 0]}
              />
            ))}
            <mesh geometry={cylGeo(0.1, 0.1, 0.08, 10)} material={m.steel} />
          </group>
        </group>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} geometry={boxGeo(2.1, 0.08, 0.05)} material={m.hullDark} position={[0, 0.3 + i * 0.26, 0.96]} />
      ))}
      {/* pipe to building */}
      <mesh geometry={boxGeo(0.22, 0.22, 0.7)} material={m.copper} position={[1.0, 0.7, 1.15]} />
    </group>
  );
}

export function PowerUnit({
  position = [0, 0, 0],
  clock,
  reduced = false,
}: {
  position?: Vec3;
  clock: Clock;
  reduced?: boolean;
}) {
  const m = getMaterials();
  const ledMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#394146', toneMapped: false }),
    [],
  );
  useFrame(() => {
    const t = clock.current;
    const on = t > 0.4;
    const pulse = reduced ? 1 : 0.6 + 0.4 * Math.sin(t * 3.1);
    ledMat.color.set(on ? `hsl(19, 80%, ${44 + pulse * 10}%)` : '#394146');
  });
  return (
    <group position={position}>
      <mesh geometry={boxGeo(1.8, 1.5, 1.3)} material={m.hull} position={[0, 0.75, 0]} />
      <mesh geometry={boxGeo(1.86, 0.12, 1.36)} material={m.steel} position={[0, 1.56, 0]} />
      {/* insulators */}
      {[-0.55, 0, 0.55].map((x, i) => (
        <mesh key={i} geometry={cylGeo(0.09, 0.13, 0.55, 10)} material={m.ivory} position={[x, 1.9, -0.2]} />
      ))}
      <mesh geometry={boxGeo(1.2, 0.08, 0.1)} material={ledMat} position={[0, 1.1, 0.68]} />
      <mesh geometry={boxGeo(1.3, 0.5, 0.06)} material={m.darkGlass} position={[0, 0.62, 0.67]} />
      {/* cable conduit */}
      <mesh geometry={boxGeo(0.2, 0.2, 1.2)} material={m.copper} position={[0.6, 0.18, 1.0]} />
    </group>
  );
}

export function SecurityGate({
  position = [0, 0, 0],
  clock,
  reduced = false,
  rotation = 0,
}: {
  position?: Vec3;
  clock: Clock;
  reduced?: boolean;
  rotation?: number;
}) {
  const m = getMaterials();
  const beamMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#3D454A', toneMapped: false }),
    [],
  );
  useFrame(() => {
    const t = clock.current;
    const on = t > 1.4;
    const scan = reduced ? 1 : 0.35 + 0.65 * Math.abs(Math.sin(t * 1.8));
    beamMat.color.set(on ? `rgb(${Math.round(255 * scan)}, ${Math.round(113 * scan)}, ${Math.round(56 * scan)})` : '#3D454A');
  });
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <Pad size={[3.2, 2.2]} />
      <mesh geometry={boxGeo(0.3, 2.0, 0.3)} material={m.hull} position={[-1.0, Y0 + 1.0, 0]} />
      <mesh geometry={boxGeo(0.3, 2.0, 0.3)} material={m.hull} position={[1.0, Y0 + 1.0, 0]} />
      <mesh geometry={boxGeo(2.4, 0.3, 0.4)} material={m.steel} position={[0, Y0 + 2.05, 0]} />
      <mesh geometry={boxGeo(1.6, 0.09, 0.1)} material={beamMat} position={[0, Y0 + 1.86, 0]} />
      <mesh geometry={boxGeo(0.5, 0.36, 0.5)} material={m.hullDark} position={[0.75, Y0 + 0.2, -0.55]} />
      <mesh geometry={boxGeo(0.12, 0.12, 0.12)} material={beamMat} position={[0.75, Y0 + 0.44, -0.55]} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Cloud platform (used in skills + hero edge)                         */
/* ------------------------------------------------------------------ */

export function CloudPlatform({
  position = [0, 0, 0],
  clock,
  reduced = false,
  delay = 0,
}: {
  position?: Vec3;
  clock: Clock;
  reduced?: boolean;
  delay?: number;
}) {
  const m = getMaterials();
  const linkMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#3D454A', toneMapped: false }),
    [],
  );
  useFrame(() => {
    const t = clock.current;
    const on = t > delay;
    const glow = reduced ? 1 : 0.5 + 0.5 * Math.abs(Math.sin(t * 1.2));
    linkMat.color.set(on ? `rgb(${Math.round(255 * glow)}, ${Math.round(113 * glow)}, ${Math.round(56 * glow)})` : '#3D454A');
  });
  return (
    <group position={position}>
      <Pad size={[8.6, 4.4]} accent />
      {[-2.7, 0, 2.7].map((x, i) => (
        <group key={i} position={[x, 0, 0]}>
          <mesh geometry={boxGeo(1.8, 0.7, 1.8)} material={i === 1 ? m.elevated : m.hull} position={[0, Y0 + 0.35, 0]} />
          <mesh geometry={boxGeo(1.4, 1.15, 1.4)} material={m.steel} position={[0, Y0 + 1.27, 0]} />
          <mesh geometry={boxGeo(0.5, 0.16, 0.5)} material={m.ivoryLit} position={[0, Y0 + 1.92, 0]} />
          <mesh geometry={cylGeo(0.05, 0.05, 0.6, 6)} material={m.steel} position={[0.55, Y0 + 2.2, -0.55]} />
          <mesh geometry={sphereGeo(0.09, 8)} material={linkMat} position={[0.55, Y0 + 2.55, -0.55]} />
        </group>
      ))}
      <mesh geometry={boxGeo(7.0, 0.12, 0.24)} material={linkMat} position={[0, Y0 + 0.16, 1.35]} />
      <mesh geometry={boxGeo(0.22, 0.4, 0.22)} material={m.steelLight} position={[0, Y0 + 0.55, 1.35]} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Signal path with travelling packets                                 */
/* ------------------------------------------------------------------ */

export function SignalPath({
  points,
  clock,
  reduced = false,
  packets = 2,
  speed = 0.16,
  delay = 0,
  color = '#E97845',
  radius = 0.085,
  tubeRadius = 0.03,
  baseOpacity = 0.34,
}: {
  points: Vec3[];
  clock: Clock;
  reduced?: boolean;
  packets?: number;
  speed?: number;
  delay?: number;
  color?: string;
  radius?: number;
  tubeRadius?: number;
  baseOpacity?: number;
}) {
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(p[0], p[1], p[2]))),
    [points],
  );
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 56, tubeRadius, 6, false), [curve, tubeRadius]);
  const pathMat = useMemo(
    () =>
      new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0.06,
        toneMapped: false,
        depthWrite: false,
      }),
    [color],
  );
  const packetMats = useMemo(
    () =>
      Array.from({ length: packets }, () =>
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, toneMapped: false }),
      ),
    [color, packets],
  );
  const meshes = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(() => {
    const t = clock.current;
    const running = t > delay;
    pathMat.opacity = running ? (reduced ? baseOpacity : baseOpacity * (0.75 + 0.25 * Math.sin(t * 1.6))) : 0.05;
    packetMats.forEach((mat, i) => {
      const mesh = meshes.current[i];
      if (!mesh) return;
      if (!running) {
        mat.opacity = 0;
        return;
      }
      mat.opacity = 0.95;
      const u = reduced
        ? (i + 0.5) / packets
        : ((t - delay) * speed + i / packets) % 1;
      curve.getPointAt(Math.min(0.999, Math.max(0, u)), mesh.position);
      mesh.scale.setScalar(reduced ? 1 : 0.8 + 0.3 * Math.sin(t * 6 + i * 2));
    });
  });

  return (
    <group>
      <mesh geometry={tube} material={pathMat} />
      {packetMats.map((mat, i) => (
        <mesh
          key={i}
          ref={(el) => {
            meshes.current[i] = el;
          }}
          geometry={sphereGeo(radius, 10)}
          material={mat}
          visible={packets > 0}
        />
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Label sprite (district numbers / status markers)                    */
/* ------------------------------------------------------------------ */

export function LabelSprite({
  text,
  position,
  scale = 1,
  accent = false,
  clock,
  delay = 0,
}: {
  text: string;
  position: Vec3;
  scale?: number;
  accent?: boolean;
  clock?: Clock;
  delay?: number;
}) {
  const spriteRef = useRef<THREE.Sprite>(null);
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, 256, 128);
      // plate
      const w = 214;
      const h = 78;
      const x = (256 - w) / 2;
      const y = (128 - h) / 2;
      const r = 14;
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.arcTo(x + w, y, x + w, y + h, r);
      ctx.arcTo(x + w, y + h, x, y + h, r);
      ctx.arcTo(x, y + h, x, y, r);
      ctx.arcTo(x, y, x + w, y, r);
      ctx.closePath();
      ctx.fillStyle = accent ? '#FF8655' : '#202428';
      ctx.fill();
      ctx.lineWidth = accent ? 0 : 4;
      ctx.strokeStyle = '#3D454A';
      ctx.stroke();
      ctx.fillStyle = accent ? 'var(--bg)' : '#F2F0E9';
      ctx.font = '700 46px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, 128, 66);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, [text, accent]);

  const material = useMemo(
    () =>
      new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        depthTest: false,
        toneMapped: false,
      }),
    [texture],
  );

  useFrame(() => {
    if (!spriteRef.current || !clock) return;
    const on = clock.current > delay;
    spriteRef.current.material.opacity = on ? 1 : 0;
  });

  return (
    <sprite
      ref={spriteRef}
      position={position}
      scale={[2.5 * scale, 1.25 * scale, 1]}
      material={material}
      renderOrder={20}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Selection ring                                                      */
/* ------------------------------------------------------------------ */

export function SelectionRing({
  position = [0, 0, 0],
  radius = 3.2,
  clock,
  reduced = false,
}: {
  position?: Vec3;
  radius?: number;
  clock: Clock;
  reduced?: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => new THREE.TorusGeometry(radius, 0.07, 8, 48), [radius]);
  const mat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#E97845', transparent: true, opacity: 0.75, toneMapped: false }),
    [],
  );
  useFrame(() => {
    if (!ref.current) return;
    const t = clock.current;
    ref.current.scale.setScalar(reduced ? 1 : 1 + 0.03 * Math.sin(t * 2.5));
    mat.opacity = reduced ? 0.75 : 0.55 + 0.25 * Math.sin(t * 2.5);
  });
  return <mesh ref={ref} geometry={geometry} material={mat} position={[position[0], 0.12, position[2]]} rotation={[Math.PI / 2, 0, 0]} />;
}


/* ------------------------------------------------------------------ */
/* Elevated infrastructure bridge                                      */
/* ------------------------------------------------------------------ */

export function Bridge({
  position = [0, 0, 0],
  length = 3,
  rotation = 0,
  height = 1.0,
}: {
  position?: Vec3;
  length?: number;
  rotation?: number;
  height?: number;
}) {
  const m = getMaterials();
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {[-length / 2 + 0.3, length / 2 - 0.3].map((x, i) => (
        <mesh key={i} geometry={boxGeo(0.3, height, 0.34)} material={m.hull} position={[x, height / 2, 0]} />
      ))}
      <mesh geometry={boxGeo(length, 0.16, 1.0)} material={m.elevated} position={[0, height + 0.02, 0]} />
      <mesh geometry={boxGeo(length, 0.12, 0.08)} material={m.steelLight} position={[0, height + 0.18, 0.44]} />
      <mesh geometry={boxGeo(length, 0.12, 0.08)} material={m.steelLight} position={[0, height + 0.18, -0.44]} />
      <mesh geometry={boxGeo(length - 0.2, 0.1, 0.2)} material={m.copper} position={[0, height + 0.15, 0]} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* World base platform (powers on with the hero)                       */
/* ------------------------------------------------------------------ */

export function PlatformBase({
  clock,
  reduced = false,
  size = [34, 24],
  position = [1, 0, 0],
}: {
  clock: Clock;
  reduced?: boolean;
  size?: [number, number];
  position?: Vec3;
}) {
  const m = getMaterials();
  const edgeMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#3D454A', toneMapped: false, transparent: true, opacity: 0.3 }),
    [],
  );
  const edgeRef = useRef<THREE.Group>(null);
  useFrame(() => {
    const t = clock.current;
    const on = t > 0.25;
    const k = reduced ? 1 : Math.min(1, Math.max(0, (t - 0.25) / 1.1));
    edgeMat.opacity = on ? 0.25 + 0.55 * k : 0.12;
    edgeMat.color.setRGB(0.23 + k * 0.68, 0.27 + k * 0.2, 0.29 + k * 0.07);
    if (edgeRef.current) {
      edgeRef.current.scale.setScalar(reduced ? 1 : 0.985 + 0.015 * k);
    }
  });
  const [w, d] = size;
  return (
    <group position={position}>
      <mesh geometry={boxGeo(w, 0.16, d)} material={m.ground} position={[0, 0.02, 0]} />
      <group ref={edgeRef}>
        <mesh geometry={boxGeo(w, 0.05, 0.08)} material={edgeMat} position={[0, 0.12, d / 2 - 0.1]} />
        <mesh geometry={boxGeo(w, 0.05, 0.08)} material={edgeMat} position={[0, 0.12, -d / 2 + 0.1]} />
        <mesh geometry={boxGeo(0.08, 0.05, d)} material={edgeMat} position={[w / 2 - 0.1, 0.12, 0]} />
        <mesh geometry={boxGeo(0.08, 0.05, d)} material={edgeMat} position={[-w / 2 + 0.1, 0.12, 0]} />
      </group>
    </group>
  );
}
