'use client';

import { useState } from 'react';
import IsoCanvas from '@/components/3d/kit/IsoCanvas';
import SkillsCampus from '@/components/3d/kit/scenes/SkillsCampus';
import Reveal from '@/components/ui/Reveal';
import { skills } from '@/data/profile';

export default function Skills() {
  const [active, setActive] = useState<number | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const categories = skills.categories;

  const toggle = (index: number) => {
    setActive((prev) => (prev === index ? null : index));
  };

  return (
    <section id="skills" className="ed-section ed-section-alt">
      <div className="ed-shell">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="ed-eyebrow">
                <span className="text-[var(--electric-orange)]">02</span>
                <span className="mx-2.5 text-[var(--text-muted)]/60">/</span>
                Engineering Capabilities
              </p>
              <h2 className="ed-display mt-4 max-w-[16ch]">Nine districts of a working toolkit.</h2>
            </div>
            <p className="ed-lede md:max-w-[36ch] md:text-right">
              Each district represents a group of tools I use in operations. Select a district to highlight it on the map.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="relative mt-8 overflow-hidden rounded-md border border-[var(--border)] bg-[var(--panel-inset)]">
            <IsoCanvas
              className="h-[350px] w-full sm:h-[420px] lg:h-[480px] xl:h-[520px]"
              fitWidth={39}
              fitHeight={27}
              lookY={1.6}
              ariaLabel="Isometric district map with nine numbered infrastructure districts: cloud platforms, Linux servers, containers and Kubernetes, infrastructure as code modules, CI/CD pipeline, observability towers, networking gateways, test stations and an AI inference server."
              onPointerMissed={() => setActive(null)}
            >
              <SkillsCampus activeIndex={active} onSelect={toggle} onHover={setHovered} />
            </IsoCanvas>
            <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--electric-orange)]" aria-hidden="true" />
              Technical district map
            </div>
            <div className="pointer-events-none absolute bottom-4 right-4 hidden text-right font-mono text-[0.58rem] uppercase tracking-[0.16em] text-[var(--text-muted)] sm:block">
              {hovered !== null && categories[hovered] ? categories[hovered].category : 'Click a district or a card'}
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => {
            const isActive = active === index;
            return (
              <Reveal key={category.id} delay={Math.min(index * 0.03, 0.18)}>
                <button
                  type="button"
                  onClick={() => toggle(index)}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className={`flex h-full w-full flex-col rounded-md border p-4 text-left transition-colors sm:p-5 ${
                    isActive
                      ? 'border-[var(--electric-orange)]/70 bg-[var(--surface-elevated)]'
                      : 'border-[var(--border)] bg-[var(--surface-elevated)]/45 hover:border-[var(--border-strong)]'
                  }`}
                  aria-pressed={isActive}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="font-mono text-[0.62rem] tracking-[0.16em] text-[var(--electric-orange)]">
                      {category.index}
                    </span>
                    <span className="ed-label text-[0.56rem]">District {category.index}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-[1.35rem] leading-tight text-[var(--text-primary)]">
                    {category.category}
                  </h3>
                  <p className="mt-1.5 text-[0.8rem] leading-relaxed text-[var(--text-secondary)]">
                    {category.visual}
                  </p>
                  <ul
                    className="mt-3 flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[0.64rem] leading-relaxed text-[var(--text-primary)]"
                    aria-label={`${category.category} technologies`}
                  >
                    {category.technologies.map((tech) => (
                      <li key={tech} className={isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 border-t border-[var(--border)] pt-3 text-[0.78rem] leading-relaxed text-[var(--text-muted)]">
                    {category.note}
                  </p>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
