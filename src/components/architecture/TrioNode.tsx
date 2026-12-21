'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { boxGeo, coneGeo, cylGeo, getMaterials, sphereGeo } from '@/components/3d/kit/materials';
import type { NodeVisualProps } from './ArchitectureScene';

const G = 0.34;

function Workstation({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = state === 'active' || state === 'done';
  return (
    <group>
      {/* desk */}
      <mesh geometry={boxGeo(1.9, 0.12, 1.0)} material={m.elevated} position={[0, G + 0.88, 0.1]} />
      {[[-0.82, 0.42], [0.82, 0.42], [-0.82, -0.22], [0.82, -0.22]].map(([x, z], i) => (
        <mesh key={i} geometry={boxGeo(0.12, 0.86, 0.12)} material={m.steel} position={[x, G + 0.43, z]} />
      ))}
      {/* monitor */}
      <mesh geometry={boxGeo(0.16, 0.34, 0.16)} material={m.steel} position={[0, G + 1.1, 0.02]} />
      <mesh geometry={boxGeo(1.14, 0.72, 0.1)} material={m.hullDark} position={[0, G + 1.62, 0]} />
      <mesh geometry={boxGeo(0.98, 0.56, 0.04)} material={live ? m.orange : m.darkGlass} position={[0, G + 1.62, 0.06]} />
      {/* keyboard + tower */}
      <mesh geometry={boxGeo(0.8, 0.06, 0.32)} material={m.steelLight} position={[0, G + 0.97, 0.46]} />
      <mesh geometry={boxGeo(0.44, 0.86, 0.62)} material={m.hull} position={[0.72, G + 0.47, 0.15]} />
      <mesh geometry={boxGeo(0.2, 0.06, 0.04)} material={live ? m.orange : m.steelLight} position={[0.72, G + 0.72, 0.47]} />
    </group>
  );
}

function ChatTerminal({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = state === 'active' || state === 'done';
  return (
    <group>
      <mesh geometry={boxGeo(2.0, 0.52, 1.3)} material={m.hull} position={[0, G + 0.26, 0]} />
      <mesh geometry={boxGeo(1.86, 0.5, 0.18)} material={m.steel} position={[0, G + 1.28, -0.42]} />
      <mesh geometry={boxGeo(1.66, 1.16, 0.1)} material={m.darkGlass} position={[0, G + 1.28, -0.3]} />
      {/* chat bubbles */}
      <mesh geometry={boxGeo(0.92, 0.2, 0.08)} material={m.steelLight} position={[-0.24, G + 1.56, -0.22]} />
      <mesh geometry={boxGeo(0.8, 0.2, 0.08)} material={live ? m.orange : m.copper} position={[0.24, G + 1.26, -0.22]} />
      <mesh geometry={boxGeo(1.0, 0.2, 0.08)} material={m.steelLight} position={[-0.2, G + 0.96, -0.22]} />
      {/* input bar */}
      <mesh geometry={boxGeo(1.5, 0.14, 0.2)} material={m.elevated} position={[0, G + 0.82, 0.32]} />
      <mesh geometry={boxGeo(0.26, 0.08, 0.24)} material={live ? m.orange : m.steel} position={[0.56, G + 0.84, 0.34]} />
      {/* speech marker */}
      <mesh geometry={cylGeo(0.28, 0.28, 0.1, 14)} material={live ? m.orange : m.steelLight} position={[-0.55, G + 2.0, -0.2]} rotation={[Math.PI / 2, 0, 0]} />
      <mesh geometry={coneGeo(0.12, 0.26, 4)} material={live ? m.orange : m.steelLight} position={[-0.8, G + 1.8, -0.2]} rotation={[0, 0, Math.PI / 2]} />
    </group>
  );
}

function FastApiGateway({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = state === 'active' || state === 'done';
  return (
    <group>
      <mesh geometry={boxGeo(2.9, 0.3, 1.7)} material={m.hull} position={[0, G + 0.15, 0]} />
      <mesh geometry={boxGeo(0.42, 2.2, 0.42)} material={m.hull} position={[-1.05, G + 1.4, 0]} />
      <mesh geometry={boxGeo(0.42, 2.2, 0.42)} material={m.hull} position={[1.05, G + 1.4, 0]} />
      <mesh geometry={boxGeo(2.7, 0.36, 0.56)} material={m.steel} position={[0, G + 2.55, 0]} />
      <mesh geometry={boxGeo(1.8, 0.13, 0.16)} material={live ? m.orange : m.steelLight} position={[0, G + 2.28, 0]} />
      <mesh geometry={coneGeo(0.2, 0.38, 4)} material={live ? m.orange : m.copper} position={[0, G + 2.98, 0]} rotation={[0, Math.PI / 4, 0]} />
      {/* route lines */}
      {[-0.7, 0, 0.7].map((x) => (
        <mesh key={x} geometry={boxGeo(0.08, 0.9, 0.08)} material={m.steelLight} position={[x, G + 0.85, 0.62]} />
      ))}
    </group>
  );
}

function OrchestratorCore({ state, reduced, clock }: NodeVisualProps) {
  const m = getMaterials();
  const ring = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const live = state === 'active' || state === 'done';
  const pulse = useMemo(() => ({ v: 0 }), []);
  useFrame((_, delta) => {
    if (ring.current) ring.current.rotation.y = reduced ? 0.4 : ring.current.rotation.y + delta * (state === 'active' ? 0.9 : 0.35);
    if (core.current) {
      pulse.v = state === 'active' ? 1 + (reduced ? 0 : 0.06 * Math.sin(clock.current * 4)) : 1;
      core.current.scale.setScalar(pulse.v);
      core.current.position.y = G + 1.5 + (reduced ? 0 : 0.06 * Math.sin(clock.current * 1.6));
    }
  });
  return (
    <group>
      <mesh geometry={cylGeo(1.25, 1.45, 0.34, 8)} material={m.hull} position={[0, G + 0.17, 0]} />
      <mesh geometry={cylGeo(0.95, 1.12, 0.26, 8)} material={m.steel} position={[0, G + 0.47, 0]} />
      <mesh geometry={cylGeo(0.56, 0.72, 0.34, 8)} material={m.elevated} position={[0, G + 0.77, 0]} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const a = (i * Math.PI) / 3;
        return (
          <mesh
            key={i}
            geometry={boxGeo(0.16, 1.3, 0.16)}
            material={m.steelLight}
            position={[Math.cos(a) * 1.35, G + 0.9, Math.sin(a) * 1.35]}
          />
        );
      })}
      <mesh ref={core} geometry={sphereGeo(0.46, 16)} material={live ? m.orange : m.copper} position={[0, G + 1.5, 0]} />
      <group ref={ring} position={[0, G + 1.5, 0]}>
        <mesh geometry={cylGeo(1.12, 1.12, 0.06, 24)} material={m.steelLight} position={[0, 0, 0]} />
        {[0, 1, 2].map((i) => {
          const a = (i * 2 * Math.PI) / 3;
          return (
            <mesh key={i} geometry={sphereGeo(0.16, 10)} material={live ? m.orange : m.steelLight} position={[Math.cos(a) * 1.12, 0.16, Math.sin(a) * 1.12]} />
          );
        })}
        <mesh geometry={boxGeo(0.34, 0.5, 0.16)} material={m.hull} position={[0, 0.3, 1.12]} />
      </group>
    </group>
  );
}

