'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export type SceneState = {
  compact: boolean;
  reduced: boolean;
};

export const SceneStateContext = createContext<SceneState>({ compact: false, reduced: false });

export function useSceneState() {
  return useContext(SceneStateContext);
}

function CameraRig({
  fitWidth,
  fitHeight,
  compactFitWidth,
  compactFitHeight,
  lookY = 1.4,
  compact,
}: {
  fitWidth: number;
  fitHeight: number;
  compactFitWidth?: number;
  compactFitHeight?: number;
  lookY?: number;
  compact: boolean;
}) {
  const { camera, size } = useThree();

  useEffect(() => {
    const cam = camera as THREE.OrthographicCamera;
    const fw = compact && compactFitWidth ? compactFitWidth : fitWidth;
    const fh = compact && compactFitHeight ? compactFitHeight : fitHeight;
    const zoom = Math.min(size.width / fw, size.height / fh);
    cam.position.set(24, 24, 24);
    cam.lookAt(0, lookY, 0);
    cam.zoom = Math.max(zoom, 1);
    cam.near = 0.1;
    cam.far = 300;
    cam.updateProjectionMatrix();
  }, [camera, size.width, size.height, fitWidth, fitHeight, compactFitWidth, compactFitHeight, lookY, compact]);

  return null;
}

type IsoCanvasProps = {
  children: ReactNode;
  fitWidth: number;
  fitHeight: number;
  compactFitWidth?: number;
  compactFitHeight?: number;
  lookY?: number;
  reduced?: boolean;
  priority?: boolean;
  className?: string;
  ariaLabel: string;
  onPointerMissed?: () => void;
};

export default function IsoCanvas({
  children,
  fitWidth,
  fitHeight,
  compactFitWidth,
  compactFitHeight,
  lookY = 1.4,
  reduced: reducedProp = false,
  priority = false,
  className = '',
  ariaLabel,
  onPointerMissed,
}: IsoCanvasProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [supported, setSupported] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(priority);
  const [active, setActive] = useState(true);
  const [compact, setCompact] = useState(false);
  const [motionReduced, setMotionReduced] = useState(false);
  const reduced = reducedProp || motionReduced;

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setMotionReduced(mq.matches);
    update();
    if (mq.addEventListener) mq.addEventListener('change', update);
    else mq.addListener(update);
    return () => {
      if (mq.removeEventListener) mq.removeEventListener('change', update);
      else mq.removeListener(update);
    };
  }, []);

  useEffect(() => {
    try {
      const probe = document.createElement('canvas');
      const gl = probe.getContext('webgl2') || probe.getContext('webgl');
      setSupported(Boolean(gl));
      if (gl) {
        const ext = gl.getExtension('WEBGL_lose_context');
        ext?.loseContext();
      }
    } catch {
      setSupported(false);
    }
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const updateCompact = () => setCompact(el.clientWidth < 640);
    updateCompact();
    const ro = new ResizeObserver(updateCompact);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el || priority) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { rootMargin: '320px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [priority]);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setActive(entry.isIntersecting);
        });
      },
      { rootMargin: '120px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const showFallback = supported === false;

  return (
    <div
      ref={wrapRef}
      className={`overflow-hidden ${className.includes('absolute') ? '' : 'relative'} ${className}`}
      role="img"
      aria-label={ariaLabel}
    >
      {showFallback ? (
        <div className="absolute inset-0 flex items-center justify-center bg-[#1B1F22]">
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                'linear-gradient(#2A3034 1px, transparent 1px), linear-gradient(90deg, #2A3034 1px, transparent 1px)',
              backgroundSize: '34px 34px',
            }}
          />
          <p className="relative max-w-[28ch] px-6 text-center font-mono text-[0.68rem] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Interactive 3D view unavailable. The description below explains this scene.
          </p>
        </div>
      ) : visible && supported ? (
        <SceneStateContext.Provider value={{ compact, reduced }}>
          <Canvas
            orthographic
            camera={{ position: [24, 24, 24], zoom: 30, near: 0.1, far: 300 }}
            dpr={[1, 1.75]}
            frameloop={active ? 'always' : 'never'}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            style={{ width: '100%', height: '100%', touchAction: 'pan-y' }}
            onPointerMissed={onPointerMissed}
          >
            <ambientLight color="#F2F0E9" intensity={1.05} />
            <hemisphereLight color="#F2F0E9" groundColor="#17191C" intensity={0.6} />
            <directionalLight position={[14, 26, 12]} color="#F6F2EA" intensity={2.25} />
            <directionalLight position={[-18, 12, -14]} color="#8A939A" intensity={0.65} />
            <CameraRig fitWidth={fitWidth} fitHeight={fitHeight} compactFitWidth={compactFitWidth} compactFitHeight={compactFitHeight} lookY={lookY} compact={compact} />
            {children}
          </Canvas>
        </SceneStateContext.Provider>
      ) : (
        <div className="absolute inset-0 bg-[#1B1F22]" aria-hidden="true" />
      )}
      <span className="sr-only">{ariaLabel}</span>
    </div>
  );
}
