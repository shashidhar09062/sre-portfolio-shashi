'use client';

import { useRef, type ReactNode } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import {
  Bridge,
  CloudPlatform,
  ContainerYard,
  Cooling,
  DataCentre,
  Gateway,
  K8sCluster,
  MonitorTower,
  Pipeline,
  PlatformBase,
  PowerUnit,
  SecurityGate,
  SignalPath,
  type Clock,
  type Vec3,
} from '../Parts';
import { useSceneState } from '../IsoCanvas';

export type InspectId =
  | 'datacentre'
  | 'kubernetes'
  | 'containers'
  | 'gateway'
  | 'observability'
  | 'pipeline'
  | 'powercooling'
  | 'cloud'
  | 'security';

const ROUTE_GATEWAY: Vec3[] = [
  [-6.0, 3.1, 4.3],
  [-4.4, 3.6, 3.7],
  [-1.8, 2.3, 2.3],
  [0.5, 1.5, 1.3],
];

const ROUTE_K8S: Vec3[] = [
  [5.9, 1.4, -2.0],
  [7.2, 2.1, -3.6],
  [9.0, 1.7, -5.2],
];

const ROUTE_CONTAINERS: Vec3[] = [
  [5.9, 1.2, 0.8],
  [7.4, 1.7, 1.8],
  [9.0, 1.3, 2.6],
];

const ROUTE_MONITOR: Vec3[] = [
  [10.0, 1.0, 1.2],
  [11.2, 1.9, 3.8],
  [12.2, 2.4, 6.2],
];

const ROUTE_PIPELINE: Vec3[] = [
  [2.2, 1.2, 1.4],
  [2.9, 1.7, 4.8],
  [2.2, 1.2, 7.0],
];

const ROUTE_CLOUD: Vec3[] = [
  [-8.4, 1.6, -4.6],
  [-6.0, 2.3, -3.6],
  [-3.8, 1.5, -2.5],
];

const ROUTE_NEXT: Vec3[] = [
  [5.6, 1.2, 8.8],
  [7.4, 0.9, 10.8],
  [8.8, 0.7, 13.4],
];

function Hotspot({
  id,
  onInspect,
  children,
}: {
  id: InspectId;
  onInspect: (id: InspectId | null) => void;
  children: ReactNode;
}) {
  return (
    <group
      onPointerOver={(e) => {
        e.stopPropagation();
        onInspect(id);
        if (typeof document !== 'undefined') document.body.style.cursor = 'pointer';
      }}
      onPointerOut={(e) => {
        e.stopPropagation();
        onInspect(null);
        if (typeof document !== 'undefined') document.body.style.cursor = '';
      }}
    >
      {children}
    </group>
  );
}

