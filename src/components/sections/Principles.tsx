'use client';

import { useState } from 'react';
import IsoCanvas from '@/components/3d/kit/IsoCanvas';
import PrinciplesGallery from '@/components/3d/kit/scenes/PrinciplesGallery';
import Reveal from '@/components/ui/Reveal';
import { principles } from '@/data/profile';

export default function Principles() {
  const [active, setActive] = useState<number | null>(null);

  const toggle = (index: number) => setActive((prev) => (prev === index ? null : index));

  return (
    <section id="principles" className="ed-section">
      <div className="ed-shell">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="ed-eyebrow">
                <span className="text-[var(--electric-orange)]">05</span>
                <span className="mx-2.5 text-[var(--text-muted)]/60">/</span>
                Principles
              </p>
              <h2 className="ed-display mt-4 max-w-[14ch]">How I approach reliability.</h2>
            </div>
            <p className="ed-lede md:max-w-[36ch] md:text-right">
              Seven positions that shape how I operate systems. Each has a structure in the gallery and a default I return to when a decision is ambiguous.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative mt-8 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--panel-inset)]">
            <IsoCanvas
              className="h-[280px] w-full sm:h-[330px] lg:h-[370px]"
              fitWidth={40}
              fitHeight={17}
              lookY={1.2}
              ariaLabel="Isometric gallery of seven numbered structures, one for each engineering principle: an arch, stacked springs, a monitoring tower, gears, a security gate, a single block and rising steps."
              onPointerMissed={() => setActive(null)}
            >
              <PrinciplesGallery activeIndex={active} onSelect={toggle} />
            </IsoCanvas>
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--electric-orange)]" aria-hidden="true" />
              Principles gallery · seven structures
            </div>
            <div className="pointer-events-none absolute bottom-4 right-4 hidden font-mono text-[0.58rem] uppercase tracking-[0.16em] text-[var(--text-muted)] sm:block">
              Select a structure or card
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {principles.map((principle, index) => {
            const isActive = active === index;
            return (
              <Reveal key={principle.title} delay={Math.min(index * 0.03, 0.18)}>
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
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
                    <span className="ed-label text-[0.55rem]">Structure {index + 1}</span>
                  </div>
                  <h3 className="mt-2 font-display text-[1.4rem] leading-tight text-[var(--text-primary)]">
                    {principle.title}
                  </h3>
                  <p className="mt-1.5 text-[0.78rem] leading-relaxed text-[var(--text-secondary)]">{principle.visual}</p>
                  <p className="mt-3 border-t border-[var(--border)] pt-3 text-[0.8rem] leading-relaxed text-[var(--text-muted)]">
                    {principle.detail}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1}>
          <blockquote className="mt-10 max-w-3xl border-l border-[var(--electric-orange)]/50 pl-5">
            <p className="font-display text-[1.5rem] leading-snug text-[var(--text-primary)] sm:text-[1.9rem]">
              &ldquo;The best incident is the one your monitoring, automation and documentation handled before anyone had to be woken up.&rdquo;
            </p>
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}
