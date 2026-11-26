'use client';

// Selected Work: Obsidian Studio Showcase frames with radial glow, Desktop/Mobile interactive toggles, and direct client links.
import { useState } from 'react';
import Icon from '@/components/Icon';
import { caseStudies, otherExplorations } from '@/lib/content';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function Projects() {
  const { ref, isVisible } = useScrollAnimation();
  const [deviceView, setDeviceView] = useState<Record<string, 'desktop' | 'mobile'>>({});
  const [openDetails, setOpenDetails] = useState<Record<string, boolean>>({});

  function setCardView(id: string, mode: 'desktop' | 'mobile') {
    setDeviceView((prev) => ({ ...prev, [id]: mode }));
  }

  function toggleDetails(id: string) {
    setOpenDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section id="work" className="py-16 lg:py-24">
      <div ref={ref} className={`mx-auto max-w-[1160px] px-5 sm:px-8 section-fade ${isVisible ? 'is-visible' : 'is-pending'}`}>
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              <Icon name="sparkles" className="h-3.5 w-3.5" />
              01 / Featured Work
            </p>
            <h2 className="mt-2 font-heading text-[32px] font-bold tracking-[-0.03em] text-ink sm:text-[42px]">
              Real websites &amp; apps people use.
            </h2>
          </div>
          <p className="max-w-[420px] text-[15px] leading-[1.6] text-muted-foreground">
            Switch between <strong className="font-semibold text-ink">Desktop</strong> and <strong className="font-semibold text-ink">Mobile</strong> views on any project to inspect both experiences.
          </p>
        </div>

        {/* 2x2 Flagship Interactive Studio Cards */}
        <div className="mt-8 grid items-start gap-6 lg:grid-cols-2">
          {caseStudies.map((study) => {
            const view = deviceView[study.id] ?? 'desktop';
            const isOpen = Boolean(openDetails[study.id]);
            const isOngoing = study.status.toLowerCase().includes('ongoing');

            return (
              <article
                id={study.id}
                key={study.id}
                className="bento-card flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-card"
              >
                {/* Obsidian Studio Showcase Header */}
                <div className="group relative flex h-[238px] items-center justify-center overflow-hidden border-b border-white/10 bg-night px-4 pt-12 studio-grain sm:h-[262px]">
                  {/* Ambient radial project glow */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{ background: study.glow }}
                  />

                  {/* Top-left Status Badge */}
                  <span
                    className={`absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold backdrop-blur-sm ${
                      isOngoing
                        ? 'border-amber-400/35 bg-amber-950/75 text-amber-200'
                        : 'border-emerald-400/35 bg-emerald-950/75 text-emerald-200'
                    }`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${isOngoing ? 'bg-amber-400' : 'bg-emerald-400'}`} />
                    {study.status}
                  </span>

                  {/* Top-right Desktop / Mobile Toggle */}
                  {study.mobileImage ? (
                    <div className="absolute right-3.5 top-3.5 z-10 flex items-center gap-1 rounded-full border border-white/15 bg-black/70 p-0.5 shadow-card backdrop-blur-sm">
                      <button
                        type="button"
                        onClick={() => setCardView(study.id, 'desktop')}
                        aria-label={`Show ${study.title} desktop preview`}
                        aria-pressed={view === 'desktop'}
                        className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-all ${
                          view === 'desktop' ? 'bg-white text-ink' : 'text-white/75 hover:text-white'
                        }`}
                      >
                        <Icon name="monitor" className="h-3.5 w-3.5" />
                        Desktop
                      </button>
                      <button
                        type="button"
                        onClick={() => setCardView(study.id, 'mobile')}
                        aria-label={`Show ${study.title} mobile preview`}
                        aria-pressed={view === 'mobile'}
                        className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-all ${
                          view === 'mobile' ? 'bg-white text-ink' : 'text-white/75 hover:text-white'
                        }`}
                      >
                        <Icon name="smartphone" className="h-3.5 w-3.5" />
                        Mobile
                      </button>
                    </div>
                  ) : null}

                  {/* Framed Product Stage */}
                  {view === 'desktop' || !study.mobileImage ? (
                    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-t-xl border border-b-0 border-white/15 bg-black shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
                      <div className="flex h-5 shrink-0 items-center justify-between border-b border-white/10 bg-[#1B1B1A] px-2.5">
                        <div className="flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FF5F56]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-[#FFBD2E]" />
                          <span className="h-1.5 w-1.5 rounded-full bg-[#27C93F]" />
                        </div>
                        <span className="font-mono text-[10px] text-white/55">
                          {study.liveUrl ? study.liveUrl.replace(/^https?:\/\//, '') : 'waybond.app · preview'}
                        </span>
                        <span className="w-6" aria-hidden="true" />
                      </div>
                      <div className="relative flex-1 overflow-hidden">
                        <img
                          src={study.desktopImage}
                          alt={`${study.title} desktop view`}
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center pb-3">
                      <div className="h-full w-[124px] overflow-hidden rounded-[20px] border-[3px] border-white/25 bg-black shadow-2xl transition-transform duration-300 group-hover:scale-[1.04]">
                        <img
                          src={study.mobileImage}
                          alt={`${study.title} mobile app preview`}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Card Body in Simple Clear English */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-primary">
                      {study.index} · {study.category}
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">{study.period}</span>
                  </div>

                  <h3 className="mt-2 font-heading text-[24px] font-bold tracking-[-0.03em] text-ink">{study.title}</h3>
                  <p className="text-[14px] font-semibold text-ink-soft">{study.subtitle}</p>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted-foreground">{study.summary}</p>

                  {/* 3 Easy-to-Read Results */}
                  <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-line py-3.5">
                    {study.metrics.map((m) => (
                      <div key={m.label}>
                        <dt className="font-mono text-[15px] font-semibold tracking-tight text-ink sm:text-[17px]">{m.value}</dt>
                        <dd className="mt-0.5 text-[11px] leading-snug text-muted-foreground">{m.label}</dd>
                      </div>
                    ))}
                  </dl>

                  {/* Tech Chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-line bg-paper px-2 py-0.5 font-mono text-[11px] font-medium text-ink-soft"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {isOpen ? (
                    <ul className="mt-4 space-y-2 rounded-xl border border-line bg-paper p-4 text-[13.5px] leading-[1.55] text-ink-soft">
                      {study.highlights.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <Icon name="check" className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                    <button
                      type="button"
                      onClick={() => toggleDetails(study.id)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ink transition-colors hover:text-primary"
                    >
                      <Icon name="chevron-down" className={`h-3.5 w-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      {isOpen ? 'Hide highlights' : 'What I built'}
                    </button>

                    <div className="flex flex-wrap items-center gap-3">
                      {study.extraLinks?.map((extra) => (
                        <a
                          key={extra.url}
                          href={extra.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-mono text-xs font-medium text-ink-soft transition-colors hover:text-primary hover:underline"
                        >
                          {extra.label}
                          <Icon name="arrow-up-right" className="h-3 w-3" />
                        </a>
                      ))}
                      {study.liveUrl ? (
                        <a
                          href={study.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-[13px] font-semibold text-primary hover:underline"
                        >
                          Visit website
                          <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <span className="font-mono text-xs text-muted-foreground">In active development</span>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Quiet, compact name-only pill bar for side builds & prototypes */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-5 py-4 shadow-card">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-muted-foreground">
              <Icon name="code" className="h-3.5 w-3.5 text-primary" />
              Other prototypes &amp; experiments:
            </span>
            {otherExplorations.map((name) => (
              <span
                key={name}
                className="rounded-full border border-line bg-paper px-3 py-1 font-mono text-xs font-medium text-ink"
              >
                {name}
              </span>
            ))}
          </div>
          <span className="font-mono text-[11px] text-muted-foreground">Built while learning &amp; testing new ideas</span>
        </div>
      </div>
    </section>
  );
}
