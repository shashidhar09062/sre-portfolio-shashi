'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { boxGeo, coneGeo, cylGeo, getMaterials, sphereGeo } from '@/components/3d/kit/materials';
import type { NodeVisualProps } from './ArchitectureScene';

const G = 0.34;

function liveOf(state: NodeVisualProps['state']) {
  return state === 'active' || state === 'done' || state === 'ok';
}

/* ------------------------- Application & data ------------------------- */

function UserTraffic({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.9, 0.22, 1.5)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      {[-0.55, 0, 0.55].map((x, i) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh geometry={boxGeo(0.34, 0.9 + i * 0.3, 0.34)} material={m.hull} position={[0, G + 0.45 + (0.9 + i * 0.3) / 2, 0]} />
          <mesh geometry={coneGeo(0.18, 0.4, 4)} material={live ? m.orange : m.steelLight} position={[0.42, G + 1.3 + i * 0.2, 0]} rotation={[0, 0, -Math.PI / 2]} />
        </group>
      ))}
      <mesh geometry={boxGeo(1.7, 0.08, 0.1)} material={m.copper} position={[0, G + 0.3, 0.62]} />
    </group>
  );
}

function IngressProxy({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(2.0, 0.24, 1.5)} material={m.hullDark} position={[0, G + 0.12, 0]} />
      <mesh geometry={boxGeo(0.34, 2.0, 0.34)} material={m.hull} position={[-0.8, G + 1.24, 0]} />
      <mesh geometry={boxGeo(0.34, 2.0, 0.34)} material={m.hull} position={[0.8, G + 1.24, 0]} />
      <mesh geometry={boxGeo(2.2, 0.36, 0.5)} material={m.steel} position={[0, G + 2.36, 0]} />
      <mesh geometry={boxGeo(1.5, 0.12, 0.14)} material={live ? m.orange : m.copper} position={[0, G + 2.1, 0.1]} />
      <mesh geometry={cylGeo(0.28, 0.28, 0.08, 16)} material={live ? m.orange : m.steelLight} position={[0, G + 2.72, 0]} />
      <mesh geometry={boxGeo(0.2, 0.2, 2.6)} material={m.steelLight} position={[0, G + 1.1, 0]} />
    </group>
  );
}

function FrontendApp({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(2.1, 0.34, 1.5)} material={m.hull} position={[0, G + 0.17, 0]} />
      <mesh geometry={boxGeo(1.8, 1.5, 0.16)} material={m.hullDark} position={[0, G + 1.25, 0]} />
      <mesh geometry={boxGeo(1.56, 1.1, 0.08)} material={m.darkGlass} position={[0, G + 1.25, 0.12]} />
      <mesh geometry={boxGeo(1.1, 0.2, 0.06)} material={m.steelLight} position={[-0.16, G + 1.62, 0.18]} />
      <mesh geometry={boxGeo(1.28, 0.2, 0.06)} material={m.steelLight} position={[0, G + 1.34, 0.18]} />
      <mesh geometry={boxGeo(0.8, 0.2, 0.06)} material={live ? m.orange : m.copper} position={[-0.3, G + 1.06, 0.18]} />
      <mesh geometry={boxGeo(0.5, 0.8, 0.5)} material={m.steel} position={[0.92, G + 0.74, 0]} />
    </group>
  );
}

function BackendService({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  const s = state;
  return (
    <group>
      <mesh geometry={boxGeo(2.0, 0.3, 1.6)} material={m.hullDark} position={[0, G + 0.15, 0]} />
      <mesh geometry={boxGeo(1.66, 2.3, 1.3)} material={m.hull} position={[0, G + 1.45, 0]} />
      <mesh geometry={boxGeo(1.72, 0.16, 1.36)} material={m.steel} position={[0, G + 2.68, 0]} />
      {[0, 1, 2].map((i) => (
        <group key={i} position={[0, G + 0.86 + i * 0.62, 0.68]}>
          <mesh geometry={boxGeo(1.3, 0.4, 0.08)} material={i === 1 ? m.elevated : m.steelLight} />
          <mesh geometry={boxGeo(0.86, 0.07, 0.05)} material={live ? (s === 'warn' ? m.copper : m.orange) : m.steelLight} position={[0, 0.06, 0.1]} />
        </group>
      ))}
      <mesh geometry={boxGeo(0.16, 0.9, 0.16)} material={m.steel} position={[-0.72, G + 3.1, -0.4]} />
      {/* exposed health port */}
      <mesh geometry={boxGeo(0.36, 0.3, 0.12)} material={live ? m.copper : m.steelLight} position={[0.84, G + 0.7, 0.5]} />
    </group>
  );
}

function RedisCache({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.9, 0.24, 1.5)} material={m.hullDark} position={[0, G + 0.12, 0]} />
      {[0, 1, 2].map((i) => (
        <group key={i} position={[0, G + 0.95 + i * 0.42, 0]}>
          <mesh geometry={cylGeo(0.62, 0.62, 0.22, 16)} material={i === 1 ? m.steel : m.hull} />
          <mesh geometry={cylGeo(0.5, 0.5, 0.04, 16)} material={live ? m.orange : m.steelLight} position={[0, 0.14, 0]} />
        </group>
      ))}
      {[-0.66, 0.66].map((x) => (
        <mesh key={x} geometry={boxGeo(0.16, 1.5, 0.16)} material={m.steel} position={[x, G + 1.07, -0.36]} />
      ))}
    </group>
  );
}

