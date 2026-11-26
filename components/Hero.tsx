'use client';

// Hero: Simple English editorial pitch, Obsidian interactive Desktop/Mobile live product showcase with PiP preview, and client brand ticker.
import { useEffect, useState } from 'react';
import Icon, { type IconName } from '@/components/Icon';
import { owner, sitesShipped } from '@/lib/content';

type SpotlightTab = {
  id: string;
  label: string;
  badge: string;
  title: string;
  subtitle: string;
  domain: string;
  glow: string;
  desktopImage: string;
  mobileImage: string;
  url?: string;
  statText: string;
  statIcon: IconName;
  targetAnchor: string;
};

const spotlightTabs: SpotlightTab[] = [
  {
    id: 'flymeds',
    label: 'FlyMeds',
    badge: 'Live Store',
    title: 'Online Pharmacy · 5,200+ Medicines',
    subtitle: 'Search results in 28ms, prescription upload, and smooth checkout.',
    domain: 'flymeds.in',
    glow: 'radial-gradient(circle at 50% 0%, rgba(16, 185, 129, 0.28), transparent 72%)',
    desktopImage: '/previews/flymeds-desktop.jpg',
    mobileImage: '/previews/flymeds-mobile.jpg',
    url: 'https://flymeds.in',
    statText: '15x faster search',
    statIcon: 'zap',
    targetAnchor: '#flymeds',
  },
  {
    id: 'drive-shine',
    label: 'Drive Shine',
    badge: '12 Cities',
    title: 'Car Inspection Website & Android App',
    subtitle: 'Works completely offline in parking garages with instant PDF reports.',
    domain: 'driveshine.co.in',
    glow: 'radial-gradient(circle at 50% 0%, rgba(239, 68, 68, 0.25), transparent 72%)',
    desktopImage: '/previews/driveshine-desktop.jpg',
    mobileImage: '/previews/driveshine-mobile.jpg',
    url: 'https://driveshine.co.in',
    statText: '680+ audits done',
    statIcon: 'shield',
    targetAnchor: '#drive-shine',
  },
  {
    id: 'waybond',
    label: 'WayBond',
    badge: 'Startup Build',
    title: 'Social Travel App & Website (Ongoing)',
    subtitle: 'Plan trips together, vote on itineraries, and chat with companions.',
    domain: 'waybond · active build',
    glow: 'radial-gradient(circle at 50% 0%, rgba(249, 115, 22, 0.26), transparent 72%)',
    desktopImage: '/previews/waybond-desktop.jpg',
    mobileImage: '/previews/waybond-mobile.jpg',
    statText: '82 screens · 57 APIs',
    statIcon: 'smartphone',
    targetAnchor: '#waybond',
  },
  {
    id: 'client-platforms',
    label: 'Nova Sitara',
    badge: '60+ Sites',
    title: 'Business Portals & Ordering Platforms',
    subtitle: 'Custom admin panels, live kitchen orders, and company websites.',
    domain: 'novasitara.com',
    glow: 'radial-gradient(circle at 50% 0%, rgba(139, 92, 246, 0.28), transparent 72%)',
    desktopImage: '/previews/novasitara-desktop.jpg',
    mobileImage: '/previews/novasitara-mobile.jpg',
    url: 'https://novasitara.com',
    statText: `${sitesShipped}+ live launches`,
    statIcon: 'globe',
    targetAnchor: '#client-platforms',
  },
];

const marqueeBrands = [
  'FlyMeds · Pharmacy',
  'Drive Shine · Auto PDI',
  'WayBond · Social Travel',
  'Nova Sitara · Consulting',
  'Palavu Centre · Ordering',
  'Brent Street Pizza · AU',
  'Story Online · Apparel',
  'TelicomLink · Networks',
  'Aikya Spaces · Interiors',
  'The Market Titans · Finance',
  'Almacura · Healthcare',
];

