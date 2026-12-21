'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  Gateway,
  LabelSprite,
  Pad,
  Rack,
  SignalPath,
  type Clock,
  type Vec3,
} from '../Parts';
import { useSceneState } from '../IsoCanvas';

const INBOUND: Vec3[] = [
  [-4.5, 1.9, 1.5],
  [-2.9, 2.6, 0.8],
  [-1.4, 3.4, 0.3],
  [0, 4.0, 0],
];

const OUTBOUND: Vec3[] = [
  [0, 4.0, 0],
  [1.4, 3.4, 0.3],
  [2.9, 2.6, 0.8],
  [4.5, 1.9, 1.5],
];

export default function ContactGateway() {
  const { reduced } = useSceneState();
  const clock = useRef<Clock>({ current: reduced ? 20 : 0 });

  useFrame((_, delta) => {
    if (reduced) clock.current.current = 20;
    else clock.current.current = Math.min(clock.current.current + delta, 400);
  });

  return (
    <group>
      {/* request + response racks */}
      <Pad position={[-4.6, 0, 1.0]} size={[2.8, 2.6]} accent />
      <Rack position={[-4.6, 0, 1.0]} scale={0.68} clock={clock.current} reduced={reduced} delay={0.5} seed={2} />
      <Pad position={[4.6, 0, 1.0]} size={[2.8, 2.6]} accent />
      <Rack position={[4.6, 0, 1.0]} scale={0.68} clock={clock.current} reduced={reduced} delay={0.65} seed={5} />

      {/* the 200 OK gateway */}
      <group scale={1.8} position={[0, 0, 0]}>
        <Gateway clock={clock.current} reduced={reduced} delay={0.4} />
      </group>

      {/* status plate */}
      <LabelSprite text="200 OK" position={[0, 6.2, 0]} accent scale={1.5} clock={clock.current} delay={0.9} />

      <SignalPath points={INBOUND} clock={clock.current} reduced={reduced} delay={1.1} packets={2} speed={0.4} radius={0.1} />
      <SignalPath points={OUTBOUND} clock={clock.current} reduced={reduced} delay={1.4} packets={2} speed={0.4} radius={0.1} />
    </group>
  );
}