function PostgresDb({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(2.0, 0.3, 1.6)} material={m.hullDark} position={[0, G + 0.15, 0]} />
      {[0, 1, 2].map((i) => (
        <group key={i} position={[0, G + 0.72 + i * 0.62, 0]}>
          <mesh geometry={cylGeo(0.68, 0.68, 0.42, 18)} material={i === 0 ? m.hull : i === 1 ? m.steel : m.hull} />
          <mesh geometry={cylGeo(0.72, 0.72, 0.1, 18)} material={m.steelLight} position={[0, 0.24, 0]} />
        </group>
      ))}
      <mesh geometry={cylGeo(0.72, 0.72, 0.12, 18)} material={m.steel} position={[0, G + 2.42, 0]} />
      <mesh geometry={cylGeo(0.26, 0.26, 0.08, 12)} material={live ? m.orange : m.steelLight} position={[0, G + 2.52, 0]} />
      <mesh geometry={boxGeo(0.14, 0.9, 0.14)} material={m.steelLight} position={[0.78, G + 1.2, 0.44]} />
    </group>
  );
}

/* ------------------------- Container platform ------------------------- */

function DockerImages({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(2.2, 0.22, 1.6)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      {/* container block with ribs */}
      <mesh geometry={boxGeo(1.9, 1.0, 1.2)} material={m.hull} position={[0, G + 0.72, 0]} />
      <mesh geometry={boxGeo(1.96, 0.12, 1.26)} material={m.steel} position={[0, G + 1.28, 0]} />
      {[-0.6, -0.2, 0.2, 0.6].map((x) => (
        <mesh key={x} geometry={boxGeo(0.08, 0.76, 0.05)} material={m.hullDark} position={[x, G + 0.72, 0.62]} />
      ))}
      <mesh geometry={boxGeo(0.8, 0.08, 0.06)} material={live ? m.orange : m.copper} position={[0.3, G + 1.0, 0.63]} />
      {/* image layers */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} geometry={boxGeo(0.9, 0.14, 0.7)} material={i === 1 ? m.copper : m.steelLight} position={[-0.42, G + 1.56 + i * 0.2, -0.1]} />
      ))}
      <mesh geometry={boxGeo(0.14, 1.0, 0.14)} material={m.steel} position={[0.86, G + 1.7, -0.4]} />
    </group>
  );
}

function K8sCluster({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={cylGeo(1.05, 1.15, 0.26, 6)} material={m.hullDark} position={[0, G + 0.13, 0]} />
      <mesh geometry={boxGeo(1.3, 0.42, 1.3)} material={m.hull} position={[0, G + 0.47, 0]} />
      <mesh geometry={boxGeo(0.9, 0.34, 0.9)} material={m.steel} position={[0, G + 0.84, 0]} />
      <mesh geometry={cylGeo(0.14, 0.14, 1.1, 8)} material={m.steel} position={[0, G + 1.5, 0]} />
      {/* hex control wheel */}
      <mesh geometry={cylGeo(0.62, 0.62, 0.14, 6)} material={m.steelLight} position={[0, G + 2.1, 0]} />
      <mesh geometry={cylGeo(0.34, 0.34, 0.18, 6)} material={m.hull} position={[0, G + 2.1, 0]} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i * Math.PI) / 3;
        return (
          <mesh key={i} geometry={cylGeo(0.12, 0.12, 0.3, 8)} material={live ? m.orange : m.copper} position={[Math.cos(a) * 0.5, G + 2.1, Math.sin(a) * 0.5]} />
        );
      })}
      <mesh geometry={sphereGeo(0.13, 10)} material={live ? m.orange : m.steelLight} position={[0, G + 2.42, 0]} />
    </group>
  );
}

