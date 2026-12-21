'use client';

import { useMemo, useState } from 'react';
import { trioConfig, trioProject } from '@/lib/architecture/scenes/trio';
import { computeStates } from '@/lib/architecture/types';
import { useWorkflow } from '@/lib/architecture/useWorkflow';
import ArchitectureStage from './ArchitectureStage';
import TrioNodeRenderer from './TrioNode';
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

const STATUS_TEXT: Record<string, string> = {
  idle: 'Ready',
  playing: 'Playing',
  paused: 'Paused',
  done: 'Complete',
  'awaiting-approval': 'Awaiting approval',
};

export default function TrioExperience() {
  const [scenarioId, setScenarioId] = useState(trioConfig.scenarios[0].id);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const scenario = useMemo(
    () => trioConfig.scenarios.find((s) => s.id === scenarioId) ?? trioConfig.scenarios[0],
    [scenarioId],
  );
  const wf = useWorkflow(scenario);
  const states = useMemo(
    () => computeStates(trioConfig, scenario, wf.stepIndex),
    [scenario, wf.stepIndex],
  );

  const selectedNode = selectedId ? trioConfig.nodes.find((n) => n.id === selectedId) ?? null : null;
  const activeNames = (wf.step.active ?? [])
    .map((id) => trioConfig.nodes.find((n) => n.id === id)?.name)
    .filter(Boolean) as string[];

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text-primary)]">
      <ProjectTopBar projectName="TRIO — Personal AI Agent" />

      <main>
        {/* Header */}
        <section className="border-b border-[var(--border)] bg-[var(--bg-secondary)]">
          <div className="ed-shell py-10 lg:py-14">
            <div className="flex flex-wrap items-center gap-2.5">
              <StatusBadge label="Existing AI-agent project" />
              <StatusBadge label="Interactive 3D demonstration" tone="copper" />
            </div>
            <p className="ed-eyebrow mt-5">Project experience / TRIO</p>
            <h1 className="ed-display mt-3 max-w-[18ch]">TRIO — Personal AI Agent</h1>
            <div className="mt-6 grid gap-6 lg:grid-cols-12">
              <p className="ed-lede lg:col-span-7">{trioProject.purpose}</p>
              <div className="rounded-md border border-[var(--copper)]/45 bg-[var(--copper)]/[0.07] p-4 lg:col-span-5">
                <SimulationTag>Simulation only</SimulationTag>
                <p className="mt-2.5 text-[0.8rem] leading-relaxed text-[var(--text-secondary)]">
                  {trioProject.simulationNote}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive facility */}
        <section className="ed-shell py-9 lg:py-12" aria-label="TRIO interactive architecture">
          <div className="grid gap-6 xl:grid-cols-12">
            <div className="xl:col-span-8">
              <div className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--panel-inset)]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] px-4 py-2.5">
                  <span className="flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--electric-orange)]" aria-hidden="true" />
                    AI processing facility
                  </span>
                  <SimulationTag>Deterministic sample workflow</SimulationTag>
                </div>

                <ArchitectureStage
                  config={trioConfig}
                  scenario={scenario}
                  stepIndex={wf.stepIndex}
                  layer={null}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  NodeRenderer={TrioNodeRenderer}
                  className="h-[320px] sm:h-[480px] lg:h-[560px] xl:h-[600px]"
                />

                <div className="space-y-3 border-t border-[var(--border)] p-4">
                  <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="ed-label mb-2">Scenario</p>
                      <ScenarioTabs
                        scenarios={trioConfig.scenarios}
                        activeId={scenario.id}
                        onSelect={(id) => {
                          setScenarioId(id);
                          setSelectedId(null);
                        }}
                        label="TRIO scenarios"
                      />
                    </div>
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
                  <p className="text-[0.74rem] leading-relaxed text-[var(--text-muted)]">
                    {scenario.summary}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4 xl:col-span-4">
              <div className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/50 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="ed-label">Current step</p>
                  <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--electric-orange)]" aria-live="polite">
                    {STATUS_TEXT[wf.status] ?? wf.status}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-[1.6rem] leading-tight text-[var(--text-primary)]">
                  {wf.step.title}
                </h2>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-[var(--text-secondary)]">
                  {wf.step.description}
                </p>
                {activeNames.length > 0 && (
                  <>
                    <p className="ed-label mt-3.5">Active components</p>
                    <ul className="mt-1.5 flex flex-wrap gap-1.5">
                      {activeNames.map((name) => (
                        <li key={name} className="ed-tag border-[var(--electric-orange)]/45 text-[var(--electric-orange)]">
                          {name}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              <InspectorCard
                node={selectedNode}
                state={selectedNode ? states.nodeStates[selectedNode.id] ?? 'idle' : 'idle'}
                onClear={selectedNode ? () => setSelectedId(null) : undefined}
                emptyHint="Select a structure in the facility or a label to read its purpose and technologies."
              />

              <div className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-3">
                <p className="ed-label mb-2 px-1">Event timeline</p>
                <Timeline
                  scenario={scenario}
                  stepIndex={wf.stepIndex}
                  onSelect={wf.goToStep}
                  waitingLabel="Waiting for approval"
                />
              </div>
            </div>
          </div>

          {/* Component list */}
          <div className="mt-6 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/30 p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="ed-label">All components</p>
              <p className="text-[0.72rem] text-[var(--text-muted)]">
                Select a component to highlight it in the facility. On small screens, labels show for the active step.
              </p>
            </div>
            <div className="mt-3">
              <ComponentList
                config={trioConfig}
                layer={null}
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
            <p className="ed-eyebrow">Project record</p>
            <h2 className="ed-display-sm mt-3 max-w-[24ch]">What is known, what is simulated.</h2>

            <div className="mt-8 grid gap-5 lg:grid-cols-2">
              <article className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-5">
                <h3 className="font-display text-[1.45rem] text-[var(--text-primary)]">Verified architecture</h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-[var(--text-secondary)]">
                  {trioProject.evidenceNote}
                </p>
                <ul className="mt-3 space-y-1.5 text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                  <li>Browser chat interface → FastAPI backend → agent orchestrator.</li>
                  <li>Orchestrator → Ollama local inference server → Qwen2.5-Coder model.</li>
                  <li>Streaming response pathway back to the chat interface.</li>
                  <li>Memory and tool execution modules are named in the historical record; their exact design is not verified here.</li>
                </ul>
                <p className="ed-label mt-4">Technologies</p>
                <ul className="mt-1.5 flex flex-wrap gap-1.5">
                  {trioProject.technologies.map((t) => (
                    <li key={t} className="ed-tag">
                      {t}
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-5">
                <h3 className="font-display text-[1.45rem] text-[var(--text-primary)]">Development milestones</h3>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-[var(--text-muted)]">
                  {trioProject.milestonesNote}
                </p>
                <ul className="mt-3 divide-y divide-[var(--border)]">
                  {trioProject.milestones.map((m) => (
                    <li key={m.phase} className="flex flex-col gap-1 py-2.5 sm:flex-row sm:gap-4">
                      <span className="w-[92px] shrink-0 font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[var(--electric-orange)]">
                        {m.phase}
                      </span>
                      <span className="text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">{m.detail}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 rounded-sm border border-[var(--copper)]/45 bg-[var(--copper)]/[0.07] p-3">
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.12em] text-[var(--copper)]">
                    Testing evidence
                  </p>
                  <p className="mt-1.5 text-[0.78rem] leading-relaxed text-[var(--text-secondary)]">
                    No test logs or evidence files were available in this workspace. The test counts above are historical
                    reports, not current results.
                  </p>
                </div>
              </article>

              <article className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-5">
                <h3 className="font-display text-[1.45rem] text-[var(--text-primary)]">Implemented capabilities</h3>
                <ul className="mt-3 space-y-2 text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                  {trioProject.implemented.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--electric-orange)]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-6 font-display text-[1.45rem] text-[var(--text-primary)]">Engineering decisions</h3>
                <ul className="mt-3 space-y-2 text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                  {trioProject.decisions.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--electric-orange)]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>

              <article className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/40 p-5">
                <h3 className="font-display text-[1.45rem] text-[var(--text-primary)]">Planned improvements</h3>
                <ul className="mt-3 space-y-2 text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                  {trioProject.planned.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--copper)]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-6 font-display text-[1.45rem] text-[var(--text-primary)]">Limitations</h3>
                <ul className="mt-3 space-y-2 text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                  {trioProject.limitations.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--copper)]" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </div>

            <BackToProjects />
          </div>
        </section>
      </main>
    </div>
  );
}