function OllamaServer({ state, reduced, clock }: NodeVisualProps) {
  const m = getMaterials();
  const fan = useRef<THREE.Group>(null);
  const live = state === 'active' || state === 'done';
  useFrame((_, delta) => {
    if (fan.current) fan.current.rotation.y = reduced ? 0.3 : fan.current.rotation.y + delta * (state === 'active' ? 3.2 : 0.8);
  });
  return (
    <group>
      <mesh geometry={boxGeo(1.95, 2.3, 1.55)} material={m.hull} position={[0, G + 1.15, 0]} />
      <mesh geometry={boxGeo(1.9, 0.14, 1.6)} material={m.steel} position={[0, G + 2.36, 0]} />
      <mesh geometry={boxGeo(1.54, 1.74, 0.08)} material={m.darkGlass} position={[0, G + 1.16, 0.79]} />
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} geometry={boxGeo(1.3, 0.2, 0.09)} material={i === 1 ? m.steel : m.steelLight} position={[0, G + 0.5 + i * 0.42, 0.84]} />
      ))}
      <mesh geometry={boxGeo(0.94, 0.07, 0.06)} material={live ? m.orange : m.steelLight} position={[0, G + 1.9, 0.87]} />
      <mesh geometry={boxGeo(0.3, 0.1, 0.06)} material={live ? m.orange : m.copper} position={[0.5, G + 0.72, 0.87]} />
      {/* top cooling fan */}
      <mesh geometry={cylGeo(0.44, 0.44, 0.16, 16)} material={m.hullDark} position={[0, G + 2.5, 0]} />
      <group ref={fan} position={[0, G + 2.6, 0]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} geometry={boxGeo(0.62, 0.04, 0.12)} material={m.steelLight} rotation={[0, (i * Math.PI) / 2, 0]} />
        ))}
        <mesh geometry={cylGeo(0.09, 0.09, 0.07, 10)} material={m.steel} />
      </group>
      {/* exhaust stacks */}
      {[-0.62, 0.62].map((x) => (
        <mesh key={x} geometry={boxGeo(0.34, 0.5, 0.34)} material={m.steel} position={[x, G + 2.65, -0.5]} />
      ))}
    </group>
  );
}