function PodsWorkloads({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(2.1, 0.2, 1.8)} material={m.hullDark} position={[0, G + 0.1, 0]} />
      {[
        [-0.46, -0.42],
        [0.46, -0.42],
        [-0.46, 0.42],
        [0.46, 0.42],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh geometry={boxGeo(0.66, 0.78, 0.66)} material={i % 2 === 0 ? m.hull : m.elevated} position={[0, G + 0.59, 0]} />
          <mesh geometry={boxGeo(0.5, 0.06, 0.04)} material={live ? m.orange : m.steelLight} position={[0, G + 0.82, 0.34]} />
          <mesh geometry={boxGeo(0.2, 0.06, 0.04)} material={m.ivoryLit} position={[0, G + 0.68, 0.34]} />
        </group>
      ))}
      <mesh geometry={boxGeo(1.9, 0.08, 0.12)} material={m.copper} position={[0, G + 0.26, -0.78]} />
    </group>
  );
}

/* ------------------------- CI/CD ------------------------- */

function GitHubRepo({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.9, 0.22, 1.5)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(1.6, 0.12, 1.2)} material={m.steel} position={[0, G + 0.36, 0]} />
      {/* branches */}
      <mesh geometry={boxGeo(0.1, 1.5, 0.1)} material={m.steelLight} position={[-0.4, G + 1.1, 0]} />
      <mesh geometry={boxGeo(0.92, 0.1, 0.1)} material={live ? m.orange : m.steelLight} position={[-0.02, G + 1.62, 0]} />
      <mesh geometry={boxGeo(0.1, 1.0, 0.1)} material={live ? m.orange : m.steelLight} position={[0.42, G + 1.2, 0]} />
      {[0, 1, 2].map((i) => (
        <mesh key={i} geometry={sphereGeo(0.14, 10)} material={i === 2 && live ? m.orange : m.steelLight} position={[-0.4, G + 0.62 + i * 0.5, 0]} />
      ))}
      <mesh geometry={boxGeo(0.62, 0.46, 0.12)} material={m.elevated} position={[0.42, G + 0.62, 0]} />
    </group>
  );
}

function ActionsBuild({ state, reduced, clock }: NodeVisualProps) {
  const m = getMaterials();
  const live = liveOf(state);
  const gear = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (gear.current) gear.current.rotation.z = reduced ? 0.4 : gear.current.rotation.z + delta * (state === 'active' ? 2.2 : 0.5);
  });
  return (
    <group>
      <mesh geometry={boxGeo(2.0, 0.22, 1.5)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(1.6, 0.6, 1.2)} material={m.hull} position={[0, G + 0.52, 0]} />
      <mesh geometry={boxGeo(1.2, 0.5, 0.9)} material={m.elevated} position={[0, G + 1.07, 0]} />
      <group ref={gear} position={[0, G + 1.75, 0]}>
        <mesh geometry={cylGeo(0.46, 0.46, 0.16, 8)} material={live ? m.orange : m.steelLight} />
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i * Math.PI) / 3;
          return <mesh key={i} geometry={boxGeo(0.2, 0.18, 0.2)} material={m.steelLight} position={[Math.cos(a) * 0.5, 0, Math.sin(a) * 0.5]} />;
        })}
        <mesh geometry={cylGeo(0.18, 0.18, 0.2, 10)} material={m.hullDark} />
      </group>
      <mesh geometry={boxGeo(0.16, 0.7, 0.16)} material={m.steel} position={[-0.66, G + 1.4, -0.3]} />
      <mesh geometry={boxGeo(0.16, 0.7, 0.16)} material={m.steel} position={[0.66, G + 1.4, -0.3]} />
    </group>
  );
}

function RegistryVault({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(2.0, 0.24, 1.6)} material={m.hullDark} position={[0, G + 0.12, 0]} />
      <mesh geometry={boxGeo(1.8, 1.9, 1.3)} material={m.hull} position={[0, G + 1.2, 0]} />
      <mesh geometry={boxGeo(1.86, 0.16, 1.36)} material={m.steel} position={[0, G + 2.2, 0]} />
      {[0, 1, 2, 3].map((i) => (
        <group key={i} position={[0, G + 0.66 + i * 0.4, 0.68]}>
          <mesh geometry={boxGeo(1.4, 0.24, 0.08)} material={m.elevated} />
          <mesh geometry={boxGeo(0.24, 0.12, 0.06)} material={i === 1 && live ? m.orange : m.copper} position={[0.5, 0, 0.08]} />
        </group>
      ))}
      <mesh geometry={boxGeo(0.9, 0.3, 0.3)} material={m.steelLight} position={[0, G + 2.5, 0.1]} />
    </group>
  );
}

