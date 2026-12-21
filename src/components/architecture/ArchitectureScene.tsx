'use client';

import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { boxGeo, getMaterials, sphereGeo } from '@/components/3d/kit/materials';
import { Pad, type Clock } from '@/components/3d/kit/Parts';
import { useSceneState } from '@/components/3d/kit/IsoCanvas';
import {
  EDGE_COLORS,
  STATE_COLORS,
  type ArchConnection,
  type ArchNode,
  type EdgeState,
  type NodeState,
  type ProjectConfig,
  type Scenario,
  type Vec3,
} from '@/lib/architecture/types';

export type NodeVisualProps = {
  node: ArchNode;
  state: NodeState;
  selected: boolean;
  hovered: boolean;
  compact: boolean;
  reduced: boolean;
  clock: Clock;
};

export type GroundVisualProps = {
  compact: boolean;
  reduced: boolean;
  clock: Clock;
  activeLayer: string | null;
};

type SceneProps = {
  config: ProjectConfig;
  scenario: Scenario;
  stepIndex: number;
  layer: string | null;
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (id: string | null) => void;
  onHover: (id: string | null) => void;
  nodeStates: Record<string, NodeState>;
  edgeStates: Record<string, EdgeState>;
  NodeRenderer: ComponentType<NodeVisualProps>;
  GroundRenderer?: ComponentType<GroundVisualProps>;
};

/* ------------------------------------------------------------------ */
/* Shared status light + halo                                          */
/* ------------------------------------------------------------------ */

export function StatusBeacon({
  position,
  state,
  clock,
  reduced,
  radius = 0.16,
}: {
  position: Vec3;
  state: NodeState;
  clock: Clock;
  reduced: boolean;
  radius?: number;
}) {
  const mat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: STATE_COLORS.idle, toneMapped: false }),
    [],
  );
  useFrame(() => {
    const base = new THREE.Color(STATE_COLORS[state]);
    const t = clock.current;
    const live = state === 'active' || state === 'error' || state === 'warn';
    const p = reduced || !live ? 1 : 0.62 + 0.38 * Math.abs(Math.sin(t * (state === 'error' ? 5.2 : 3.1)));
    mat.color.copy(base).multiplyScalar(p);
  });
  return <mesh geometry={sphereGeo(radius, 12)} material={mat} position={position} />;
}

function Halo({
  radius,
  state,
  selected,
  clock,
  reduced,
}: {
  radius: number;
  state: NodeState;
  selected: boolean;
  clock: Clock;
  reduced: boolean;
}) {
  const ref = useRef<THREE.Mesh>(null);
  const geo = useMemo(() => new THREE.TorusGeometry(radius, 0.055, 6, 44), [radius]);
  const mat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#FF8655', transparent: true, opacity: 0.6, toneMapped: false, depthWrite: false }),
    [],
  );
  useEffect(() => () => geo.dispose(), [geo]);
  useEffect(() => () => mat.dispose(), [mat]);
  const color = selected ? '#F2F0E9' : STATE_COLORS[state];
  useFrame(() => {
    if (ref.current) {
      const t = clock.current;
      const pulse = reduced ? 1 : state === 'error' ? 1 + 0.05 * Math.sin(t * 6) : 1 + 0.03 * Math.sin(t * 2.4);
      ref.current.scale.setScalar(pulse);
    }
    mat.opacity = selected ? (reduced ? 0.85 : 0.65 + 0.2 * Math.sin(clock.current * 3)) : reduced ? 0.55 : 0.4 + 0.2 * Math.sin(clock.current * 2.4);
  });
  return (
    <mesh ref={ref} geometry={geo} material={mat} position={[0, 0.16, 0]} rotation={[Math.PI / 2, 0, 0]} />
  );
}

/* ------------------------------------------------------------------ */
/* Connection path                                                     */
/* ------------------------------------------------------------------ */

function buildCurve(conn: ArchConnection, a: ArchNode, b: ArchNode) {
  const portY = conn.portY ?? 1.7;
  const start = new THREE.Vector3(a.position[0], portY, a.position[1]);
  const end = new THREE.Vector3(b.position[0], portY, b.position[1]);
  const pts: THREE.Vector3[] = [start];
  if (conn.via && conn.via.length > 0) {
    conn.via.forEach((p) => pts.push(new THREE.Vector3(p[0], p[1], p[2])));
  } else {
    const lift = conn.lift ?? 0.7;
    const bend = conn.bend ?? 0;
    const dx = end.x - start.x;
    const dz = end.z - start.z;
    const len = Math.hypot(dx, dz) || 1;
    const px = -dz / len;
    const pz = dx / len;
    const q1 = new THREE.Vector3(
      start.x + dx * 0.33 + px * bend,
      portY + lift,
      start.z + dz * 0.33 + pz * bend,
    );
    const q2 = new THREE.Vector3(
      start.x + dx * 0.67 + px * bend,
      portY + lift,
      start.z + dz * 0.67 + pz * bend,
    );
    pts.push(q1, q2);
  }
  pts.push(end);
  return new THREE.CatmullRomCurve3(pts, false, 'catmullrom', 0.4);
}