function QwenModelNode({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = state === 'active' || state === 'done';
  return (
    <group>
      <mesh geometry={boxGeo(1.8, 0.36, 1.6)} material={m.hull} position={[0, G + 0.18, 0]} />
      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          geometry={boxGeo(1.46 - i * 0.1, 0.22, 1.26 - i * 0.08)}
          material={i % 2 === 0 ? m.steel : m.steelLight}
          position={[0, G + 0.5 + i * 0.32, 0]}
        />
      ))}
      <mesh geometry={boxGeo(1.5, 0.14, 1.3)} material={m.hullDark} position={[0, G + 1.82, 0]} />
      <mesh geometry={boxGeo(0.74, 0.62, 0.1)} material={live ? m.orange : m.copper} position={[0, G + 1.1, 0.66]} />
      <mesh geometry={boxGeo(0.2, 0.12, 0.08)} material={m.ivoryLit} position={[-0.78, G + 0.34, 0.82]} />
      <mesh geometry={boxGeo(0.1, 0.5, 0.1)} material={m.steel} position={[0.6, G + 2.1, -0.45]} />
      <mesh geometry={boxGeo(0.8, 0.06, 0.08)} material={m.copper} position={[-0.3, G + 0.62, -0.72]} />
    </group>
  );
}

function MemoryModule({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = state === 'active' || state === 'done';
  return (
    <group>
      <mesh geometry={boxGeo(2.5, 0.26, 1.5)} material={m.hullDark} position={[0, G + 0.13, 0]} />
      {[-0.76, 0, 0.76].map((x, i) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh geometry={cylGeo(0.42, 0.42, 1.16, 14)} material={i === 1 ? m.steel : m.hull} position={[0, G + 0.82, 0]} />
          <mesh geometry={cylGeo(0.46, 0.46, 0.1, 14)} material={m.steel} position={[0, G + 1.45, 0]} />
          <mesh geometry={cylGeo(0.18, 0.18, 0.08, 10)} material={live ? m.orange : m.steelLight} position={[0, G + 1.53, 0]} />
          <mesh geometry={boxGeo(0.56, 0.06, 0.05)} material={live ? m.orange : m.steelLight} position={[0, G + 0.9, 0.43]} />
        </group>
      ))}
      <mesh geometry={boxGeo(2.2, 0.08, 0.12)} material={m.copper} position={[0, G + 0.3, 0.66]} />
      <mesh geometry={boxGeo(0.5, 0.42, 0.08)} material={m.steelLight} position={[0, G + 0.6, -0.76]} />
    </group>
  );
}