function DeployStage({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(2.2, 0.22, 1.7)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(0.8, 0.7, 1.0)} material={m.hull} position={[-0.55, G + 0.57, 0]} />
      <mesh geometry={boxGeo(0.8, 0.7, 1.0)} material={m.steel} position={[0.45, G + 0.57, 0]} />
      <mesh geometry={boxGeo(0.6, 0.08, 0.06)} material={live ? m.orange : m.copper} position={[-0.55, G + 0.86, 0.52]} />
      <mesh geometry={boxGeo(0.6, 0.08, 0.06)} material={m.ivoryLit} position={[0.45, G + 0.86, 0.52]} />
      {/* rollout ramp + crate */}
      <mesh geometry={boxGeo(0.5, 0.1, 1.6)} material={m.steelLight} position={[0.95, G + 0.95, 0]} rotation={[0.5, 0, 0]} />
      <mesh geometry={boxGeo(0.42, 0.42, 0.42)} material={live ? m.orange : m.elevated} position={[-0.55, G + 1.32, 0]} />
      <mesh geometry={coneGeo(0.16, 0.34, 4)} material={live ? m.orange : m.copper} position={[0.45, G + 1.3, 0]} />
      <mesh geometry={boxGeo(0.1, 0.5, 0.1)} material={m.steel} position={[0.45, G + 1.05, 0]} />
    </group>
  );
}

/* ------------------------- Observability ------------------------- */

function NodeExporterMeter({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.8, 0.22, 1.4)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(1.1, 1.9, 0.9)} material={m.hull} position={[0, G + 1.17, 0]} />
      <mesh geometry={cylGeo(0.5, 0.5, 0.12, 20)} material={m.steel} position={[0, G + 1.5, 0.48]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={cylGeo(0.4, 0.4, 0.06, 20)} material={m.darkGlass} position={[0, G + 1.5, 0.56]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={boxGeo(0.06, 0.5, 0.06)} material={live ? m.orange : m.copper} position={[0.16, G + 1.58, 0.6]} rotation={[0, 0, -0.6]} />
      {[0, 1, 2].map((i) => (
        <mesh key={i} geometry={boxGeo(0.72, 0.1, 0.06)} material={live ? m.orange : m.steelLight} position={[0, G + 0.72 + i * 0.24, 0.49]} />
      ))}
      <mesh geometry={cylGeo(0.04, 0.04, 0.7, 6)} material={m.steel} position={[-0.4, G + 2.45, -0.2]} />
      <mesh geometry={sphereGeo(0.1, 10)} material={live ? m.orange : m.steelLight} position={[-0.4, G + 2.84, -0.2]} />
    </group>
  );
}

function PrometheusServer({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  const bars = [0.7, 1.4, 0.95, 1.8, 1.15];
  return (
    <group>
      <mesh geometry={boxGeo(2.0, 0.24, 1.6)} material={m.hullDark} position={[0, G + 0.12, 0]} />
      <mesh geometry={boxGeo(1.7, 2.2, 1.3)} material={m.hull} position={[0, G + 1.34, 0]} />
      <mesh geometry={boxGeo(1.76, 0.14, 1.36)} material={m.steel} position={[0, G + 2.51, 0]} />
      <mesh geometry={boxGeo(1.42, 1.5, 0.08)} material={m.darkGlass} position={[0, G + 1.46, 0.68]} />
      {bars.map((h, i) => (
        <mesh key={i} geometry={boxGeo(0.17, 1, 0.05)} material={i === 3 ? (live ? m.orange : m.copper) : m.steelLight} position={[-0.5 + i * 0.25, G + 0.75 + h * 0.36, 0.73]} scale={[1, h * 0.72, 1]} />
      ))}
      <mesh geometry={cylGeo(0.24, 0.24, 0.22, 14)} material={m.elevated} position={[0.62, G + 0.55, 0.5]} />
      <mesh geometry={boxGeo(0.5, 0.5, 0.5)} material={m.steel} position={[-0.55, G + 2.78, -0.2]} />
    </group>
  );
}

function AppMetricsBox({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.8, 0.22, 1.4)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(1.3, 0.9, 0.95)} material={m.hull} position={[0, G + 0.67, 0]} />
      <mesh geometry={boxGeo(1.05, 0.72, 0.08)} material={m.darkGlass} position={[0, G + 1.44, 0.1]} rotation={[-0.2, 0, 0]} />
      <mesh geometry={boxGeo(0.16, 0.06, 0.05)} material={live ? m.orange : m.steelLight} position={[-0.32, G + 1.6, 0.16]} />
      <mesh geometry={boxGeo(0.16, 0.06, 0.05)} material={m.ivoryLit} position={[-0.08, G + 1.56, 0.2]} />
      <mesh geometry={boxGeo(0.16, 0.06, 0.05)} material={live ? m.orange : m.steelLight} position={[0.16, G + 1.52, 0.24]} />
      {[-0.4, 0.4].map((x) => (
        <mesh key={x} geometry={boxGeo(0.14, 0.5, 0.14)} material={m.steel} position={[x, G + 1.0, -0.5]} />
      ))}
      <mesh geometry={cylGeo(0.05, 0.05, 0.6, 6)} material={m.copper} position={[0, G + 2.0, -0.35]} />
    </group>
  );
}

