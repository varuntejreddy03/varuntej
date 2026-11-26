'use client';

// Live Websites Directory: Dark Obsidian gallery with uniform 2x4 visual grid, interactive Preview Lightbox, and separated archive index.
import { useEffect, useMemo, useState } from 'react';
import Icon from '@/components/Icon';
import { displayHost } from '@/lib/preview';
import { industryCounts, shippedCountries, shippedSites, type Industry, type ShippedSite } from '@/lib/shipped';

const INITIAL_VISIBLE = 8;

export default function Shipped() {
  const [activeIndustry, setActiveIndustry] = useState<Industry | 'All'>('All');
  const [query, setQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [previewSite, setPreviewSite] = useState<ShippedSite | null>(null);

  useEffect(() => {
    if (!previewSite) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setPreviewSite(null);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewSite]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return shippedSites.filter((site) => {
      const matchesIndustry = activeIndustry === 'All' || site.industry === activeIndustry;
      if (!matchesIndustry) return false;
      if (!q) return true;
      return (
        site.name.toLowerCase().includes(q) ||
        site.summary.toLowerCase().includes(q) ||
        site.industry.toLowerCase().includes(q) ||
        (site.location?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [activeIndustry, query]);

  const visible = expanded || query.trim().length > 0 ? filtered : filtered.slice(0, INITIAL_VISIBLE);
  const visualCards = visible.filter((site) => Boolean(site.image));
  const archiveCards = visible.filter((site) => !site.image);

  const chips: { label: Industry | 'All'; count: number }[] = [
    { label: 'All', count: shippedSites.length },
    ...industryCounts.map((entry) => ({ label: entry.industry, count: entry.count })),
  ];

  return (
    <section id="shipped" className="border-t border-white/10 bg-night py-16 text-white studio-grain lg:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-light">
              <Icon name="globe" className="h-3.5 w-3.5" />
              03 / Live Websites ({shippedSites.length})
            </p>
            <h2 className="mt-2 font-heading text-[32px] font-bold tracking-[-0.03em] text-white sm:text-[42px]">
              Websites built for paying businesses.
            </h2>
          </div>
          <p className="max-w-[420px] text-[15px] leading-[1.6] text-white/70">
            Launched across {shippedCountries.join(', ')}—clean business websites, shops, and portals designed and deployed from end to end.
          </p>
        </div>

        {/* Single-row Filter Bar + Instant Search */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5" role="group" aria-label="Filter by industry">
            {chips.map((chip) => {
              const active = activeIndustry === chip.label;
              return (
                <button
                  key={chip.label}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveIndustry(chip.label);
                    setExpanded(false);
                  }}
                  className={`inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-[13px] transition-all ${
                    active
                      ? 'bg-white font-semibold text-ink shadow-card'
                      : 'border border-white/15 bg-white/5 font-medium text-white/80 hover:border-white/35 hover:text-white'
                  }`}
                >
                  <span>{chip.label}</span>
                  <span className={`font-mono text-[11px] ${active ? 'text-ink/70' : 'text-white/50'}`}>
                    {chip.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative shrink-0 sm:w-[240px]">
            <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-white/50" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search site or city..."
              aria-label="Filter shipped launches"
              className="h-9 w-full rounded-full border border-white/15 bg-white/5 pl-9 pr-4 text-[13px] text-white outline-none transition-colors placeholder:text-white/45 focus:border-accent-light"
            />
          </div>
        </div>

        {/* Uniform Visual Screenshot Grid (2x4 default showcase) */}
        {visualCards.length > 0 ? (
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visualCards.map((site) => (
              <li key={site.name}>
                <div className="bento-card-dark group flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-[#1B1B1A]">
                  {/* Crisp Borderless Preview with Interactive Quick-Peek Lightbox trigger */}
                  <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-black">
                    <img
                      src={site.image}
                      alt={`${site.name} live preview`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.06]"
                    />
                    <button
                      type="button"
                      onClick={() => setPreviewSite(site)}
                      aria-label={`Quick preview ${site.name}`}
                      className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/75 px-2.5 py-1 font-mono text-[10px] font-semibold text-white opacity-90 backdrop-blur-sm transition-all hover:bg-primary sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
                    >
                      <Icon name="eye" className="h-3 w-3" />
                      Preview
                    </button>
                  </div>

                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${site.name}`}
                    className="flex flex-1 flex-col justify-between p-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.05em] text-accent-light">
                          {site.industry}
                        </span>
                        <Icon
                          name="arrow-up-right"
                          className="h-4 w-4 text-white/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-light"
                        />
                      </div>
                      <h3 className="mt-2.5 font-heading text-[16px] font-bold tracking-[-0.02em] text-white group-hover:text-accent-light">
                        {site.name}
                      </h3>
                      <p className="mt-1 text-[13px] leading-[1.45] text-white/65">{site.summary}</p>
                    </div>

                    <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono text-[11px]">
                      <span className="truncate text-white/80">
                        {site.url ? displayHost(site.url) : 'Client launch · archive'}
                      </span>
                      {site.location ? (
                        <span className="inline-flex shrink-0 items-center gap-1 text-white/55">
                          <Icon name="map-pin" className="h-3 w-3" />
                          {site.location}
                        </span>
                      ) : null}
                    </div>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        ) : null}

        {/* Uniform Compact Archive Grid (never mixes heights with screenshot cards) */}
        {archiveCards.length > 0 ? (
          <ul className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {archiveCards.map((site) => {
              const cardBody = (
                <div className="bento-card-dark group flex h-full flex-col justify-between rounded-xl border border-white/10 bg-white/[0.04] p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.05em] text-white/75">
                        {site.industry}
                      </span>
                      {site.url ? (
                        <Icon
                          name="arrow-up-right"
                          className="h-4 w-4 text-white/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-light"
                        />
                      ) : null}
                    </div>
                    <h3 className="mt-2.5 font-heading text-[15.5px] font-bold tracking-[-0.02em] text-white group-hover:text-accent-light">
                      {site.name}
                    </h3>
                    <p className="mt-1 text-[13px] leading-[1.45] text-white/65">{site.summary}</p>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono text-[11px]">
                    <span className="truncate text-white/75">
                      {site.url ? displayHost(site.url) : 'Client launch · archive'}
                    </span>
                    {site.location ? (
                      <span className="inline-flex shrink-0 items-center gap-1 text-white/50">
                        <Icon name="map-pin" className="h-3 w-3" />
                        {site.location}
                      </span>
                    ) : null}
                  </div>
                </div>
              );

              return (
                <li key={site.name}>
                  {site.url ? (
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${site.name}`}
                      className="block h-full"
                    >
                      {cardBody}
                    </a>
                  ) : (
                    cardBody
                  )}
                </li>
              );
            })}
          </ul>
        ) : null}

        {filtered.length === 0 ? (
          <p className="mt-8 rounded-xl border border-white/10 bg-white/5 py-10 text-center text-sm text-white/65">
            No websites match &ldquo;{query}&rdquo;.
          </p>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="font-mono text-xs text-white/60">
            Showing {visible.length} of {filtered.length} websites · {activeIndustry}
          </p>
          {filtered.length > visible.length ? (
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-[13px] font-semibold text-white transition-all hover:bg-white hover:text-ink"
            >
              Show all {filtered.length} websites
              <Icon name="chevron-down" className="h-4 w-4" />
            </button>
          ) : expanded && filtered.length > INITIAL_VISIBLE ? (
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 text-[13px] font-semibold text-white transition-all hover:bg-white hover:text-ink"
            >
              Show fewer websites
            </button>
          ) : null}
        </div>
      </div>

      {/* Interactive Lightbox Preview Modal */}
      {previewSite && previewSite.image ? (
        <div
          className="fixed inset-0 z-[210] flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${previewSite.name} screenshot preview`}
          onClick={() => setPreviewSite(null)}
        >
          <div
            className="w-full max-w-[820px] overflow-hidden rounded-2xl border border-white/15 bg-night text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <h3 className="font-heading text-[18px] font-bold text-white">{previewSite.name}</h3>
                <p className="text-[12.5px] text-white/65">{previewSite.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewSite(null)}
                aria-label="Close preview"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white hover:text-ink"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[62vh] overflow-hidden bg-black">
              <img
                src={previewSite.image}
                alt={`${previewSite.name} full preview`}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-3.5">
              <div className="flex items-center gap-2 font-mono text-xs text-white/70">
                <span>{previewSite.industry}</span>
                {previewSite.location ? <span>· {previewSite.location}</span> : null}
              </div>
              {previewSite.url ? (
                <a
                  href={previewSite.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-[13px] font-semibold text-white transition-colors hover:bg-primary-hover"
                >
                  Visit live website
                  <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