function ToolModules({ state }: { state: NodeVisualProps['state'] }) {
  const m = getMaterials();
  const live = state === 'active' || state === 'done';
  return (
    <group>
      <mesh geometry={boxGeo(2.6, 0.22, 1.5)} material={m.steel} position={[0, G + 0.11, 0]} />
      {[-0.86, 0, 0.86].map((x, i) => (
        <group key={x} position={[x, 0, 0]}>
          <mesh geometry={boxGeo(0.68, 0.86, 0.9)} material={i === 1 ? m.elevated : m.hull} position={[0, G + 0.65, 0]} />
          <mesh geometry={boxGeo(0.48, 0.2, 0.05)} material={m.darkGlass} position={[0, G + 0.72, 0.46]} />
          <mesh geometry={boxGeo(0.12, 0.8, 0.12)} material={m.steelLight} position={[0.16, G + 1.5, 0]} />
          <mesh geometry={boxGeo(0.42, 0.12, 0.12)} material={m.steelLight} position={[-0.02, G + 1.86, 0]} />
          <mesh geometry={boxGeo(0.2, 0.2, 0.24)} material={live ? m.orange : m.copper} position={[-0.26, G + 1.8, 0]} />
          <mesh geometry={boxGeo(0.1, 0.5, 0.1)} material={m.steel} position={[-0.28, G + 1.5, 0]} />
        </group>
      ))}
    </group>
  );
}

function StreamingPathway({ state, reduced, clock }: NodeVisualProps) {
  const m = getMaterials();
  const live = state === 'active' || state === 'done';
  const packets = useRef<(THREE.Mesh | null)[]>([]);
  useFrame(() => {
    packets.current.forEach((mesh, i) => {
      if (!mesh) return;
      const t = clock.current;
      const u = reduced ? (i === 0 ? 0.35 : 0.7) : ((t * 0.4 + i * 0.5) % 1);
      mesh.position.x = -1.05 + u * 2.1;
      mesh.position.y = G + 0.82;
    });
  });
  return (
    <group>
      <mesh geometry={boxGeo(2.7, 0.2, 1.4)} material={m.hullDark} position={[0, G + 0.1, 0]} />
      <mesh geometry={boxGeo(2.5, 0.12, 0.56)} material={m.steel} position={[0, G + 0.44, 0]} />
      {[-1.0, 0, 1.0].map((x) => (
        <mesh key={x} geometry={boxGeo(0.16, 0.56, 0.16)} material={m.steelLight} position={[x, G + 0.62, 0.4]} />
      ))}
      {/* direction chevrons along the rail */}
      {[-0.6, 0, 0.6].map((x) => (
        <mesh key={x} geometry={coneGeo(0.14, 0.3, 4)} material={live ? m.orange : m.copper} position={[x, G + 0.6, -0.34]} rotation={[0, 0, -Math.PI / 2]} />
      ))}
      {[0, 1].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            packets.current[i] = el;
          }}
          geometry={sphereGeo(0.11, 10)}
          material={live ? m.orange : m.steelLight}
          position={[-1 + i, G + 0.82, 0]}
        />
      ))}
      <mesh geometry={boxGeo(0.16, 0.14, 2.0)} material={m.copper} position={[1.2, G + 0.2, 0.0]} />
    </group>
  );
}

export default function TrioNodeRenderer(props: NodeVisualProps) {
  switch (props.node.id) {
    case 'workstation':
      return <Workstation state={props.state} />;
    case 'chat':
      return <ChatTerminal state={props.state} />;
    case 'fastapi':
      return <FastApiGateway state={props.state} />;
    case 'orchestrator':
      return <OrchestratorCore {...props} />;
    case 'ollama':
      return <OllamaServer {...props} />;
    case 'qwen':
      return <QwenModelNode state={props.state} />;
    case 'memory':
      return <MemoryModule state={props.state} />;
    case 'tools':
      return <ToolModules state={props.state} />;
    case 'stream':
      return <StreamingPathway {...props} />;
    default:
      return null;
  }
}
