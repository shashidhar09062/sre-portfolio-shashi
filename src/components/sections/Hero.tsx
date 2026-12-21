'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowDown, ArrowRight, Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { MotionDiv } from '@/components/ui/Motion';
import IsoCanvas from '@/components/3d/kit/IsoCanvas';
import HeroWorld, { type InspectId } from '@/components/3d/kit/scenes/HeroWorld';
import { profile } from '@/data/profile';

const INSPECT: Record<InspectId, { title: string; desc: string }> = {
  datacentre: { title: 'Server infrastructure', desc: 'Compute resources supporting application workloads.' },
  kubernetes: { title: 'Kubernetes', desc: 'Container orchestration and workload management.' },
  containers: { title: 'Containers', desc: 'Packaged services that deploy the same way everywhere.' },
  gateway: { title: 'Network gateway', desc: 'Routes incoming traffic to application services.' },
  observability: { title: 'Observability', desc: 'Collects metrics and operational signals.' },
  pipeline: { title: 'Deployment pipeline', desc: 'Moves application changes through build and deployment stages.' },
  powercooling: { title: 'Power and cooling', desc: 'Keeps compute hardware in a safe operating range.' },
  cloud: { title: 'Cloud platform', desc: 'Managed compute, storage and network boundaries.' },
  security: { title: 'Security gate', desc: 'Controls access and inspects incoming traffic.' },
};

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
};

