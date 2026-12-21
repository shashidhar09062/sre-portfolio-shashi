'use client';

import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  FileText,
  Github,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Square,
} from 'lucide-react';
import { profile } from '@/data/profile';
import type { ArchNode, NodeState, ProjectConfig, Scenario } from '@/lib/architecture/types';
import { STATE_COLORS } from '@/lib/architecture/types';

/* ------------------------------------------------------------------ */

export function ProjectTopBar({ projectName }: { projectName: string }) {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-[var(--border)] bg-[var(--bg)]/92 backdrop-blur-xl">
      <div className="ed-shell flex h-full items-center justify-between gap-3">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-sm py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-orange)]"
          aria-label={`${profile.name} — home`}
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-mono text-[0.65rem] font-semibold tracking-[0.08em] text-[var(--electric-orange)]">
            SB
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--electric-orange)]">
              Isometric
            </span>
            <span className="mt-1 max-w-[220px] truncate font-mono text-[0.5rem] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {projectName}
            </span>
          </span>
        </Link>
        <nav className="flex items-center gap-2" aria-label="Project navigation">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3 py-2 text-[0.78rem] text-[var(--text-primary)] transition-colors hover:border-[var(--electric-orange)] hover:text-[var(--electric-orange)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to projects
          </Link>
          <a
            href={profile.resumePublic}
            download
            className="hidden items-center gap-1.5 rounded-md border border-[var(--border)] px-3 py-2 text-[0.78rem] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--electric-orange)] sm:inline-flex"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="hidden h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--electric-orange)] sm:flex"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ------------------------------------------------------------------ */

export function StatusBadge({
  label,
  tone = 'orange',
}: {
  label: string;
  tone?: 'orange' | 'copper' | 'ok' | 'error';
}) {
  const cls =
    tone === 'copper'
      ? 'border-[var(--copper)]/60 bg-[var(--copper)]/10 text-[var(--copper)]'
      : tone === 'ok'
        ? 'border-[var(--ok)]/50 bg-[var(--ok)]/10 text-[var(--ok)]'
        : tone === 'error'
          ? 'border-[#E0523C]/60 bg-[#E0523C]/10 text-[#FF9C8A]'
          : 'border-[var(--electric-orange)]/45 bg-[var(--electric-orange)]/10 text-[var(--electric-orange)]';
  const dot =
    tone === 'copper' ? 'bg-[var(--copper)]' : tone === 'ok' ? 'bg-[var(--ok)]' : tone === 'error' ? 'bg-[#E0523C]' : 'bg-[var(--electric-orange)]';
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] ${cls}`}>
      <span className={`h-1 w-1 rounded-full ${dot}`} aria-hidden="true" />
      {label}
    </span>
  );
}

export function SimulationTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-sm border border-[var(--copper)]/60 bg-[var(--copper)]/10 px-2 py-0.5 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[var(--copper)]">
      <span className="h-1 w-1 rounded-full bg-[var(--copper)]" aria-hidden="true" />
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */

export function ControlsBar({
  playing,
  awaitingApproval,
  atEnd,
  stepIndex,
  stepCount,
  onPlay,
  onPause,
  onReplay,
  onNext,
  onPrev,
  onReset,
}: {
  playing: boolean;
  awaitingApproval: boolean;
  atEnd: boolean;
  stepIndex: number;
  stepCount: number;
  onPlay: () => void;
  onPause: () => void;
  onReplay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onReset: () => void;
}) {
  const base =
    'inline-flex items-center justify-center gap-1.5 rounded-md border px-3 py-2 text-[0.76rem] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-orange)] disabled:cursor-not-allowed disabled:opacity-35';
  const secondary = `${base} border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--text-primary)] hover:border-[var(--electric-orange)] hover:text-[var(--electric-orange)]`;
  const primary = `${base} border-[var(--electric-orange)] bg-[var(--electric-orange)] text-[var(--bg)] hover:border-[var(--accent-bright)] hover:bg-[var(--accent-bright)]`;

  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Workflow playback controls">
      <button type="button" className={primary} onClick={onPlay} disabled={playing || awaitingApproval || atEnd} aria-label="Play workflow">
        <Play className="h-3.5 w-3.5" aria-hidden="true" />
        Play
      </button>
      <button type="button" className={secondary} onClick={onPause} disabled={!playing} aria-label="Pause workflow">
        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        Pause
      </button>
      <button type="button" className={secondary} onClick={onPrev} disabled={stepIndex === 0} aria-label="Previous step">
        <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
        Prev
      </button>
      <button
        type="button"
        className={secondary}
        onClick={onNext}
        disabled={awaitingApproval || stepIndex >= stepCount - 1}
        aria-label="Next step"
      >
        Next
        <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
      <button type="button" className={secondary} onClick={onReplay} aria-label="Replay scenario">
        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
        Replay
      </button>
      <button type="button" className={secondary} onClick={onReset} aria-label="Reset scenario">
        <Square className="h-3 w-3" aria-hidden="true" />
        Reset
      </button>
      <span className="ml-auto font-mono text-[0.62rem] uppercase tracking-[0.14em] text-[var(--text-muted)]" aria-live="polite">
        Step {stepIndex + 1} / {stepCount}
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function ProgressBar({ overall }: { overall: number }) {
  return (
    <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--steel)]/50" aria-hidden="true">
      <div
        className="h-full rounded-full bg-[var(--electric-orange)] transition-[width] duration-150"
        style={{ width: `${Math.round(overall * 100)}%` }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function ScenarioTabs({
  scenarios,
  activeId,
  onSelect,
  label,
}: {
  scenarios: Scenario[];
  activeId: string;
  onSelect: (id: string) => void;
  label: string;
}) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap gap-2">
      {scenarios.map((s) => {
        const active = s.id === activeId;
        return (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(s.id)}
            className={`rounded-md border px-3 py-2 text-left font-mono text-[0.68rem] uppercase tracking-[0.1em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-orange)] ${
              active
                ? 'border-[var(--electric-orange)] bg-[var(--surface-elevated)] text-[var(--electric-orange)]'
                : 'border-[var(--border)] bg-[var(--surface-elevated)]/40 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
            }`}
          >
            {s.short}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */

export function Timeline({
  scenario,
  stepIndex,
  onSelect,
  waitingLabel,
}: {
  scenario: Scenario;
  stepIndex: number;
  onSelect: (index: number) => void;
  waitingLabel?: string;
}) {
  return (
    <ol className="space-y-1.5" aria-label="Event timeline">
      {scenario.steps.map((s, i) => {
        const done = i < stepIndex;
        const active = i === stepIndex;
        return (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => onSelect(i)}
              aria-current={active ? 'step' : undefined}
              className={`flex w-full items-start gap-2.5 rounded-md border px-3 py-2 text-left transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-orange)] ${
                active
                  ? 'border-[var(--electric-orange)]/70 bg-[var(--surface-elevated)]'
                  : 'border-transparent hover:border-[var(--border)] hover:bg-[var(--surface-elevated)]/40'
              }`}
            >
              <span
                className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border font-mono text-[0.5rem] ${
                  active
                    ? 'border-[var(--electric-orange)] text-[var(--electric-orange)]'
                    : done
                      ? 'border-[var(--ok)]/70 text-[var(--ok)]'
                      : 'border-[var(--border-strong)] text-[var(--text-muted)]'
                }`}
                aria-hidden="true"
              >
                {done ? <Check className="h-2.5 w-2.5" /> : i + 1}
              </span>
              <span className="min-w-0">
                <span
                  className={`block text-[0.8rem] font-medium ${
                    active ? 'text-[var(--text-primary)]' : done ? 'text-[var(--text-secondary)]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  {s.title}
                </span>
                {active && (
                  <span className="mt-1 block text-[0.74rem] leading-relaxed text-[var(--text-secondary)]">
                    {s.event}
                    {s.requiresApproval && waitingLabel ? (
                      <span className="mt-1 block font-mono text-[0.6rem] uppercase tracking-[0.1em] text-[var(--electric-orange)]">
                        {waitingLabel}
                      </span>
                    ) : null}
                  </span>
                )}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

/* ------------------------------------------------------------------ */

const STATE_LABEL: Record<NodeState, string> = {
  idle: 'Idle',
  active: 'Active',
  done: 'Completed step',
  ok: 'Healthy',
  warn: 'Warning',
  error: 'Failure',
};

export function StateDot({ state }: { state: NodeState }) {
  return (
    <span
      className="inline-block h-1.5 w-1.5 shrink-0 rounded-full"
      style={{ backgroundColor: STATE_COLORS[state] }}
      aria-hidden="true"
    />
  );
}

export function InspectorCard({
  node,
  state,
  onClear,
  emptyHint,
}: {
  node: ArchNode | null;
  state: NodeState;
  onClear?: () => void;
  emptyHint: string;
}) {
  return (
    <section aria-label="Component inspector" className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/50 p-4" aria-live="polite">
      {node ? (
        <>
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                {node.category}
              </p>
              <h3 className="mt-1 font-display text-[1.35rem] leading-tight text-[var(--text-primary)]">{node.name}</h3>
            </div>
            {onClear && (
              <button
                type="button"
                onClick={onClear}
                className="shrink-0 rounded-sm border border-[var(--border)] px-2 py-1 font-mono text-[0.54rem] uppercase tracking-[0.12em] text-[var(--text-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
              >
                Clear
              </button>
            )}
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-2">
            <StateDot state={state} />
            <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em]" style={{ color: STATE_COLORS[state] }}>
              {STATE_LABEL[state]}
            </span>
            {node.status && (
              <>
                <span className="text-[var(--text-muted)]/50" aria-hidden="true">
                  /
                </span>
                <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {node.status}
                </span>
              </>
            )}
          </div>
          <p className="mt-3 text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">{node.description}</p>
          <p className="ed-label mt-3.5">Technologies</p>
          <ul className="mt-1.5 flex flex-wrap gap-1.5" aria-label={`${node.name} technologies`}>
            {node.technologies.map((t) => (
              <li key={t} className="ed-tag">
                {t}
              </li>
            ))}
          </ul>
        </>
      ) : (
        <>
          <p className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-[var(--text-muted)]">Component inspector</p>
          <p className="mt-2 text-[0.8rem] leading-relaxed text-[var(--text-secondary)]">{emptyHint}</p>
        </>
      )}
    </section>
  );
}

/* ------------------------------------------------------------------ */

export function ComponentList({
  config,
  layer,
  selectedId,
  nodeStates,
  onSelect,
}: {
  config: ProjectConfig;
  layer: string | null;
  selectedId: string | null;
  nodeStates: Record<string, NodeState>;
  onSelect: (id: string) => void;
}) {
  const nodes = config.nodes.filter((n) => !layer || n.layer === layer);
  return (
    <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-4" aria-label="All components">
      {nodes.map((n) => {
        const state = nodeStates[n.id] ?? 'idle';
        const active = selectedId === n.id;
        return (
          <li key={n.id}>
            <button
              type="button"
              onClick={() => onSelect(n.id)}
              aria-pressed={active}
              className={`flex w-full items-center gap-2 rounded-sm border px-2.5 py-2 text-left text-[0.74rem] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-orange)] ${
                active
                  ? 'border-[var(--electric-orange)] bg-[var(--surface-elevated)] text-[var(--text-primary)]'
                  : 'border-[var(--border)] bg-[var(--panel-inset)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              <StateDot state={state} />
              <span className="truncate">{n.name}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/* ------------------------------------------------------------------ */

export function BackToProjects() {
  return (
    <div className="mt-12 border-t border-[var(--border)] pt-6">
      <Link
        href="/#projects"
        className="ed-btn-secondary self-start"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to projects
        <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
      </Link>
    </div>
  );
}
