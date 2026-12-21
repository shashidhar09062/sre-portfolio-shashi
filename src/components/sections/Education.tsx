'use client';

import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { education, profile } from '@/data/profile';

export default function Education() {
  return (
    <section id="education" className="ed-section ed-section-alt">
      <div className="ed-shell">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="ed-eyebrow">
                <span className="text-[var(--electric-orange)]">06</span>
                <span className="mx-2.5 text-[var(--text-muted)]/60">/</span>
                Education &amp; Training
              </p>
              <h2 className="ed-display mt-4 max-w-[17ch]">Foundations, then deliberate practice.</h2>
            </div>
            <p className="ed-lede md:max-w-[32ch] md:text-right">
              Formal education and structured training — described as training, not as certifications.
            </p>
          </div>
        </Reveal>

        <div className="mt-9 grid gap-7 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal delay={0.05}>
              <div className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/45 p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <p className="ed-label">Degree</p>
                  <span className="font-mono text-[0.62rem] tracking-[0.16em] text-[var(--electric-orange)]">
                    {education.degree.year}
                  </span>
                </div>
                <h3 className="ed-display-sm mt-3.5">
                  {education.degree.title}
                  <span className="block text-[var(--text-secondary)]">{education.degree.field}</span>
                </h3>
                <p className="mt-4 text-[0.95rem] text-[var(--text-primary)]">{education.degree.institution}</p>
                <dl className="mt-5 grid grid-cols-2 border-t border-[var(--border)]">
                  <div className="border-b border-r border-[var(--border)] py-3 pr-4">
                    <dt className="ed-label">Graduated</dt>
                    <dd className="mt-1 font-mono text-sm text-[var(--text-primary)]">{education.degree.year}</dd>
                  </div>
                  <div className="border-b border-[var(--border)] py-3 pl-4">
                    <dt className="ed-label">CGPA</dt>
                    <dd className="mt-1 font-mono text-sm text-[var(--text-primary)]">{education.degree.cgpa}</dd>
                  </div>
                </dl>
                <p className="mt-4 text-[0.84rem] leading-relaxed text-[var(--text-muted)]">
                  {education.degree.description}
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="ed-display-sm">Professional training</h3>
                <span className="ed-label">{education.training.length} programmes · IT Skill Nest</span>
              </div>
            </Reveal>

            <div className="mt-4 space-y-3">
              {education.training.map((item, index) => (
                <Reveal key={item.title} delay={Math.min(0.08 + index * 0.05, 0.22)}>
                  <article className="rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/45 p-4 transition-colors hover:border-[var(--border-strong)] sm:p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="text-[0.95rem] font-medium leading-snug text-[var(--text-primary)]">
                          {item.title}
                        </h4>
                        <p className="mt-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          {item.provider}
                        </p>
                      </div>
                      <span className="font-mono text-[0.6rem] text-[var(--text-muted)]/70">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-2.5 max-w-[62ch] text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[0.62rem] text-[var(--text-muted)]">
                      {item.topics.map((topic) => (
                        <li key={topic}>{topic}</li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.18}>
              <p className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--text-muted)]" aria-hidden="true" />
                These are completed training programmes. No certification exams have been claimed here.
              </p>
              <a
                href={profile.resumePublic}
                download
                className="mt-4 inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--electric-orange)]"
              >
                Education and training on the resume
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