export default function Hero() {
  const [inspect, setInspect] = useState<InspectId | null>(null);
  const active = inspect ? INSPECT[inspect] : null;

  return (
    <section id="home" className="relative overflow-hidden bg-[var(--bg)] pt-16 lg:min-h-[100svh]">
      <div className="relative flex flex-col lg:min-h-[calc(100svh-4rem)] lg:justify-center lg:py-16">
        {/* readability overlays (desktop full-bleed scene only) */}
        <div
          className="pointer-events-none absolute inset-0 z-[5] hidden lg:block"
          style={{
            background:
              'linear-gradient(90deg, var(--bg) 0%, rgba(23,25,28,0.95) 30%, rgba(23,25,28,0.62) 50%, rgba(23,25,28,0.08) 76%, rgba(23,25,28,0) 100%)',
          }}
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] hidden h-36 bg-gradient-to-t from-[var(--bg)] to-transparent lg:block" aria-hidden="true" />

        {/* Intro text */}
        <div className="ed-shell pointer-events-none relative z-10">
          <div className="grid w-full grid-cols-12">
            <div className="pointer-events-auto col-span-12 lg:col-span-7 xl:col-span-6">
              <MotionDiv {...fadeUp} transition={{ duration: 0.55, delay: 0.05 }}>
                <div className="flex items-center gap-4">
                  <div className="relative h-[88px] w-[72px] shrink-0 overflow-hidden rounded-sm border border-[var(--border-strong)] bg-[var(--surface-elevated)]">
                    <Image
                      src="/images/profile.jpg"
                      alt="Portrait of Shashidhar Biradar"
                      fill
                      priority
                      sizes="72px"
                      className="ed-photo object-cover object-[50%_22%]"
                    />
                  </div>
                  <div>
                    <p className="flex items-center gap-2 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-[var(--electric-orange)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--electric-orange)] animate-pulse-dot" aria-hidden="true" />
                      Isometric — Reliability in motion
                    </p>
                    <p className="mt-2 font-mono text-[0.78rem] uppercase tracking-[0.18em] text-[var(--text-primary)]">
                      {profile.name}
                    </p>
                    <p className="mt-1 font-mono text-[0.64rem] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                      {profile.title}
                    </p>
                  </div>
                </div>
              </MotionDiv>

              <MotionDiv {...fadeUp} transition={{ duration: 0.6, delay: 0.15 }} className="mt-5 lg:mt-7">
                <h1 className="font-display text-[clamp(2.35rem,6.2vw,5.2rem)] leading-[0.98] tracking-[-0.02em] text-[var(--text-primary)]">
                  Engineering systems
                  <br />
                  that <span className="text-[var(--electric-orange)]">stay reliable.</span>
                </h1>
              </MotionDiv>

              <MotionDiv {...fadeUp} transition={{ duration: 0.6, delay: 0.25 }} className="mt-4 max-w-[54ch] lg:mt-6">
                <p className="text-[1.02rem] leading-[1.75] text-[var(--text-secondary)] sm:text-[1.08rem]">
                  {profile.supportingStatement}
                </p>
              </MotionDiv>
            </div>
          </div>
        </div>

        {/* 3D scene: compact panel between intro and actions on mobile, full-bleed background on desktop */}
        <div className="relative z-0 border-y border-[var(--border)] lg:absolute lg:inset-0 lg:border-0">
          <IsoCanvas
            className="h-[300px] w-full sm:h-[380px] lg:h-full"
            fitWidth={46}
            fitHeight={27}
            compactFitWidth={33}
            compactFitHeight={28}
            lookY={1.4}
            priority
            onPointerMissed={() => setInspect(null)}
            ariaLabel="Isometric infrastructure world: a central data centre connected to a Kubernetes cluster, container yard, ingress gateway, observability tower and deployment pipeline, with signal paths lighting up between them."
          >
            <HeroWorld
              onInspect={(id) => setInspect((prev) => (prev === id ? prev : id))}
            />
          </IsoCanvas>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[var(--bg)]/95 via-[var(--bg)]/65 to-transparent px-3 pb-2.5 pt-10 lg:hidden">
            {active ? (
              <p className="max-w-[78%] text-[0.72rem] leading-snug text-[var(--text-secondary)]">
                <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-[var(--accent-bright)]">
                  {active.title}
                </span>
                <br />
                {active.desc}
              </p>
            ) : (
              <p className="font-mono text-[0.56rem] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Live infrastructure map · tap a structure to inspect
              </p>
            )}
          </div>
        </div>

        {/* Actions + contact */}
        <div className="ed-shell pointer-events-none relative z-10">
          <div className="grid w-full grid-cols-12">
            <div className="pointer-events-auto col-span-12 pt-5 lg:col-span-7 lg:pt-0 xl:col-span-6">
              <MotionDiv {...fadeUp} transition={{ duration: 0.6, delay: 0.35 }} className="mt-6 flex flex-wrap gap-3 lg:mt-8">
                <a href="#projects" className="ed-btn group">
                  Explore my work
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </a>
                <a href={profile.resumePublic} download className="ed-btn-secondary">
                  <Download className="h-4 w-4" aria-hidden="true" />
                  View resume
                </a>
                <a href="#contact" className="ed-btn-ghost">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Contact me
                </a>
              </MotionDiv>

              <MotionDiv {...fadeUp} transition={{ duration: 0.6, delay: 0.45 }} className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 pb-8 lg:mt-8 lg:pb-0">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-[0.82rem] text-[var(--text-secondary)] transition-colors hover:text-[var(--electric-orange)]"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  {profile.email}
                </a>
                <span className="inline-flex items-center gap-2 text-[0.82rem] text-[var(--text-secondary)]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  {profile.location}
                </span>
                <span className="flex items-center gap-2">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--electric-orange)]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--electric-orange)]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                  </a>
                </span>
              </MotionDiv>
            </div>
          </div>
        </div>
      </div>

      {/* scene inspector */}
      <div className="pointer-events-none absolute bottom-16 right-6 z-20 hidden w-[272px] lg:block xl:bottom-20 xl:right-10">
        <div className="rounded-sm border border-[var(--border)] bg-[#1B1F22]/85 px-4 py-3 backdrop-blur-sm transition-colors duration-300">
          {active ? (
            <>
              <p className="flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.18em] text-[var(--accent-bright)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-bright)]" aria-hidden="true" />
                {active.title}
              </p>
              <p className="mt-1.5 text-[0.78rem] leading-snug text-[var(--text-secondary)]">{active.desc}</p>
            </>
          ) : (
            <>
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-[var(--text-primary)]">
                Live infrastructure map
              </p>
              <p className="mt-1.5 text-[0.74rem] leading-snug text-[var(--text-muted)]">
                Hover over a structure in the scene to inspect it.
              </p>
              <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1.5">
                {['Data centre', 'Kubernetes', 'Gateway', 'Observability', 'Pipeline'].map((label) => (
                  <span key={label} className="flex items-center gap-1.5 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-[var(--text-secondary)]">
                    <span className="h-1 w-1 rounded-full bg-[var(--electric-orange)]" aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-5 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-[var(--text-muted)] transition-colors hover:text-[var(--electric-orange)] lg:flex"
        aria-label="Scroll to About"
      >
        <span className="font-mono text-[0.56rem] uppercase tracking-[0.22em]">Scroll</span>
        <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
    </section>
  );
}
