import Link from 'next/link';
import { Github, Linkedin, Mail, FileText } from 'lucide-react';
import { navigation, profile } from '@/data/profile';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[#141618]">
      <div className="ed-shell py-10 lg:py-12">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-[var(--border-strong)] bg-[var(--surface-elevated)] font-mono text-[0.68rem] font-semibold tracking-[0.08em] text-[var(--electric-orange)]">
                SB
              </span>
              <div>
                <p className="font-display text-[1.55rem] leading-none text-[var(--text-primary)]">
                  {profile.name}
                </p>
                <p className="mt-1.5 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  {profile.title} · {profile.location}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-[38ch] text-[0.82rem] leading-relaxed text-[var(--text-secondary)]">
              Isometric — reliability in motion. An interactive map of cloud infrastructure, deployments, observability and recovery.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-4">
            <p className="ed-label">Sections</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2">
              {navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[0.84rem] text-[var(--text-secondary)] transition-colors hover:text-[var(--electric-orange)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="ed-label">Connect</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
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
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--electric-orange)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <a
              href={profile.resumePublic}
              download
              className="mt-3 inline-flex items-center gap-2 text-[0.84rem] text-[var(--text-secondary)] transition-colors hover:text-[var(--electric-orange)]"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              Resume (public PDF)
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[var(--border)] pt-5 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em]">
            Built with Next.js · TypeScript · Tailwind CSS · Three.js · GSAP
          </p>
        </div>
      </div>
    </footer>
  );
}