function GrafanaBoard({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.9, 0.22, 1.5)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(0.36, 0.8, 0.36)} material={m.steel} position={[-0.65, G + 0.62, 0]} />
      <mesh geometry={boxGeo(0.36, 0.8, 0.36)} material={m.steel} position={[0.65, G + 0.62, 0]} />
      <mesh geometry={boxGeo(2.1, 1.7, 0.18)} material={m.hull} position={[0, G + 1.88, 0]} />
      <mesh geometry={boxGeo(1.86, 1.46, 0.05)} material={m.darkGlass} position={[0, G + 1.88, 0.11]} />
      {[0.55, 0.26, 0.4, 0.62].map((h, i) => (
        <mesh key={i} geometry={boxGeo(0.24, 1, 0.04)} material={i === 3 ? (live ? m.orange : m.copper) : m.steelLight} position={[-0.6 + i * 0.38, G + 1.62, 0.15]} scale={[1, h * 1.3, 1]} />
      ))}
      <mesh geometry={boxGeo(1.3, 0.06, 0.04)} material={live ? m.orange : m.ivoryLit} position={[0, G + 2.34, 0.15]} />
    </group>
  );
}

function PromtailShipper({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.8, 0.22, 1.4)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(1.3, 0.9, 1.0)} material={m.hull} position={[0, G + 0.67, 0]} />
      {/* hopper */}
      <mesh geometry={cylGeo(0.72, 0.36, 0.70, 4)} material={m.steel} position={[0, G + 1.48, 0]} rotation={[0, Math.PI / 4, 0]} />
      <mesh geometry={cylGeo(0.32, 0.32, 0.26, 12)} material={live ? m.orange : m.copper} position={[0, G + 1.94, 0]} />
      {/* outlet pipe */}
      <mesh geometry={boxGeo(0.3, 0.26, 0.9)} material={m.copper} position={[0, G + 0.5, 0.86]} />
      {[0, 1, 2].map((i) => (
        <mesh key={i} geometry={boxGeo(0.84, 0.08, 0.06)} material={m.steelLight} position={[0, G + 0.5 + i * 0.2, 0.52]} />
      ))}
    </group>
  );
}

function LokiStore({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.9, 0.24, 1.5)} material={m.hullDark} position={[0, G + 0.12, 0]} />
      <mesh geometry={boxGeo(1.7, 0.36, 1.2)} material={m.steel} position={[0, G + 0.42, 0]} />
      {[0, 1, 2, 3].map((i) => (
        <group key={i} position={[0, G + 0.86 + i * 0.34, 0]}>
          <mesh geometry={boxGeo(1.56 - i * 0.08, 0.26, 1.08)} material={i % 2 === 0 ? m.hull : m.elevated} />
          <mesh geometry={boxGeo(0.4, 0.07, 0.05)} material={live && i === 2 ? m.orange : m.steelLight} position={[-0.4, 0.02, 0.56]} />
        </group>
      ))}
      <mesh geometry={boxGeo(0.5, 0.46, 0.12)} material={m.darkGlass} position={[0.4, G + 0.86, 0.58]} />
      <mesh geometry={boxGeo(0.06, 0.5, 0.4)} material={m.copper} position={[-0.86, G + 0.5, 0.86]} />
    </group>
  );
}

