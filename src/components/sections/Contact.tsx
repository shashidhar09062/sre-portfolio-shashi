'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import IsoCanvas from '@/components/3d/kit/IsoCanvas';
import ContactGateway from '@/components/3d/kit/scenes/ContactGateway';
import Reveal from '@/components/ui/Reveal';
import { contact, profile } from '@/data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const channels = contact.channels.filter((c) => c.id !== 'email');

  return (
    <section id="contact" className="ed-section">
      <div className="ed-shell">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="ed-eyebrow">
                <span className="text-[var(--electric-orange)]">07</span>
                <span className="mx-2.5 text-[var(--text-muted)]/60">/</span>
                Contact
              </p>
              <h2 className="ed-display mt-4 max-w-[14ch]">{contact.headline}</h2>
            </div>
            <p className="ed-lede md:max-w-[36ch] md:text-right">{contact.intro}</p>
          </div>
        </Reveal>

        <div className="mt-9 grid gap-7 lg:grid-cols-12 lg:gap-10">
          {/* Contact details */}
          <div className="lg:col-span-6">
            <Reveal delay={0.05}>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/45 p-4 sm:p-5">
                <div className="min-w-0">
                  <p className="ed-label">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1.5 flex items-center gap-2 break-all text-[1.02rem] text-[var(--text-primary)] transition-colors hover:text-[var(--electric-orange)] sm:text-[1.15rem]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[var(--electric-orange)]" aria-hidden="true" />
                    {profile.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3 text-xs text-[var(--text-secondary)] transition-colors hover:border-[var(--electric-orange)] hover:text-[var(--electric-orange)]"
                  aria-label={copied ? 'Email copied' : 'Copy email address'}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" /> Copy
                    </>
                  )}
                </button>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {channels.map((channel) => {
                  const Icon =
                    channel.icon === 'github' ? Github : channel.icon === 'linkedin' ? Linkedin : MapPin;
                  const inner = (
                    <>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[var(--border)] text-[var(--text-secondary)]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="ed-label block">{channel.label}</span>
                        <span className="mt-0.5 block truncate text-[0.84rem] text-[var(--text-primary)]">
                          {channel.value}
                        </span>
                      </span>
                      {channel.href && (
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                      )}
                    </>
                  );
                  return (
                    <li key={channel.id}>
                      {channel.href ? (
                        <a
                          href={channel.href}
                          target={channel.external ? '_blank' : undefined}
                          rel={channel.external ? 'noopener noreferrer' : undefined}
                          className="flex h-full items-center gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/45 p-3.5 transition-colors hover:border-[var(--electric-orange)]/60"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="flex h-full items-center gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/45 p-3.5">
                          {inner}
                        </div>
                      )}
                    </li>
                  );
                })}
                <li>
                  <a
                    href={profile.resumePublic}
                    download
                    className="flex h-full items-center gap-3 rounded-md border border-[var(--border)] bg-[var(--surface-elevated)]/45 p-3.5 transition-colors hover:border-[var(--electric-orange)]/60"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[var(--border)] text-[var(--text-secondary)]">
                      <FileText className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="ed-label block">Resume</span>
                      <span className="mt-0.5 block text-[0.84rem] text-[var(--text-primary)]">
                        Public PDF · 2 pages
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--electric-orange)] animate-pulse-dot" aria-hidden="true" />
                  Open to SRE opportunities
                </span>
                <span className="text-xs text-[var(--text-muted)]">Remote &amp; hybrid · Pune</span>
                <span className="text-xs text-[var(--text-muted)]">Immediate to 30 days</span>
              </div>
            </Reveal>
          </div>

          {/* 200 OK gateway scene */}
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <figure className="overflow-hidden rounded-md border border-[var(--border)] bg-[var(--panel-inset)]">
                <IsoCanvas
                  className="h-[280px] w-full sm:h-[320px] lg:h-[350px]"
                  fitWidth={19}
                  fitHeight={14}
                  lookY={2.6}
                  ariaLabel="Isometric 200 OK gateway: requests from a left server rack pass through a gateway and return a healthy response to a right server rack. A 200 OK marker sits above the gateway."
                >
                  <ContactGateway />
                </IsoCanvas>
                <figcaption className="flex flex-col gap-2 border-t border-[var(--border)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="flex items-center gap-2 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-[var(--text-primary)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--ok)]" aria-hidden="true" />
                      {contact.statusCode} · Gateway healthy
                    </p>
                    <p className="mt-1 text-[0.78rem] text-[var(--text-muted)]">
                      Requests enter through the gateway, pass validation and return a healthy response.
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Illustrative model
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