export default function HeroWorld({ onInspect }: { onInspect: (id: InspectId | null) => void }) {
  const { reduced, compact } = useSceneState();
  const clock = useRef<Clock>({ current: reduced ? 20 : 0 });
  const root = useRef<THREE.Group>(null);
  const { camera } = useThree();

  useFrame((_, delta) => {
    if (reduced) {
      clock.current.current = 20;
    } else {
      clock.current.current = Math.min(clock.current.current + delta, 400);
    }
    const t = clock.current.current;
    if (root.current) {
      root.current.position.y = reduced ? 0 : Math.sin(t * 0.35) * 0.05;
    }
    if (!reduced) {
      // camera reveal + subtle scroll-away transition
      const reveal = Math.min(1, Math.max(0, t / 2.6));
      const ease = 1 - Math.pow(1 - reveal, 3);
      const scroll =
        typeof window === 'undefined'
          ? 0
          : Math.min(1, Math.max(0, window.scrollY / Math.max(1, window.innerHeight)));
      const az = scroll * 0.42 + Math.sin(t * 0.12) * 0.018;
      const radius = 24 * Math.SQRT2;
      const cam = camera as THREE.OrthographicCamera;
      cam.position.set(
        Math.cos(Math.PI / 4 + az) * radius + (1 - ease) * 10,
        24 + (1 - ease) * 9 - scroll * 3.5,
        Math.sin(Math.PI / 4 + az) * radius - (1 - ease) * 8,
      );
      cam.lookAt(0, 1.4 - scroll * 0.8, 0);
    }
  });

  return (
    <group ref={root}>
      <group position={compact ? [0, 0, 0] : [4.0, 0, -4.0]}>
        {/* World base that powers on first */}
        <PlatformBase
          clock={clock.current}
          reduced={reduced}
          size={compact ? [30, 21] : [33, 23]}
          position={[1.5, 0, 0.9]}
        />

        {/* Central data centre */}
        <Hotspot id="datacentre" onInspect={onInspect}>
          <DataCentre position={[0.5, 0, -1.5]} clock={clock.current} reduced={reduced} />
        </Hotspot>

        {/* Cloud district */}
        {!compact && (
          <Hotspot id="cloud" onInspect={onInspect}>
            <CloudPlatform position={[-8.6, 0, -5.6]} clock={clock.current} reduced={reduced} delay={0.9} />
          </Hotspot>
        )}

        {/* Kubernetes cluster */}
        <Hotspot id="kubernetes" onInspect={onInspect}>
          <K8sCluster position={[11.4, 0, -6.8]} clock={clock.current} reduced={reduced} delay={1.1} />
        </Hotspot>

        {/* Container yard */}
        <Hotspot id="containers" onInspect={onInspect}>
          <ContainerYard position={[11.4, 0, 2.6]} clock={clock.current} reduced={reduced} delay={1.2} />
        </Hotspot>

        {/* Ingress gateway */}
        <Hotspot id="gateway" onInspect={onInspect}>
          <Gateway position={[-6.0, 0, 4.2]} clock={clock.current} reduced={reduced} delay={1.4} />
        </Hotspot>

        {/* Monitoring tower */}
        <Hotspot id="observability" onInspect={onInspect}>
          <MonitorTower position={[12.2, 0, 7.2]} clock={clock.current} reduced={reduced} delay={1.6} />
        </Hotspot>

        {/* Deployment pipeline */}
        <Hotspot id="pipeline" onInspect={onInspect}>
          <Pipeline position={[2.0, 0, 8.4]} clock={clock.current} reduced={reduced} delay={1.8} />
        </Hotspot>

        {/* Cooling + power */}
        <Hotspot id="powercooling" onInspect={onInspect}>
          <group>
            <Cooling position={[-7.6, 0, -2.4]} rotation={0.35} reduced={reduced} />
            <PowerUnit position={[-8.6, 0, 1.4]} clock={clock.current} reduced={reduced} />
          </group>
        </Hotspot>

        {/* Security gate */}
        {!compact && (
          <Hotspot id="security" onInspect={onInspect}>
            <SecurityGate position={[-6.6, 0, 7.4]} clock={clock.current} reduced={reduced} rotation={0.35} />
          </Hotspot>
        )}

        {/* Connected infrastructure bridges */}
        <Bridge position={[6.9, 0, -4.7]} length={2.9} rotation={0.95} height={0.95} />
        <Bridge position={[6.8, 0, 1.7]} length={2.6} rotation={-0.85} height={0.9} />
        <Bridge position={[-6.2, 0, -2.3]} length={2.0} rotation={0.05} height={0.85} />
        <Bridge position={[-6.5, 0, 0.8]} length={2.2} rotation={0.3} height={0.65} />

        {/* Signal paths */}
        <SignalPath points={ROUTE_GATEWAY} clock={clock.current} reduced={reduced} delay={2.4} packets={2} speed={0.32} />
        <SignalPath points={ROUTE_K8S} clock={clock.current} reduced={reduced} delay={2.7} packets={1} speed={0.36} />
        <SignalPath points={ROUTE_CONTAINERS} clock={clock.current} reduced={reduced} delay={2.9} packets={1} speed={0.32} />
        <SignalPath points={ROUTE_MONITOR} clock={clock.current} reduced={reduced} delay={3.1} packets={1} speed={0.28} />
        <SignalPath points={ROUTE_PIPELINE} clock={clock.current} reduced={reduced} delay={3.3} packets={1} speed={0.3} />
        {!compact && (
          <SignalPath points={ROUTE_CLOUD} clock={clock.current} reduced={reduced} delay={2.2} packets={1} speed={0.3} />
        )}
        {/* Leading signal toward the next section */}
        <SignalPath
          points={ROUTE_NEXT}
          clock={clock.current}
          reduced={reduced}
          delay={3.8}
          packets={1}
          speed={0.24}
          radius={0.13}
        />
      </group>
    </group>
  );
}