function AlertSiren({ state, reduced, clock }: NodeVisualProps) {
  const m = getMaterials();
  const live = liveOf(state);
  const horn = useRef<THREE.Group>(null);
  useFrame(() => {
    if (horn.current) horn.current.rotation.y = state === 'error' && !reduced ? Math.sin(clock.current * 4) * 0.25 : reduced ? 0.2 : Math.sin(clock.current * 1.5) * 0.1;
  });
  return (
    <group>
      <mesh geometry={boxGeo(1.9, 0.24, 1.5)} material={m.hullDark} position={[0, G + 0.12, 0]} />
      <mesh geometry={boxGeo(1.0, 0.5, 1.0)} material={m.hull} position={[0, G + 0.5, 0]} />
      <mesh geometry={cylGeo(0.16, 0.2, 1.2, 10)} material={m.steel} position={[0, G + 1.3, 0]} />
      <group ref={horn} position={[0, G + 2.0, 0]}>
        <mesh geometry={cylGeo(0.52, 0.2, 0.9, 14)} material={m.steelLight} position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]} />
        <mesh geometry={cylGeo(0.56, 0.56, 0.1, 14)} material={state === 'error' ? m.orange : live ? m.copper : m.steel} position={[0, 0.2, 0.46]} rotation={[Math.PI / 2, 0, 0]} />
      </group>
      <mesh geometry={sphereGeo(0.16, 10)} material={state === 'error' ? m.orange : m.copper} position={[0, G + 2.72, 0]} />
      <mesh geometry={boxGeo(0.12, 0.12, 0.9)} material={m.steelLight} position={[0.7, G + 0.56, 0.3]} />
    </group>
  );
}

/* ------------------------- Incident response ------------------------- */

function IncidentIntake({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.8, 0.22, 1.4)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(1.5, 0.7, 1.1)} material={m.hull} position={[0, G + 0.57, 0]} />
      <mesh geometry={boxGeo(1.3, 0.14, 0.9)} material={live ? m.steel : m.elevated} position={[0, G + 0.95, 0]} />
      <mesh geometry={boxGeo(1.5, 0.1, 0.3)} material={m.steel} position={[0, G + 0.86, -0.62]} rotation={[-0.5, 0, 0]} />
      {/* incident card */}
      <mesh geometry={boxGeo(0.72, 0.5, 0.08)} material={live ? m.orange : m.ivoryLit} position={[0.1, G + 1.16, 0.1]} rotation={[-0.3, 0, 0]} />
      <mesh geometry={boxGeo(0.44, 0.08, 0.05)} material={m.hullDark} position={[-0.04, G + 1.2, 0.2]} rotation={[-0.3, 0, 0]} />
      <mesh geometry={coneGeo(0.14, 0.3, 4)} material={live ? m.orange : m.copper} position={[0.34, G + 1.2, 0.36]} rotation={[Math.PI / 2, 0, 0]} />
    </group>
  );
}

function EvidenceLocker({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.8, 0.22, 1.4)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(1.5, 1.7, 1.0)} material={m.hull} position={[0, G + 1.07, 0]} />
      <mesh geometry={boxGeo(1.06, 1.3, 0.08)} material={m.darkGlass} position={[0, G + 1.14, 0.51]} />
      {[0, 1, 2].map((i) => (
        <group key={i} position={[0, G + 0.74 + i * 0.4, 0.58]}>
          <mesh geometry={boxGeo(1.0, 0.08, 0.2)} material={m.steel} />
          <mesh geometry={boxGeo(0.3, 0.2, 0.16)} material={live && i === 1 ? m.orange : m.steelLight} position={[-0.28, 0.12, 0]} />
          <mesh geometry={boxGeo(0.24, 0.16, 0.14)} material={m.copper} position={[0.08, 0.1, 0]} />
        </group>
      ))}
      <mesh geometry={boxGeo(1.56, 0.12, 1.06)} material={m.steel} position={[0, G + 1.96, 0]} />
    </group>
  );
}

function MetricsBoard({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.8, 0.22, 1.4)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(1.6, 1.45, 0.14)} material={m.hull} position={[0, G + 1.3, -0.1]} />
      <mesh geometry={boxGeo(1.38, 1.2, 0.06)} material={m.darkGlass} position={[0, G + 1.3, 0.02]} />
      {[0.42, 0.9, 0.6, 1.05].map((h, i) => (
        <mesh key={i} geometry={boxGeo(0.2, 1, 0.05)} material={i === 3 ? (live ? m.orange : m.copper) : m.steelLight} position={[-0.46 + i * 0.3, G + 0.72 + h * 0.4, 0.07]} scale={[1, h, 1]} />
      ))}
      {/* magnifier ring */}
      <mesh geometry={cylGeo(0.28, 0.28, 0.07, 18)} material={live ? m.orange : m.steelLight} position={[0.52, G + 2.14, 0.1]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={cylGeo(0.2, 0.2, 0.09, 18)} material={m.hullDark} position={[0.52, G + 2.14, 0.13]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={boxGeo(0.08, 0.44, 0.08)} material={m.steel} position={[0.76, G + 1.9, 0.08]} rotation={[0, 0, Math.PI / 4]} />
    </group>
  );
}

