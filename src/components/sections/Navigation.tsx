'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, FileText, Menu, X } from 'lucide-react';
import { navigation, profile } from '@/data/profile';
import { useScroll } from '@/lib/ScrollContext';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const { activeSection } = useScroll();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const bar = progressRef.current;
    if (!bar) return;
    const tween = gsap.to(bar, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        start: 0,
        end: 'max',
        scrub: 0.3,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', close);
    return () => window.removeEventListener('keydown', close);
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-300 ${
        isScrolled
          ? 'bg-[var(--bg)]/95 backdrop-blur-xl border-b border-[var(--border)]'
          : 'bg-[var(--bg)]/80 backdrop-blur-xl border-b border-transparent'
      }`}
    >
      <nav className="ed-shell h-full flex items-center justify-between" aria-label="Main navigation">
        <Link
          href="#home"
          className="group flex items-center gap-3 rounded-sm py-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-orange)]"
          aria-label={`${profile.name} — home`}
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-mono text-[0.65rem] font-semibold tracking-[0.08em] text-[var(--electric-orange)]">
            SB
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-mono text-[0.68rem] uppercase tracking-[0.2em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--electric-orange)]">
              Isometric
            </span>
            <span className="mt-1 font-mono text-[0.52rem] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              Reliability in motion
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navigation.map((item) => {
            const active = activeSection === item.href.slice(1);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-sm px-3 py-2 text-[0.82rem] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-orange)] ${
                  active
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className="absolute inset-x-3 -bottom-0.5 h-px bg-[var(--electric-orange)]"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href={profile.resumePublic}
            download
            className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--surface-elevated)] px-3.5 py-2 text-[0.82rem] text-[var(--text-primary)] transition-colors hover:border-[var(--electric-orange)] hover:text-[var(--electric-orange)]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Resume
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--electric-orange)]"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--electric-orange)]"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md text-[var(--text-secondary)] transition-colors hover:text-[var(--electric-orange)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--electric-orange)] lg:hidden"
          onClick={() => setIsMobileMenuOpen((v) => !v)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* scroll progress line */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden" aria-hidden="true">
        <div
          ref={progressRef}
          className="h-full w-full origin-left scale-x-0 bg-[var(--electric-orange)]"
        />
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="absolute inset-x-0 top-16 max-h-[calc(100svh-4rem)] overflow-y-auto border-b border-[var(--border)] bg-[var(--bg)] px-4 py-5 shadow-[0_24px_60px_rgba(0,0,0,0.55)] lg:hidden"
          >
            <div className="flex flex-col">
              {navigation.map((item) => {
                const active = activeSection === item.href.slice(1);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center justify-between border-b border-[var(--border)] py-3 text-base ${
                      active ? 'text-[var(--electric-orange)]' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {item.label}
                    <span className="font-mono text-[0.6rem] text-[var(--text-muted)]">
                      {String(navigation.indexOf(item) + 1).padStart(2, '0')}
                    </span>
                  </Link>
                );
              })}
            </div>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={profile.resumePublic}
                download
                onClick={() => setIsMobileMenuOpen(false)}
                className="ed-btn flex-1"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View resume
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-strong)] text-[var(--text-secondary)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-11 w-11 items-center justify-center rounded-md border border-[var(--border-strong)] text-[var(--text-secondary)]"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
