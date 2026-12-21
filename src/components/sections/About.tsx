'use client';

import Image from 'next/image';
import { ArrowDownToLine, MapPin } from 'lucide-react';
import Reveal from '@/components/ui/Reveal';
import { about, profile } from '@/data/profile';

export default function About() {
  return (
    <section id="about" className="ed-section">
      <div className="ed-shell">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="ed-eyebrow">
                <span className="text-[var(--electric-orange)]">01</span>
                <span className="mx-2.5 text-[var(--text-muted)]/60">/</span>
                About
              </p>
              <h2 className="ed-display mt-4 max-w-[16ch]">Engineering calm in complex systems.</h2>
            </div>
            <p className="ed-lede md:max-w-[34ch] md:text-right">
              Reliability is what remains when the demo is over. I work on the layer that keeps that promise.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Portrait */}
          <Reveal className="lg:col-span-4" delay={0.05}>
            <figure>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-[var(--border)] bg-[var(--surface-elevated)]">
                <Image
                  src="/images/profile.jpg"
                  alt="Portrait of Shashidhar Biradar"
                  fill
                  priority
                  sizes="(min-width: 1024px) 32vw, 100vw"
                  className="ed-photo object-cover object-[50%_24%]"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/10 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="text-base font-medium text-[var(--text-primary)]">{profile.name}</p>
                    <p className="text-sm text-[var(--text-secondary)]">{profile.title}</p>
                  </div>
                  <span className="hidden h-8 items-center rounded-sm border border-[var(--border-strong)] bg-[var(--bg)]/40 px-2.5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-[var(--text-secondary)] backdrop-blur-sm sm:flex">
                    Pune, IN
                  </span>
                </div>
              </div>
              <figcaption className="mt-3 flex items-center justify-between gap-4">
                <span className="ed-label">Pune, Maharashtra · 2025</span>
                <a
                  href={profile.resumePublic}
                  download
                  className="inline-flex items-center gap-1.5 text-sm text-[var(--text-secondary)] transition-colors hover:text-[var(--electric-orange)]"
                >
                  <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                  Resume
                </a>
              </figcaption>
            </figure>
          </Reveal>

          {/* Biography */}
          <div className="lg:col-span-8">
            <Reveal delay={0.1}>
              <div className="space-y-4 text-[0.98rem] leading-[1.8] text-[var(--text-secondary)]">
                <p className="text-[1.1rem] leading-[1.7] text-[var(--text-primary)]">{about.intro}</p>
                {about.body.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <dl className="mt-7 border-t border-[var(--border)]">
                {about.facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid gap-1 border-b border-[var(--border)] py-3 sm:grid-cols-[8.5rem_1fr] sm:gap-6"
                  >
                    <dt className="ed-label pt-0.5">{fact.label}</dt>
                    <dd className="text-sm text-[var(--text-primary)]">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="ed-display-sm">What I work on</h3>
                  <span className="ed-label hidden sm:block">{about.disciplines.length} disciplines</span>
                </div>
                <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
                  {about.disciplines.map((item, index) => (
                    <div
                      key={item.title}
                      className="group border-t border-[var(--border)] py-4 transition-colors hover:border-[var(--border-strong)]"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[0.6rem] tracking-[0.14em] text-[var(--electric-orange)]/70">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        <h4 className="text-[0.92rem] font-medium text-[var(--text-primary)]">{item.title}</h4>
                      </div>
                      <p className="mt-1.5 pl-[1.75rem] text-[0.82rem] leading-relaxed text-[var(--text-muted)]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href={profile.resumePublic} download className="ed-btn">
                  <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                  Download resume
                </a>
                <span className="flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {profile.location}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