function LogAnalysisBoard({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.8, 0.22, 1.4)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(0.28, 0.8, 0.28)} material={m.steel} position={[-0.55, G + 0.62, -0.3]} />
      <mesh geometry={boxGeo(0.28, 0.8, 0.28)} material={m.steel} position={[0.55, G + 0.62, -0.3]} />
      <mesh geometry={boxGeo(1.8, 1.5, 0.16)} material={m.hull} position={[0, G + 1.6, -0.2]} />
      <mesh geometry={boxGeo(1.56, 1.26, 0.06)} material={m.darkGlass} position={[0, G + 1.6, -0.1]} />
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} geometry={boxGeo(0.5 + ((i * 47) % 5) * 0.12, 0.09, 0.04)} material={i === 2 ? (live ? m.orange : m.copper) : i === 4 ? m.elevated : m.steelLight} position={[-0.18 + ((i * 13) % 3) * 0.08, G + 2.06 - i * 0.24, -0.05]} />
      ))}
      <mesh geometry={boxGeo(1.84, 0.1, 0.3)} material={m.steel} position={[0, G + 2.42, -0.2]} />
    </group>
  );
}

function AiInvestigation({ state, reduced, clock }: NodeVisualProps) {
  const m = getMaterials();
  const live = liveOf(state);
  const core = useRef<THREE.Mesh>(null);
  useFrame(() => {
    if (core.current) {
      core.current.rotation.y = reduced ? 0.5 : clock.current * 0.5;
      core.current.scale.setScalar(state === 'active' && !reduced ? 1 + 0.05 * Math.sin(clock.current * 4) : 1);
    }
  });
  return (
    <group>
      <mesh geometry={cylGeo(1.0, 1.15, 0.24, 6)} material={m.hullDark} position={[0, G + 0.12, 0]} />
      <mesh geometry={boxGeo(1.3, 0.5, 1.3)} material={m.hull} position={[0, G + 0.49, 0]} />
      <mesh geometry={boxGeo(1.04, 0.9, 1.04)} material={m.elevated} position={[0, G + 1.19, 0]} />
      {[0, 1, 2].map((row) =>
        [0, 1, 2].map((col) => (
          <mesh
            key={`${row}-${col}`}
            geometry={sphereGeo(0.09, 8)}
            material={(row + col) % 2 === 0 && live ? m.orange : m.steelLight}
            position={[-0.3 + col * 0.3, G + 1.74, -0.3 + row * 0.3]}
          />
        )),
      )}
      <mesh ref={core} geometry={cylGeo(0.3, 0.34, 0.42, 6)} material={live ? m.orange : m.copper} position={[0, G + 2.08, 0]} />
      <mesh geometry={coneGeo(0.2, 0.38, 4)} material={live ? m.orange : m.copper} position={[0, G + 2.48, 0]} rotation={[0, Math.PI / 4, 0]} />
      {[-0.74, 0.74].map((x) => (
        <mesh key={x} geometry={boxGeo(0.12, 0.8, 0.12)} material={m.steel} position={[x, G + 0.9, -0.6]} />
      ))}
    </group>
  );
}

function ReportBoard({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.8, 0.22, 1.4)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(0.3, 0.6, 0.3)} material={m.steel} position={[-0.45, G + 0.5, -0.1]} />
      <mesh geometry={boxGeo(0.3, 0.6, 0.3)} material={m.steel} position={[0.45, G + 0.5, -0.1]} />
      <mesh geometry={boxGeo(1.5, 1.8, 0.14)} material={m.ivory} position={[0, G + 1.66, -0.15]} />
      <mesh geometry={boxGeo(1.54, 0.24, 0.2)} material={m.steel} position={[0, G + 2.5, -0.15]} />
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} geometry={boxGeo(0.9 - (i % 2) * 0.25, 0.08, 0.05)} material={i === 0 ? m.hullDark : m.steel} position={[-0.16, G + 2.1 - i * 0.25, -0.06]} />
      ))}
      <mesh geometry={boxGeo(0.42, 0.3, 0.1)} material={live ? m.orange : m.copper} position={[0.36, G + 0.86, 0.02]} />
    </group>
  );
}

