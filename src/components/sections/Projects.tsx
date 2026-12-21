'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import ArchitectureSketch from '@/components/ui/ArchitectureSketch';
import { profile, projects } from '@/data/profile';

function StatusBadge({ status }: { status: string }) {
  const concept = status.toLowerCase().includes('concept') || status.toLowerCase().includes('prototype');
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.12em] ${
        concept
          ? 'border-[var(--copper)]/60 bg-[var(--copper)]/10 text-[var(--copper)]'
          : 'border-[var(--electric-orange)]/40 bg-[var(--electric-orange)]/10 text-[var(--electric-orange)]'
      }`}
    >
      <span className={`h-1 w-1 rounded-full ${concept ? 'bg-[var(--copper)]' : 'bg-[var(--electric-orange)]'}`} aria-hidden="true" />
      {status}
    </span>
  );
}

function Schematic({ schematic }: { schematic: { source: string; process: string; output: string } }) {
  const stages = [schematic.source, schematic.process, schematic.output];
  return (
    <div className="space-y-1.5 rounded-md border border-[var(--border)] bg-[var(--panel-inset)] p-4">
      {stages.map((stage, i) => (
        <p key={stage} className="font-mono text-[0.64rem] leading-relaxed tracking-wide text-[var(--text-secondary)]">
          {i > 0 && (
            <span className="mr-1.5 text-[var(--electric-orange)]" aria-hidden="true">
              ↳
            </span>
          )}
          {stage}
        </p>
      ))}
    </div>
  );
}

export default function Projects() {
  const experiences = [
    {
      href: '/projects/trio',
      index: 'Experience 01',
      title: 'TRIO — Personal AI Agent',
      status: 'Existing AI-agent project · Interactive simulation',
      statusTone: 'orange' as const,
      summary:
        'Walk through an AI processing facility: chat interface, FastAPI gateway, agent orchestrator, Ollama inference with Qwen2.5-Coder, memory, tool execution and the streaming response pathway.',
      tags: ['FastAPI', 'Ollama', 'Qwen2.5-Coder', 'Agent orchestration', 'Streaming'],
      cta: 'Open TRIO environment',
    },
    {
      href: '/projects/nexus',
      index: 'Experience 02',
      title: 'NEXUS — Cloud Reliability & Observability Platform',
      status: 'In Development',
      statusTone: 'copper' as const,
      summary:
        'Explore a cloud reliability operations centre: application, container platform, CI/CD, Prometheus and Grafana, Loki and Alertmanager, plus incident investigation and human-approved recovery scenarios.',
      tags: ['Kubernetes', 'Prometheus', 'Grafana', 'Loki', 'Alertmanager', 'Incident workflow'],
      cta: 'Open NEXUS environment',
    },
  ];
  const supporting = projects.supporting.filter(
    (project) => !project.title.startsWith('TRIO') && !project.title.startsWith('NEXUS'),
  );

  return (
    <section id="projects" className="ed-section ed-section-alt">
      <div className="ed-shell">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="ed-eyebrow">
                <span className="text-[var(--electric-orange)]">04</span>
                <span className="mx-2.5 text-[var(--text-muted)]/60">/</span>
                Selected Work
              </p>
              <h2 className="ed-display mt-4 max-w-[16ch]">Systems, and the thinking behind them.</h2>
            </div>
            <p className="ed-lede md:max-w-[34ch] md:text-right">
              Each entry states the problem, what was built and its real status. Diagrams are architecture sketches, not screenshots.
            </p>
          </div>
        </Reveal>

        <div className="mt-10">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-4">
              <h3 className="ed-display-sm">Interactive project environments</h3>
              <span className="ed-label">2 experiences</span>
            </div>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {experiences.map((exp, i) => (
              <Reveal key={exp.href} delay={i * 0.05}>
                <Link
                  href={exp.href}
                  className="group flex h-full flex-col rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/45 p-5 transition-colors hover:border-[var(--electric-orange)]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-orange)] sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[0.62rem] tracking-[0.16em] text-[var(--electric-orange)]">{exp.index}</span>
                    <StatusBadge status={exp.status} />
                  </div>
                  <h4 className="mt-3 font-display text-[1.7rem] leading-tight text-[var(--text-primary)] transition-colors group-hover:text-[var(--electric-orange)]">
                    {exp.title}
                  </h4>
                  <p className="mt-2.5 flex-1 text-[0.84rem] leading-relaxed text-[var(--text-secondary)]">{exp.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${exp.title} technologies`}>
                    {exp.tags.map((tag) => (
                      <li key={tag} className="ed-tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-5 inline-flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-[var(--electric-orange)]">
                    {exp.cta}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-10 space-y-10">
          {projects.featured.map((project, i) => (
            <Reveal key={project.title}>
              <article className="grid items-start gap-7 border-t border-[var(--border)] pt-8 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-[0.68rem] tracking-[0.16em] text-[var(--electric-orange)]">
                      {project.index}
                    </span>
                    <StatusBadge status={project.status} />
                  </div>
                  <h3 className="ed-display-sm mt-3.5 max-w-[24ch]">{project.title}</h3>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <div>
                      <p className="ed-label">The problem</p>
                      <p className="mt-2 text-[0.84rem] leading-relaxed text-[var(--text-secondary)]">{project.problem}</p>
                    </div>
                    <div>
                      <p className="ed-label">What was built</p>
                      <p className="mt-2 text-[0.84rem] leading-relaxed text-[var(--text-secondary)]">{project.work}</p>
                    </div>
                  </div>
                  <p className="mt-4 max-w-[64ch] border-l border-[var(--border-strong)] pl-3 text-[0.8rem] leading-relaxed text-[var(--text-muted)]">
                    {project.architecture}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((tech) => (
                      <li key={tech} className="ed-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`lg:col-span-5 ${i === 0 ? '' : 'lg:mt-2'}`}>
                  <div className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--panel-inset)]">
                    <div className="flex items-center justify-between border-b border-[var(--border)] px-3.5 py-2">
                      <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                        Architecture sketch
                      </span>
                      <span className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Not a screenshot
                      </span>
                    </div>
                    <ArchitectureSketch />
                    <div className="space-y-1.5 border-t border-[var(--border)] px-3.5 py-3">
                      {[project.schematic.source, project.schematic.process, project.schematic.output].map(
                        (stage, stageIndex) => (
                          <p
                            key={stage}
                            className="font-mono text-[0.62rem] leading-relaxed tracking-wide text-[var(--text-secondary)]"
                          >
                            {stageIndex > 0 && (
                              <span className="mr-1.5 text-[var(--electric-orange)]" aria-hidden="true">
                                ↳
                              </span>
                            )}
                            {stage}
                          </p>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {supporting.length > 0 && (
        <div className="mt-12">
          <Reveal>
            <div className="flex items-baseline justify-between gap-4 border-b border-[var(--border)] pb-4">
              <h3 className="ed-display-sm">Supporting work</h3>
              <span className="ed-label">{supporting.length} projects</span>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {supporting.map((project) => (
              <Reveal key={project.title} delay={0.05}>
                <article className="flex h-full flex-col rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/45 p-5 transition-colors hover:border-[var(--border-strong)]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[0.62rem] tracking-[0.16em] text-[var(--text-muted)]">
                      {project.index}
                    </span>
                    <StatusBadge status={project.status} />
                  </div>
                  <h4 className="mt-3 font-display text-[1.5rem] leading-tight text-[var(--text-primary)]">
                    {project.title}
                  </h4>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-[var(--text-secondary)]">{project.problem}</p>
                  <p className="mt-2 flex-1 text-[0.8rem] leading-relaxed text-[var(--text-muted)]">{project.work}</p>
                  <div className="mt-4">
                    <Schematic schematic={project.schematic} />
                  </div>
                  <p className="mt-3 font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[var(--copper)]">
                    {project.isIllustrative
                      ? 'Concept only — architecture sketch, not shipped software'
                      : 'Exploratory prototype — architecture sketch, not a playable demo'}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((tech) => (
                      <li key={tech} className="ed-tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.08}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[var(--text-muted)]">
                Source code and smaller experiments live on GitHub. Project repositories are linked there when public.
              </p>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-btn-secondary self-start sm:self-auto"
              >
                GitHub profile
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
        )}
      </div>
    </section>
  );
}