export default function Hero() {
  const [activeId, setActiveId] = useState<string>('flymeds');
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
  const [autoPlay, setAutoPlay] = useState<boolean>(true);
  const [copied, setCopied] = useState(false);

  const active = spotlightTabs.find((tab) => tab.id === activeId) ?? spotlightTabs[0];

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const currentIndex = spotlightTabs.findIndex((t) => t.id === prev);
        return spotlightTabs[(currentIndex + 1) % spotlightTabs.length].id;
      });
    }, 5500);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  function selectTab(id: string) {
    setAutoPlay(false);
    setActiveId(id);
  }

  function selectView(mode: 'desktop' | 'mobile') {
    setAutoPlay(false);
    setViewMode(mode);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(owner.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${owner.email}`;
    }
  }

  const quickStats: { icon: IconName; value: string; label: string }[] = [
    { icon: 'globe', value: `${sitesShipped}+`, label: 'Live client websites launched across 4 countries' },
    { icon: 'zap', value: '28ms', label: 'Instant medicine search across 5,200+ items' },
    { icon: 'smartphone', value: '680+', label: 'Offline car inspections & 15,700+ photos' },
    { icon: 'map-pin', value: '4 Countries', label: 'India, UK, United States & Australia' },
  ];

  return (
    <section
      id="home"
      className="relative overflow-x-clip engineering-grid border-b border-line pb-10 pt-[88px] lg:pb-12 lg:pt-[104px]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-paper/30 via-transparent to-paper"
      />

      <div className="relative mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-10">
          {/* Left column: Simple clear pitch + visible CTAs */}
          <div className="flex min-w-0 flex-col items-start">
            <div className="hero-stagger inline-flex max-w-full items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[11px] font-medium text-ink-soft shadow-card">
              <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
              <span className="truncate">Open to Full-Time Roles &amp; Freelance Work · Hyderabad</span>
            </div>

            <h1 className="hero-stagger hero-delay-1 mt-5 font-heading text-[36px] font-bold leading-[1.06] tracking-[-0.04em] text-ink sm:text-[48px] lg:text-[54px]">
              I build fast websites, mobile apps &amp; <span className="text-primary">clean software.</span>
            </h1>

            <p className="hero-stagger hero-delay-2 mt-4 max-w-[540px] text-[15.5px] leading-[1.65] text-ink-soft sm:text-[17px]">
              Hi, I&apos;m <strong className="font-semibold text-ink">Varun Tej Reddy</strong>—a Full Stack &amp; Mobile Software Engineer. Across <strong className="font-semibold text-ink">StaffArc</strong> and freelance projects, I&apos;ve launched <strong className="font-semibold text-ink">{sitesShipped}+ real websites</strong>, online stores, and mobile apps from start to finish.
            </p>

            {/* Primary CTA actions wrapping cleanly at 390px */}
            <div className="hero-stagger hero-delay-3 mt-6 flex w-full flex-wrap items-center gap-2.5">
              <a
                href="#work"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-5 text-[13.5px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-primary"
              >
                <Icon name="layers" className="h-4 w-4" />
                See my work
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex h-11 max-w-full shrink-0 items-center justify-center gap-2 rounded-full border border-line bg-surface px-4 font-mono text-[11.5px] font-medium text-ink transition-all hover:border-ink/40"
              >
                <Icon
                  name={copied ? 'check' : 'copy'}
                  className={`h-3.5 w-3.5 ${copied ? 'text-emerald-600' : 'text-primary'}`}
                />
                <span className="truncate">{copied ? 'Copied email!' : owner.email}</span>
              </button>

              <a
                href="/resume"
                className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-full px-3 text-[13.5px] font-semibold text-ink-soft transition-colors hover:text-primary"
              >
                <Icon name="file-text" className="h-3.5 w-3.5" />
                Resume
              </a>
            </div>
          </div>

          {/* Right column: Dark Obsidian Studio Showcase with Desktop/Mobile + Floating Phone PiP */}
          <div className="hero-stagger hero-delay-4 min-w-0 w-full rounded-2xl border border-white/10 bg-night p-4 text-white shadow-elevated studio-grain sm:p-5">
            {/* Project tabs + Play/Pause cycle */}
            <div className="flex items-center gap-1.5">
              <div
                className="grid min-w-0 flex-1 grid-cols-4 gap-1 rounded-xl border border-white/10 bg-white/5 p-1"
                role="tablist"
                aria-label="Project previews"
              >
                {spotlightTabs.map((tab) => {
                  const isActive = tab.id === active.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => selectTab(tab.id)}
                      className={`min-w-0 truncate rounded-lg px-1 py-1.5 font-mono text-[10px] font-semibold tracking-tight transition-all sm:text-[11px] ${
                        isActive ? 'bg-white text-ink shadow-card' : 'text-white/65 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setAutoPlay((prev) => !prev)}
                aria-label={autoPlay ? 'Pause slideshow' : 'Play slideshow'}
                title={autoPlay ? 'Pause auto-rotate' : 'Resume auto-rotate'}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/75 transition-colors hover:bg-white/15 hover:text-white"
              >
                <Icon name={autoPlay ? 'pause' : 'play'} className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Interactive Title + Web/Phone Device Toggle */}
            <div className="mt-3.5 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate font-heading text-[14.5px] font-bold text-white sm:text-[15.5px]">{active.title}</p>
                <p className="truncate text-[12px] text-white/65">{active.subtitle}</p>
              </div>

              <div
                className="flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/5 p-0.5"
                role="group"
                aria-label="Switch device view"
              >
                <button
                  type="button"
                  onClick={() => selectView('desktop')}
                  aria-label="Desktop view"
                  aria-pressed={viewMode === 'desktop'}
                  className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-all ${
                    viewMode === 'desktop' ? 'bg-white text-ink' : 'text-white/70 hover:text-white'
                  }`}
                >
                  <Icon name="monitor" className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Web</span>
                </button>
                <button
                  type="button"
                  onClick={() => selectView('mobile')}
                  aria-label="Mobile view"
                  aria-pressed={viewMode === 'mobile'}
                  className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[11px] font-semibold transition-all ${
                    viewMode === 'mobile' ? 'bg-white text-ink' : 'text-white/70 hover:text-white'
                  }`}
                >
                  <Icon name="smartphone" className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Phone</span>
                </button>
              </div>
            </div>

            {/* Obsidian Studio Visual Stage */}
            <div className="group relative mt-3.5 flex h-[235px] items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black/50 sm:h-[258px]">
              {/* Dynamic ambient color spotlight per active product */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: active.glow }} />

              {viewMode === 'desktop' ? (
                <div className="relative h-full w-full p-2.5 pb-0 sm:p-3.5 sm:pb-0">
                  {/* Framed Browser Window */}
                  <div className="flex h-full w-full flex-col overflow-hidden rounded-t-xl border border-white/15 bg-black shadow-2xl">
                    <div className="flex h-6 shrink-0 items-center justify-between border-b border-white/10 bg-[#1B1B1A] px-3">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-[#FF5F56]" />
                        <span className="h-2 w-2 rounded-full bg-[#FFBD2E]" />
                        <span className="h-2 w-2 rounded-full bg-[#27C93F]" />
                      </div>
                      <span className="truncate font-mono text-[10px] text-white/60">{active.domain}</span>
                      <a
                        href={active.url ?? active.targetAnchor}
                        target={active.url ? '_blank' : undefined}
                        rel={active.url ? 'noreferrer' : undefined}
                        aria-label={`Open ${active.label}`}
                        className="inline-flex items-center gap-0.5 font-mono text-[10px] font-semibold text-accent-light hover:text-white"
                      >
                        {active.url ? 'Live' : 'Details'}
                        <Icon name="arrow-up-right" className="h-2.5 w-2.5" />
                      </a>
                    </div>
                    <div className="relative flex-1 overflow-hidden">
                      <img
                        key={`${active.id}-desktop`}
                        src={active.desktopImage}
                        alt={`${active.label} website preview`}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  {/* Interactive Floating Phone PiP — click to switch to full Phone mode */}
                  <button
                    type="button"
                    onClick={() => selectView('mobile')}
                    aria-label={`Switch to ${active.label} phone view`}
                    title="Click to inspect mobile app preview"
                    className="absolute bottom-2.5 right-4 hidden aspect-[9/17] w-[82px] overflow-hidden rounded-[14px] border-2 border-white/25 bg-black shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-accent-light sm:block"
                  >
                    <img
                      key={`${active.id}-pip`}
                      src={active.mobileImage}
                      alt={`${active.label} phone preview`}
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                </div>
              ) : (
                <div className="relative flex h-full w-full items-center justify-center p-3">
                  <div className="h-full w-[134px] overflow-hidden rounded-[20px] border-[3px] border-white/25 bg-black shadow-2xl transition-transform duration-300 group-hover:scale-[1.03]">
                    <img
                      key={`${active.id}-mobile`}
                      src={active.mobileImage}
                      alt={`${active.label} mobile preview`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>

                  <a
                    href={active.url ?? active.targetAnchor}
                    target={active.url ? '_blank' : undefined}
                    rel={active.url ? 'noreferrer' : undefined}
                    className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/80 px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-sm transition-colors hover:bg-primary"
                  >
                    {active.url ? 'Visit live' : 'View details'}
                    <Icon name="arrow-up-right" className="h-3 w-3" />
                  </a>
                </div>
              )}

              {/* Floating badge symbol on bottom-left */}
              <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/80 px-3 py-1 font-mono text-[11px] font-semibold text-white shadow-card backdrop-blur-sm">
                <Icon name={active.statIcon} className="h-3.5 w-3.5 text-accent-light" />
                {active.statText}
              </div>
            </div>
          </div>
        </div>

        {/* Clean 4-column Proof Rail */}
        <dl className="mt-9 grid grid-cols-2 border-t border-line pt-6 lg:grid-cols-4 lg:gap-6">
          {quickStats.map((item, idx) => (
            <div
              key={item.label}
              className={`py-2 ${idx % 2 === 1 ? 'border-l border-line pl-4 lg:pl-6' : 'pr-3'} ${
                idx >= 2 ? 'lg:border-l lg:border-line lg:pl-6' : ''
              }`}
            >
              <dt className="flex items-center gap-2 font-heading text-[24px] font-bold tracking-[-0.03em] text-ink sm:text-[32px]">
                <Icon name={item.icon} className="h-5 w-5 text-primary" />
                {item.value}
              </dt>
              <dd className="mt-1 text-[13px] leading-[1.45] text-muted-foreground">{item.label}</dd>
            </div>
          ))}
        </dl>

        {/* Smooth Client Launches Ribbon */}
        <div className="marquee mt-6 overflow-hidden rounded-full border border-line bg-surface/95 py-2.5 shadow-card">
          <div className="marquee-track flex w-max items-center gap-6 px-4">
            {[...marqueeBrands, ...marqueeBrands].map((brand, idx) => (
              <a
                key={`${brand}-${idx}`}
                href="#shipped"
                className="inline-flex shrink-0 items-center gap-2.5 font-mono text-[11.5px] font-medium text-ink-soft transition-colors hover:text-primary"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
                {brand}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