function ApprovalGate({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={boxGeo(1.9, 0.22, 1.5)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(0.3, 1.9, 0.3)} material={m.hull} position={[-0.75, G + 1.06, 0]} />
      <mesh geometry={boxGeo(0.3, 1.9, 0.3)} material={m.hull} position={[0.75, G + 1.06, 0]} />
      <mesh geometry={boxGeo(1.9, 0.3, 0.42)} material={m.steel} position={[0, G + 2.06, 0]} />
      <mesh geometry={boxGeo(1.16, 0.12, 0.14)} material={live ? m.orange : m.copper} position={[0, G + 1.84, 0]} />
      <mesh geometry={boxGeo(0.56, 0.72, 0.5)} material={m.elevated} position={[0, G + 0.6, 0.42]} />
      <mesh geometry={cylGeo(0.14, 0.18, 0.24, 10)} material={state === 'warn' ? m.orange : live ? m.ivoryLit : m.copper} position={[0, G + 1.05, 0.42]} />
      <mesh geometry={boxGeo(0.07, 0.36, 0.07)} material={m.steelLight} position={[0, G + 1.24, 0.42]} />
      <mesh geometry={boxGeo(0.16, 0.16, 0.16)} material={m.orange} position={[0, G + 1.44, 0.42]} />
    </group>
  );
}

function RecoveryPad({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = liveOf(state);
  return (
    <group>
      <mesh geometry={cylGeo(1.0, 1.1, 0.22, 6)} material={m.hullDark} position={[0, G + 0.11, 0]} />
      <mesh geometry={boxGeo(1.6, 0.22, 1.3)} material={m.steel} position={[0, G + 0.36, 0]} />
      {[-0.52, 0, 0.52].map((x, i) => (
        <group key={x} position={[x, 0, 0.1]}>
          <mesh geometry={boxGeo(0.3, 1.1 - i * 0.2, 0.36)} material={i === 1 ? m.elevated : m.hull} position={[0, G + 0.5 + (1.1 - i * 0.2) / 2, 0]} />
          <mesh geometry={boxGeo(0.2, 0.08, 0.05)} material={live ? m.orange : m.copper} position={[0, G + 1.02 - i * 0.2, 0.2]} />
        </group>
      ))}
      <mesh geometry={cylGeo(0.06, 0.06, 0.9, 6)} material={m.steel} position={[0.72, G + 1.2, -0.4]} />
      <mesh geometry={cylGeo(0.34, 0.34, 0.08, 18)} material={live ? m.orange : m.steelLight} position={[0.72, G + 1.72, -0.4]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={boxGeo(0.3, 0.3, 0.06)} material={live ? m.orange : m.steelLight} position={[0.72, G + 1.72, -0.35]} />
    </group>
  );
}

export default function NexusNodeRenderer(props: NodeVisualProps) {
  const { node, state } = props;
  switch (node.id) {
    case 'user':
      return <UserTraffic state={state} />;
    case 'ingress':
      return <IngressProxy state={state} />;
    case 'frontend':
      return <FrontendApp state={state} />;
    case 'backend':
      return <BackendService state={state} />;
    case 'redis':
      return <RedisCache state={state} />;
    case 'postgres':
      return <PostgresDb state={state} />;
    case 'docker':
      return <DockerImages state={state} />;
    case 'k8s':
      return <K8sCluster state={state} />;
    case 'pods':
      return <PodsWorkloads state={state} />;
    case 'github':
      return <GitHubRepo state={state} />;
    case 'actions':
      return <ActionsBuild {...props} />;
    case 'registry':
      return <RegistryVault state={state} />;
    case 'deploy':
      return <DeployStage state={state} />;
    case 'node_exporter':
      return <NodeExporterMeter state={state} />;
    case 'prometheus':
      return <PrometheusServer state={state} />;
    case 'app_metrics':
      return <AppMetricsBox state={state} />;
    case 'grafana':
      return <GrafanaBoard state={state} />;
    case 'promtail':
      return <PromtailShipper state={state} />;
    case 'loki':
      return <LokiStore state={state} />;
    case 'alertmanager':
      return <AlertSiren {...props} />;
    case 'intake':
      return <IncidentIntake state={state} />;
    case 'evidence':
      return <EvidenceLocker state={state} />;
    case 'metrics_a':
      return <MetricsBoard state={state} />;
    case 'log_a':
      return <LogAnalysisBoard state={state} />;
    case 'ai':
      return <AiInvestigation {...props} />;
    case 'report':
      return <ReportBoard state={state} />;
    case 'approval':
      return <ApprovalGate state={state} />;
    case 'recovery':
      return <RecoveryPad state={state} />;
    default:
      return null;
  }
}