function ConnectionPath({
  conn,
  from,
  to,
  state,
  clock,
  reduced,
}: {
  conn: ArchConnection;
  from: ArchNode;
  to: ArchNode;
  state: EdgeState;
  clock: Clock;
  reduced: boolean;
}) {
  const curve = useMemo(() => buildCurve(conn, from, to), [conn, from, to]);
  const tube = useMemo(() => new THREE.TubeGeometry(curve, 44, 0.05, 5, false), [curve]);
  const mat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: EDGE_COLORS.idle, transparent: true, opacity: 0.5, toneMapped: false, depthWrite: false }),
    [],
  );
  const packetMats = useMemo(
    () =>
      [0, 1].map(
        () => new THREE.MeshBasicMaterial({ color: '#FF8655', transparent: true, opacity: 0, toneMapped: false }),
      ),
    [],
  );
  const arrows = useMemo(() => {
    const tip = curve.getPointAt(1);
    const tangent = curve.getTangentAt(1).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
    const pre = curve.getPointAt(0.97);
    return { tip, quaternion: q, pre };
  }, [curve]);
  const packets = useRef<(THREE.Mesh | null)[]>([]);
  const arrowMat = useMemo(
    () => new THREE.MeshBasicMaterial({ color: EDGE_COLORS.idle, transparent: true, opacity: 0.75, toneMapped: false }),
    [],
  );
  const arrowGeo = useMemo(() => new THREE.ConeGeometry(0.13, 0.34, 6), []);

  useEffect(
    () => () => {
      tube.dispose();
      mat.dispose();
      arrowMat.dispose();
      arrowGeo.dispose();
      packetMats.forEach((m) => m.dispose());
    },
    [tube, mat, arrowMat, arrowGeo, packetMats],
  );

  useFrame(() => {
    const color = new THREE.Color(EDGE_COLORS[state]);
    const live = state === 'active' || state === 'error';
    const t = clock.current;
    mat.color.copy(color);
    mat.opacity = live ? (reduced ? 0.8 : 0.66 + 0.18 * Math.sin(t * 5)) : state === 'done' ? 0.5 : 0.34;
    arrowMat.color.copy(color);
    arrowMat.opacity = live ? 1 : 0.7;
    packetMats.forEach((pm, i) => {
      const mesh = packets.current[i];
      if (!mesh) return;
      if (!live) {
        pm.opacity = 0;
        return;
      }
      pm.color.copy(state === 'error' ? new THREE.Color('#FF6B52') : new THREE.Color('#FF8655'));
      pm.opacity = 0.95;
      const u = reduced ? (i === 0 ? 0.4 : 0.72) : (t * (state === 'error' ? 0.22 : 0.34) + i * 0.5) % 1;
      curve.getPointAt(Math.min(0.995, Math.max(0.005, u)), mesh.position);
      mesh.scale.setScalar(reduced ? 1 : 0.85 + 0.25 * Math.sin(t * 7 + i * 2));
    });
  });

  return (
    <group>
      <mesh geometry={tube} material={mat} />
      <mesh geometry={arrowGeo} material={arrowMat} position={arrows.tip} quaternion={arrows.quaternion} />
      {packetMats.map((pm, i) => (
        <mesh
          key={i}
          ref={(el) => {
            packets.current[i] = el;
          }}
          geometry={sphereGeo(0.115, 10)}
          material={pm}
        />
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* District floor                                                      */
/* ------------------------------------------------------------------ */

function DistrictFloor({
  center,
  size,
  label,
  tone = 'steel',
}: {
  center: [number, number];
  size: [number, number];
  label: string;
  tone?: 'steel' | 'copper' | 'ok' | 'error';
}) {
  const m = getMaterials();
  const edgeMat = useMemo(() => {
    const c = tone === 'copper' ? '#A56B4D' : tone === 'ok' ? '#8FB7A0' : tone === 'error' ? '#E0523C' : '#556067';
    return new THREE.MeshBasicMaterial({ color: c, toneMapped: false, transparent: true, opacity: 0.65 });
  }, [tone]);
  useEffect(() => () => edgeMat.dispose(), [edgeMat]);
  const w = size[0];
  const d = size[1];
  return (
    <group position={[center[0], 0, center[1]]}>
      <Pad size={size} />
      <mesh geometry={boxGeo(w - 0.5, 0.04, 0.07)} material={edgeMat} position={[0, 0.33, d / 2 - 0.28]} />
      <mesh geometry={boxGeo(w - 0.5, 0.04, 0.07)} material={edgeMat} position={[0, 0.33, -d / 2 + 0.28]} />
      <mesh geometry={boxGeo(0.07, 0.04, d - 0.56)} material={edgeMat} position={[w / 2 - 0.25, 0.33, 0]} />
      <mesh geometry={boxGeo(0.07, 0.04, d - 0.56)} material={edgeMat} position={[-w / 2 + 0.25, 0.33, 0]} />
      <mesh visible={false} name={label} />
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

export default function ArchitectureScene({
  config,
  scenario,
  stepIndex,
  layer,
  selectedId,
  onSelect,
  onHover,
  nodeStates,
  edgeStates,
  NodeRenderer,
  GroundRenderer,
}: SceneProps) {
  const { compact, reduced } = useSceneState();
  const clock = useRef<Clock>({ current: reduced ? 40 : 0 });
  const [hovered, setHovered] = useState<string | null>(null);
  const m = getMaterials();

  useFrame((_, delta) => {
    if (reduced) {
      clock.current.current = 40;
    } else {
      clock.current.current = Math.min(clock.current.current + delta, 500);
    }
  });

  const nodeMap = useMemo(() => {
    const map = new Map<string, ArchNode>();
    config.nodes.forEach((n) => map.set(n.id, n));
    return map;
  }, [config]);

  const visible = (n: ArchNode) => !layer || n.layer === layer;
  const step = scenario.steps[Math.min(stepIndex, scenario.steps.length - 1)];
  const activeNodes = new Set(step?.active ?? []);

  const base = config.base ?? { center: [0, 0], size: [26, 19] };

  return (
    <group>
      {/* base slab */}
      <mesh geometry={boxGeo(base.size[0], 0.16, base.size[1])} material={m.ground} position={[base.center[0], 0.02, base.center[1]]} />
      <mesh geometry={boxGeo(base.size[0], 0.05, 0.08)} material={m.steel} position={[base.center[0], 0.11, base.center[1] + base.size[1] / 2 - 0.1]} />
      <mesh geometry={boxGeo(base.size[0], 0.05, 0.08)} material={m.steel} position={[base.center[0], 0.11, base.center[1] - base.size[1] / 2 + 0.1]} />
      <mesh geometry={boxGeo(0.08, 0.05, base.size[1])} material={m.steel} position={[base.center[0] + base.size[0] / 2 - 0.1, 0.11, base.center[1]]} />
      <mesh geometry={boxGeo(0.08, 0.05, base.size[1])} material={m.steel} position={[base.center[0] - base.size[0] / 2 + 0.1, 0.11, base.center[1]]} />

      {/* district floors */}
      {config.districts.map((d) => (
        <DistrictFloor key={d.id} center={d.center} size={d.size} label={d.label} tone={d.tone} />
      ))}

      {GroundRenderer && (
        <GroundRenderer compact={compact} reduced={reduced} clock={clock.current} activeLayer={layer} />
      )}

      {/* connections */}
      {config.connections.map((c) => {
        const a = nodeMap.get(c.from);
        const b = nodeMap.get(c.to);
        if (!a || !b) return null;
        if (!visible(a) || !visible(b)) return null;
        return (
          <ConnectionPath
            key={c.id}
            conn={c}
            from={a}
            to={b}
            state={edgeStates[c.id] ?? 'idle'}
            clock={clock.current}
            reduced={reduced}
          />
        );
      })}

      {/* nodes */}
      {config.nodes.map((n) => {
        if (!visible(n)) return null;
        const state = nodeStates[n.id] ?? 'idle';
        const selected = selectedId === n.id;
        const isHovered = hovered === n.id;
        const hit = n.hit ?? [1.9, 2.2, 1.9];
        return (
          <group
            key={n.id}
            position={[n.position[0], 0, n.position[1]]}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(n.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHovered(n.id);
              onHover(n.id);
              if (typeof document !== 'undefined') document.body.style.cursor = 'pointer';
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              setHovered((prev) => (prev === n.id ? null : prev));
              onHover(null);
              if (typeof document !== 'undefined') document.body.style.cursor = '';
            }}
          >
            <NodeRenderer
              node={n}
              state={state}
              selected={selected}
              hovered={isHovered}
              compact={compact}
              reduced={reduced}
              clock={clock.current}
            />
            <mesh position={[0, hit[1] / 2 + 0.15, 0]} geometry={boxGeo(hit[0], hit[1], hit[2])}>
              <meshBasicMaterial transparent opacity={0} depthWrite={false} />
            </mesh>
            <StatusBeacon
              position={[0, Math.min(hit[1] + 0.55, 3.6), 0]}
              state={state}
              clock={clock.current}
              reduced={reduced}
            />
            {(selected || state === 'active' || state === 'error' || state === 'warn' || (state === 'ok' && activeNodes.has(n.id))) && (
              <Halo
                radius={n.haloRadius ?? 1.55}
                state={state}
                selected={selected}
                clock={clock.current}
                reduced={reduced}
              />
            )}
          </group>
        );
      })}
    </group>
  );
}
