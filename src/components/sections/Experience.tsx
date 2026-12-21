'use client';

import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import IsoCanvas from '@/components/3d/kit/IsoCanvas';
import ExperienceLine from '@/components/3d/kit/scenes/ExperienceLine';
import Reveal from '@/components/ui/Reveal';
import { experience, profile } from '@/data/profile';

export default function Experience() {
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const role = experience.roles[0];

  const toggle = (index: number) => setActiveStep((prev) => (prev === index ? null : index));

  return (
    <section id="experience" className="ed-section">
      <div className="ed-shell">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="ed-eyebrow">
                <span className="text-[var(--electric-orange)]">03</span>
                <span className="mx-2.5 text-[var(--text-muted)]/60">/</span>
                Experience
              </p>
              <h2 className="ed-display mt-4 max-w-[15ch]">Operating what others ship.</h2>
            </div>
            <p className="ed-lede md:max-w-[34ch] md:text-right">
              One role, described honestly: the environments supported, the systems maintained and the work that fills the day.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-8 grid gap-6 border-t border-[var(--border)] pt-7 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="font-mono text-[0.66rem] uppercase tracking-[0.18em] text-[var(--electric-orange)]">
                {role.period}
              </p>
              <h3 className="mt-2.5 font-display text-[2rem] leading-tight text-[var(--text-primary)] sm:text-[2.35rem]">
                {role.title}
              </h3>
              <p className="mt-1 text-base text-[var(--text-secondary)]">{role.company}</p>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {role.location}
              </p>
            </div>
            <div className="lg:col-span-7">
              <p className="max-w-[58ch] text-[0.96rem] leading-relaxed text-[var(--text-secondary)]">{role.summary}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used in this role">
                {role.technologies.map((item) => (
                  <li key={item} className="ed-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mt-8 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--panel-inset)]">
            <IsoCanvas
              className="h-[280px] w-full sm:h-[330px] lg:h-[370px]"
              fitWidth={39}
              fitHeight={17}
              lookY={1.2}
              ariaLabel="Isometric engineering timeline with six connected stations: operations racks, Linux servers, Kubernetes cluster, deployment pipeline, observability tower and recovery gateway."
              onPointerMissed={() => setActiveStep(null)}
            >
              <ExperienceLine activeStep={activeStep} onSelect={toggle} />
            </IsoCanvas>
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--electric-orange)]" aria-hidden="true" />
              Engineering timeline · six stations
            </div>
            <div className="pointer-events-none absolute bottom-4 right-4 hidden font-mono text-[0.58rem] uppercase tracking-[0.16em] text-[var(--text-muted)] sm:block">
              Signals travel left to right along the conduit
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {role.workstreams.map((item, index) => {
            const isActive = activeStep === index;
            return (
              <Reveal key={item.title} delay={Math.min(index * 0.03, 0.18)}>
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  onMouseEnter={() => setActiveStep(index)}
                  onFocus={() => setActiveStep(index)}
                  aria-pressed={isActive}
                  className={`flex h-full w-full flex-col rounded-md border p-4 text-left transition-colors sm:p-5 ${
                    isActive
                      ? 'border-[var(--electric-orange)]/70 bg-[var(--surface-elevated)]'
                      : 'border-[var(--border)] bg-[var(--surface-elevated)]/45 hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[0.62rem] tracking-[0.16em] text-[var(--electric-orange)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="ed-label text-[0.55rem]">Station {index + 1}</span>
                  </div>
                  <h4 className="mt-2 text-[0.95rem] font-medium text-[var(--text-primary)]">{item.title}</h4>
                  <p className="mt-2 flex-1 text-[0.8rem] leading-relaxed text-[var(--text-muted)]">{item.detail}</p>
                  <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 border-t border-[var(--border)] pt-3 font-mono text-[0.6rem] text-[var(--text-secondary)]">
                    {item.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </button>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <a
            href={profile.resumePublic}
            download
            className="mt-7 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--electric-orange)]"
          >
            Full details in the resume
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
