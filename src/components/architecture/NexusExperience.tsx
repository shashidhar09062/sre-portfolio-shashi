'use client';

import { useMemo, useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { nexusConfig, nexusLayers, nexusProject, nexusScenarios } from '@/lib/architecture/scenes/nexus';
import { computeStates, type AlertEntry, type MetricItem } from '@/lib/architecture/types';
import { useWorkflow } from '@/lib/architecture/useWorkflow';
import ArchitectureStage from './ArchitectureStage';
import NexusNodeRenderer from './NexusNode';
import {
  BackToProjects,
  ComponentList,
  ControlsBar,
  InspectorCard,
  ProgressBar,
  ProjectTopBar,
  ScenarioTabs,
  SimulationTag,
  StatusBadge,
  Timeline,
} from './ProjectChrome';

nexusConfig.scenarios = nexusScenarios;

const STATUS_TEXT: Record<string, string> = {
  idle: 'Ready',
  playing: 'Playing',
  paused: 'Paused',
  done: 'Complete',
  'awaiting-approval': 'Awaiting approval',
};

const METRIC_TONE: Record<string, string> = {
  neutral: 'text-[var(--text-primary)]',
  ok: 'text-[var(--ok)]',
  active: 'text-[var(--accent-bright)]',
  warn: 'text-[var(--electric-orange)]',
  error: 'text-[#FF9C8A]',
};

function Panel({
  title,
  children,
  right,
}: {
  title: string;
  children: React.ReactNode;
  right?: React.ReactNode;
}) {
  return (
    <section className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-4" aria-label={title}>
      <div className="flex items-center justify-between gap-2">
        <p className="ed-label">{title}</p>
        {right ?? <SimulationTag>Illustrative</SimulationTag>}
      </div>
      <div className="mt-3">{children}</div>
    </section>
  );
}

export default function NexusExperience() {
  const [scenarioId, setScenarioId] = useState(nexusScenarios[0].id);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [layer, setLayer] = useState<string | null>(null);

  const scenario = useMemo(
    () => nexusScenarios.find((s) => s.id === scenarioId) ?? nexusScenarios[0],
    [scenarioId],
  );
  const wf = useWorkflow(scenario);
  const states = useMemo(
    () => computeStates(nexusConfig, scenario, wf.stepIndex),
    [scenario, wf.stepIndex],
  );

  const selectedNode = selectedId ? nexusConfig.nodes.find((n) => n.id === selectedId) ?? null : null;
  const activeLayer = layer ? nexusLayers.find((l) => l.id === layer) ?? null : null;
  const visibleCount = nexusConfig.nodes.filter((n) => !layer || n.layer === layer).length;

  const telemetry: MetricItem[] = useMemo(() => {
    for (let i = wf.stepIndex; i >= 0; i--) {
      const t = scenario.steps[i]?.telemetry;
      if (t && t.length > 0) return t;
    }
    return [];
  }, [scenario, wf.stepIndex]);

  const report = useMemo(() => {
    for (let i = wf.stepIndex; i >= 0; i--) {
      const r = scenario.steps[i]?.report;
      if (r) return r;
    }
    return null;
  }, [scenario, wf.stepIndex]);

  const logs = useMemo(
    () => (scenario.logs ?? []).filter((l) => l.step <= wf.stepIndex),
    [scenario, wf.stepIndex],
  );

  const alerts: AlertEntry[] = useMemo(() => {
    const map = new Map<string, AlertEntry>();
    (scenario.alerts ?? []).forEach((a) => {
      if (a.step <= wf.stepIndex) map.set(a.name, a);
    });
    return Array.from(map.values()).sort((a, b) => a.step - b.step);
  }, [scenario, wf.stepIndex]);

  const isRecovery = scenario.id === 'recovery';

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <ProjectTopBar projectName="NEXUS — Cloud Reliability & Observability" />

      <main>
        {/* Header */}
        <section className="border-b border-[var(--border)] bg-[var(--bg-secondary)]">
          <div className="ed-shell py-10 lg:py-14">
            <div className="flex flex-wrap items-center gap-2.5">
              <StatusBadge label="In Development" tone="copper" />
              <StatusBadge label="Planned flagship SRE project" tone="copper" />
            </div>
            <p className="ed-eyebrow mt-5">Project experience / NEXUS</p>
            <h1 className="ed-display mt-3 max-w-[20ch]">NEXUS — Cloud Reliability &amp; Observability Platform</h1>
            <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-md border border-[var(--electric-orange)]/55 bg-[var(--electric-orange)]/[0.08] px-4 py-3">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--electric-orange)] animate-pulse-dot" aria-hidden="true" />
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-[var(--electric-orange)]">
                {nexusProject.simulationBanner}
              </span>
            </div>
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <p className="ed-lede lg:col-span-7">{nexusProject.purpose}</p>
              <div className="rounded-md border border-[var(--copper)]/45 bg-[var(--copper)]/[0.07] p-4 lg:col-span-5">
                <SimulationTag>Not deployed — simulation only</SimulationTag>
                <p className="mt-2.5 text-[0.8rem] leading-relaxed text-[var(--text-secondary)]">
                  {nexusProject.deploymentNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive operations centre */}
        <section className="ed-shell py-9 lg:py-12" aria-label="NEXUS interactive architecture">
          <div className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--panel-inset)]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-2.5">
              <span className="flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--electric-orange)]" aria-hidden="true" />
                Cloud reliability operations centre
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <SimulationTag>All metrics, logs and alerts are illustrative</SimulationTag>
              </div>
            </div>

            {/* Layer selector */}
            <div className="flex flex-col gap-2 border-b border-[var(--border)] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Architecture layer selector">
                <span className="mr-1 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Layer
                </span>
                <button
                  type="button"
                  onClick={() => setLayer(null)}
                  aria-pressed={layer === null}
                  className={`rounded-sm border px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-orange)] ${
                    layer === null
                      ? 'border-[var(--electric-orange)] bg-[var(--surface-elevated)] text-[var(--electric-orange)]'
                      : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  All layers
                </button>
                {nexusLayers.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setLayer((prev) => (prev === l.id ? null : l.id))}
                    aria-pressed={layer === l.id}
                    className={`rounded-sm border px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.1em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-orange)] ${
                      layer === l.id
                        ? 'border-[var(--electric-orange)] bg-[var(--surface-elevated)] text-[var(--electric-orange)]'
                        : 'border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {visibleCount} components{activeLayer ? ` · ${activeLayer.label}` : ''}
              </span>
            </div>

            <ArchitectureStage
              config={nexusConfig}
              scenario={scenario}
              stepIndex={wf.stepIndex}
              layer={layer}
              selectedId={selectedId}
              onSelect={setSelectedId}
              NodeRenderer={NexusNodeRenderer}
              className="h-[320px] sm:h-[500px] lg:h-[600px] xl:h-[660px]"
            />

            <div className="space-y-3 border-t border-[var(--border)] p-4">
              <div>
                <p className="ed-label mb-2">Scenario</p>
                <ScenarioTabs
                  scenarios={nexusScenarios}
                  activeId={scenario.id}
                  onSelect={(id) => {
                    setScenarioId(id);
                    setSelectedId(null);
                  }}
                  label="NEXUS scenarios"
                />
              </div>
              <ProgressBar overall={wf.overall} />
              <ControlsBar
                playing={wf.playing}
                awaitingApproval={wf.awaitingApproval}
                atEnd={wf.atEnd}
                stepIndex={wf.stepIndex}
                stepCount={wf.stepCount}
                onPlay={wf.play}
                onPause={wf.pause}
                onReplay={wf.replay}
                onNext={wf.next}
                onPrev={wf.prev}
                onReset={wf.reset}
              />
              <p className="text-[0.74rem] leading-relaxed text-[var(--text-muted)]">{scenario.summary}</p>
              {activeLayer && (
                <p className="text-[0.74rem] leading-relaxed text-[var(--text-secondary)]">
                  <span className="text-[var(--electric-orange)]">Selected layer:</span> {activeLayer.description}
                </p>
              )}
            </div>
          </div>

          {/* Current step + approval */}
          <div className="mt-6 grid gap-4 lg:grid-cols-12">
            <div className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/50 p-4 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="ed-label">Current step</p>
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--electric-orange)]" aria-live="polite">
                  {STATUS_TEXT[wf.status] ?? wf.status} · Step {wf.stepIndex + 1} of {wf.stepCount}
                </span>
              </div>
              <h2 className="mt-2 font-display text-[1.6rem] leading-tight text-[var(--text-primary)]">{wf.step.title}</h2>
              <p className="mt-2 text-[0.84rem] leading-relaxed text-[var(--text-secondary)]">{wf.step.description}</p>
            </div>

            <div className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/50 p-4 lg:col-span-4">
              <p className="ed-label">Human approval interaction</p>
              {isRecovery ? (
                wf.awaitingApproval ? (
                  <>
                    <p className="mt-2 text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                      The simulation is paused. Approve the simulated recovery to continue. This changes simulation state
                      only and never touches a real resource.
                    </p>
                    <button type="button" onClick={wf.approve} className="ed-btn mt-3 w-full">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      Approve simulated recovery
                    </button>
                  </>
                ) : wf.approved ? (
                  <div className="mt-2 flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ok)]" aria-hidden="true" />
                    <p className="text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                      <span className="text-[var(--ok)]">Approval granted by visitor (simulation only).</span> The
                      recovery steps use simulated state and do not change real infrastructure.
                    </p>
                  </div>
                ) : (
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                    Playback will pause at <span className="text-[var(--text-primary)]">Human approval requested</span>.
                    The visitor then approves the simulated action before recovery continues.
                  </p>
                )
              ) : (
                <p className="mt-2 text-[0.82rem] leading-relaxed text-[var(--text-muted)]">
                  This scenario shows operational state only. Select Scenario E · Approved recovery to use the human
                  approval gate.
                </p>
              )}
              <p className="mt-3 border-t border-[var(--border)] pt-2.5 font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[var(--copper)]">
                Simulation only — no production resource is changed
              </p>
            </div>
          </div>

          {/* Telemetry + inspector + timeline */}
          <div className="mt-5 grid gap-4 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-4">
              <Panel title="Metrics">
                {telemetry.length > 0 ? (
                  <dl className="grid grid-cols-2 gap-2.5">
                    {telemetry.map((m) => (
                      <div key={m.label} className="rounded-sm border border-[var(--border)] bg-[var(--panel-inset)]/70 px-3 py-2.5">
                        <dt className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                          {m.label}
                        </dt>
                        <dd className={`mt-1 font-mono text-[0.92rem] ${METRIC_TONE[m.tone ?? 'neutral']}`}>{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <p className="text-[0.8rem] text-[var(--text-muted)]">No metrics for this step.</p>
                )}
                <p className="mt-2.5 text-[0.7rem] leading-relaxed text-[var(--text-muted)]">
                  Illustrative values for the simulation; not live measurements.
                </p>
              </Panel>

              <Panel title="Alerts">
                {alerts.length === 0 ? (
                  <p className="text-[0.8rem] leading-relaxed text-[var(--text-muted)]">
                    No alerts are firing in this step (illustrative).
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {alerts.map((a) => {
                      const tone =
                        a.state === 'resolved'
                          ? 'border-[var(--ok)]/50 text-[var(--ok)]'
                          : a.state === 'pending'
                            ? 'border-[var(--copper)]/60 text-[var(--copper)]'
                            : a.severity === 'critical'
                              ? 'border-[#E0523C]/60 text-[#FF9C8A]'
                              : 'border-[var(--electric-orange)]/50 text-[var(--electric-orange)]';
                      return (
                        <li key={a.name} className="rounded-sm border border-[var(--border)] bg-[var(--panel-inset)]/70 px-3 py-2.5">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className={`rounded-sm border px-1.5 py-0.5 font-mono text-[0.52rem] uppercase tracking-[0.1em] ${tone}`}>
                              {a.state}
                            </span>
                            <span className="font-mono text-[0.7rem] text-[var(--text-primary)]">{a.name}</span>
                            <span className="ml-auto font-mono text-[0.52rem] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                              {a.severity}
                            </span>
                          </div>
                          <p className="mt-1.5 text-[0.76rem] leading-relaxed text-[var(--text-secondary)]">{a.note}</p>
                          <p className="mt-1 font-mono text-[0.54rem] uppercase tracking-[0.1em] text-[var(--text-muted)]">
                            Source: {a.source}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </Panel>
            </div>

            <div className="space-y-4 lg:col-span-4">
              <Panel title="Logs">
                {logs.length === 0 ? (
                  <p className="text-[0.8rem] leading-relaxed text-[var(--text-muted)]">No log lines collected yet.</p>
                ) : (
                  <ul className="max-h-[220px] space-y-2 overflow-y-auto pr-1">
                    {[...logs].reverse().map((l, i) => (
                      <li key={`${l.step}-${i}`} className="flex items-start gap-2 font-mono text-[0.64rem] leading-relaxed">
                        <span
                          className={`mt-px shrink-0 uppercase ${
                            l.level === 'error'
                              ? 'text-[#FF9C8A]'
                              : l.level === 'warn'
                                ? 'text-[var(--electric-orange)]'
                                : 'text-[var(--text-muted)]'
                          }`}
                        >
                          {l.level}
                        </span>
                        <span className="shrink-0 text-[var(--copper)]">{l.source}</span>
                        <span className="min-w-0 text-[var(--text-secondary)]">{l.message}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-2.5 text-[0.7rem] leading-relaxed text-[var(--text-muted)]">
                  Sample log lines. No production logs are read.
                </p>
              </Panel>

              <Panel title="Incident report">
                {report ? (
                  <>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[var(--electric-orange)]">
                        {report.status}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-[1.3rem] leading-tight text-[var(--text-primary)]">
                      {report.title}
                    </h3>
                    <p className="mt-1.5 text-[0.8rem] leading-relaxed text-[var(--text-secondary)]">{report.summary}</p>
                    <p className="ed-label mt-3">Evidence</p>
                    <ul className="mt-1.5 space-y-1 text-[0.78rem] leading-relaxed text-[var(--text-secondary)]">
                      {report.evidence.map((e) => (
                        <li key={e} className="flex gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#556067]" aria-hidden="true" />
                          {e}
                        </li>
                      ))}
                    </ul>
                    <p className="ed-label mt-3">Probable causes</p>
                    <ul className="mt-1.5 space-y-1 text-[0.78rem] leading-relaxed text-[var(--text-secondary)]">
                      {report.probableCauses.map((c) => (
                        <li key={c} className="flex gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--electric-orange)]" aria-hidden="true" />
                          {c}
                        </li>
                      ))}
                    </ul>
                    {report.recommendation && (
                      <div className="mt-3 rounded-sm border border-[var(--border)] bg-[var(--panel-inset)]/70 p-2.5">
                        <p className="font-mono text-[0.54rem] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                          Recommendation
                        </p>
                        <p className="mt-1 text-[0.78rem] leading-relaxed text-[var(--text-secondary)]">
                          {report.recommendation}
                        </p>
                      </div>
                    )}
                  </>
                ) : (
                  <p className="text-[0.8rem] leading-relaxed text-[var(--text-muted)]">
                    No incident report yet. Run Scenario D · Investigation or Scenario E · Approved recovery to produce one.
                  </p>
                )}
              </Panel>
            </div>

            <div className="space-y-4 lg:col-span-4">
              <InspectorCard
                node={selectedNode}
                state={selectedNode ? states.nodeStates[selectedNode.id] ?? 'idle' : 'idle'}
                onClear={selectedNode ? () => setSelectedId(null) : undefined}
                emptyHint="Select a node in the map, a label, or a component in the list to read its purpose and technologies."
              />
              <div className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-3">
                <p className="ed-label mb-2 px-1">Event timeline</p>
                <Timeline
                  scenario={scenario}
                  stepIndex={wf.stepIndex}
                  onSelect={wf.goToStep}
                  waitingLabel="Waiting for visitor approval"
                />
              </div>
            </div>
          </div>

          {/* Component list */}
          <div className="mt-5 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/30 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="ed-label">All components</p>
              <p className="text-[0.72rem] text-[var(--text-muted)]">
                Select a component to inspect it. On small screens, labels show for the active or failing steps.
              </p>
            </div>
            <div className="mt-3">
              <ComponentList
                config={nexusConfig}
                layer={layer}
                selectedId={selectedId}
                nodeStates={states.nodeStates}
                onSelect={(id) => setSelectedId((prev) => (prev === id ? null : id))}
              />
            </div>
          </div>
        </section>

        {/* Project information */}
        <section className="border-t border-[var(--border)] bg-[var(--bg-secondary)]">
          <div className="ed-shell py-10 lg:py-14">
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="ed-eyebrow">Project record</p>
              <StatusBadge label="In Development" tone="copper" />
            </div>
            <h2 className="ed-display-sm mt-3 max-w-[24ch]">Proposed architecture, honest status.</h2>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <article className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-5">
                <h3 className="font-display text-[1.45rem] text-[var(--text-primary)]">Proposed architecture</h3>
                <ul className="mt-3 space-y-2 text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                  {nexusProject.proposedArchitecture.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--electric-orange)]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="ed-label mt-4">Technologies</p>
                <ul className="mt-1.5 flex flex-wrap gap-1.5">
                  {nexusProject.technologies.map((t) => (
                    <li key={t} className="ed-tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-5">
                <h3 className="font-display text-[1.45rem] text-[var(--text-primary)]">Design decisions</h3>
                <ul className="mt-3 space-y-2 text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                  {nexusProject.decisions.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--electric-orange)]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-6 font-display text-[1.45rem] text-[var(--text-primary)]">Current development status</h3>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                  In development. The architecture and scenarios on this page are the design and simulation layer. No
                  production uptime, deployment history or live infrastructure health is claimed.
                </p>
              </article>

              <article className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-5">
                <h3 className="font-display text-[1.45rem] text-[var(--text-primary)]">Planned implementation milestones</h3>
                <ul className="mt-3 divide-y divide-[var(--border)]">
                  {nexusProject.milestones.map((m) => (
                    <li key={m.phase} className="flex flex-col gap-1 py-2.5 sm:flex-row sm:gap-4">
                      <span className="w-[92px] shrink-0 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--electric-orange)]">
                        {m.phase}
                      </span>
                      <span className="text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">{m.detail}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-5">
                <h3 className="font-display text-[1.45rem] text-[var(--text-primary)]">Limitations</h3>
                <ul className="mt-3 space-y-2 text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                  {nexusProject.limitations.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--copper)]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 rounded-sm border border-[var(--copper)]/45 bg-[var(--copper)]/[0.07] p-3">
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[var(--copper)]">
                    Actual vs simulated
                  </p>
                  <p className="mt-1.5 text-[0.78rem] leading-relaxed text-[var(--text-secondary)]">
                    This page is implemented and interactive. NEXUS itself is a planned platform. Every workflow,
                    metric, log line, alert, report and recovery action on this page is simulated with deterministic
                    sample data.
                  </p>
                </div>
              </article>
            </div>

            <BackToProjects />
          </div>
        </section>
      </main>
    </div>
  );
}
