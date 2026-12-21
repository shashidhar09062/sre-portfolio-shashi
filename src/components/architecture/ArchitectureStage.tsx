'use client';

import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import IsoCanvas from '@/components/3d/kit/IsoCanvas';
import ArchitectureScene, { type GroundVisualProps, type NodeVisualProps } from './ArchitectureScene';
import {
  computeStates,
  STATE_COLORS,
  type ArchNode,
  type NodeState,
  type ProjectConfig,
  type Scenario,
} from '@/lib/architecture/types';

const SQRT2 = Math.SQRT2;
const SQRT6 = Math.sqrt(6);

function project(x: number, y: number, z: number, lookY: number, zoom: number, width: number, height: number) {
  const cx = (x - z) / SQRT2;
  const cy = (-x + 2 * (y - lookY) - z) / SQRT6;
  return { left: width / 2 + cx * zoom, top: height / 2 - cy * zoom };
}

type StageProps = {
  config: ProjectConfig;
  scenario: Scenario;
  stepIndex: number;
  layer: string | null;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  NodeRenderer: ComponentType<NodeVisualProps>;
  GroundRenderer?: ComponentType<GroundVisualProps>;
  className?: string;
};

function Overlay({
  config,
  scenario,
  stepIndex,
  layer,
  selectedId,
  hoveredId,
  onSelect,
  onHover,
}: {
  config: ProjectConfig;
  scenario: Scenario;
  stepIndex: number;
  layer: string | null;
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (id: string | null) => void;
  onHover: (id: string | null) => void;
}) {
  const { nodeStates } = useMemo(() => computeStates(config, scenario, stepIndex), [config, scenario, stepIndex]);
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const cam = config.camera;
  const isCompact = size.w > 0 && size.w < 640;
  const fw = isCompact ? cam.compactFitWidth : cam.fitWidth;
  const fh = isCompact ? cam.compactFitHeight : cam.fitHeight;
  const zoom = size.w > 0 ? Math.max(Math.min(size.w / fw, size.h / fh), 1) : 0;

  const step = scenario.steps[Math.min(stepIndex, scenario.steps.length - 1)];
  const activeIds = new Set(step?.active ?? []);

  const showNodeLabel = (n: ArchNode, state: NodeState) => {
    if (layer && n.layer !== layer) return false;
    if (!isCompact) return true;
    return n.id === selectedId || n.id === hoveredId || activeIds.has(n.id) || state === 'error' || state === 'warn';
  };

  if (size.w === 0) {
    return <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true" />;
  }

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {!isCompact &&
        config.districts.map((d) => {
          const anchor = d.labelAnchor ?? [d.center[0], 0.9, d.center[1]];
          const p = project(anchor[0], anchor[1], anchor[2], cam.lookY, zoom, size.w, size.h);
          return (
            <span
              key={`district-${d.id}`}
              className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-sm border border-[var(--border)]/50 bg-[var(--bg)]/75 px-1.5 py-0.5 font-mono text-[0.54rem] uppercase tracking-[0.18em] text-[var(--text-muted)]"
              style={{ left: p.left, top: p.top }}
            >
              {d.label}
            </span>
          );
        })}

      {config.nodes.map((n) => {
        const state = nodeStates[n.id] ?? 'idle';
        if (!showNodeLabel(n, state)) return null;
        const below = n.labelPos === 'bottom';
        const y = below ? n.labelY ?? 0.05 : n.labelY ?? 3.1;
        const p = project(n.position[0], y, n.position[1], cam.lookY, zoom, size.w, size.h);
        const nudge = n.labelNudge ?? [0, 0];
        const selected = selectedId === n.id;
        const hovered = hoveredId === n.id;
        const active = activeIds.has(n.id) || state === 'active';
        const isError = state === 'error';
        const isWarn = state === 'warn' || state === 'done';
        const tone = selected
          ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg)]'
          : isError
            ? 'border-[#E0523C] bg-[#3A1E1A]/95 text-[#FFC2B8]'
            : active
              ? 'border-[var(--accent-bright)] bg-[#3A2418]/95 text-[var(--accent-bright)]'
              : isWarn
                ? 'border-[var(--electric-orange)]/60 bg-[var(--panel-inset)]/95 text-[var(--electric-orange)]'
                : 'border-[var(--border)] bg-[var(--panel-inset)]/90 text-[var(--text-secondary)]';
        return (
          <button
            key={n.id}
            type="button"
            onClick={() => onSelect(n.id)}
            onPointerEnter={() => onHover(n.id)}
            onPointerLeave={() => onHover(null)}
            onFocus={() => onHover(n.id)}
            onBlur={() => onHover(null)}
            aria-label={`Inspect ${n.name}`}
            aria-pressed={selected}
            className={`pointer-events-auto absolute flex items-center gap-1 whitespace-nowrap rounded-sm border px-1.5 py-0.5 font-mono uppercase tracking-[0.08em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-orange)] ${
              isCompact ? 'text-[0.52rem]' : 'text-[0.58rem]'
            } ${tone} ${hovered ? 'ring-1 ring-[var(--electric-orange)]/60' : ''}`}
            style={{
              left: p.left + nudge[0],
              top: p.top + nudge[1],
              transform: below ? 'translate(-50%, 4px)' : 'translate(-50%, calc(-100% - 4px))',
              zIndex: selected ? 3 : hovered ? 2 : 1,
            }}
          >
            <span
              className="h-1 w-1 rounded-full"
              style={{ backgroundColor: selected ? 'var(--bg)' : STATE_COLORS[state] }}
              aria-hidden="true"
            />
            {n.label}
          </button>
        );
      })}
    </div>
  );
}

export default function ArchitectureStage({
  config,
  scenario,
  stepIndex,
  layer,
  selectedId,
  onSelect,
  NodeRenderer,
  GroundRenderer,
  className = 'h-[520px]',
}: StageProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { nodeStates, edgeStates } = useMemo(
    () => computeStates(config, scenario, stepIndex),
    [config, scenario, stepIndex],
  );
  const cam = config.camera;

  return (
    <div className={`relative w-full overflow-hidden bg-[var(--panel-inset)] ${className}`}>
      <IsoCanvas
        className="absolute inset-0 h-full w-full"
        fitWidth={cam.fitWidth}
        fitHeight={cam.fitHeight}
        compactFitWidth={cam.compactFitWidth}
        compactFitHeight={cam.compactFitHeight}
        lookY={cam.lookY}
        ariaLabel={config.ariaLabel}
        onPointerMissed={() => onSelect(null)}
      >
        <ArchitectureScene
          config={config}
          scenario={scenario}
          stepIndex={stepIndex}
          layer={layer}
          selectedId={selectedId}
          hoveredId={hoveredId}
          onSelect={onSelect}
          onHover={setHoveredId}
          nodeStates={nodeStates}
          edgeStates={edgeStates}
          NodeRenderer={NodeRenderer}
          GroundRenderer={GroundRenderer}
        />
      </IsoCanvas>
      <Overlay
        config={config}
        scenario={scenario}
        stepIndex={stepIndex}
        layer={layer}
        selectedId={selectedId}
        hoveredId={hoveredId}
        onSelect={onSelect}
        onHover={setHoveredId}
      />
    </div>
  );
}
