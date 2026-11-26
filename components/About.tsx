'use client';

// About & Client Reviews: Plain English story, portrait, key facts with symbols, and real reviews.
import Image from 'next/image';
import Icon from '@/components/Icon';
import { owner, sitesShipped, testimonials } from '@/lib/content';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

const profileRows = [
  { label: 'Focus', value: 'Full Stack Websites, React Native / Android Apps & Cloud Backends' },
  { label: 'Work', value: 'StaffArc Developer Intern & Independent Freelancer since 2024' },
  { label: 'Education', value: owner.education },
  { label: 'Location', value: `${owner.location} · Open to Remote, Hybrid & On-Site` },
];

export default function About() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="about" className="border-t border-line bg-surface py-16 lg:py-24">
      <div ref={ref} className={`mx-auto max-w-[1160px] px-5 sm:px-8 section-fade ${isVisible ? 'is-visible' : 'is-pending'}`}>
        <div className="grid items-start gap-10 lg:grid-cols-[310px_minmax(0,1fr)] lg:gap-14">
          {/* Profile Card */}
          <div className="flex flex-col items-start rounded-2xl border border-line bg-paper p-6">
            <div className="flex items-center gap-4 lg:flex-col lg:items-start">
              <Image
                src="/criclelogo.png"
                alt={`Portrait for ${owner.name}`}
                width={104}
                height={104}
                priority
                className="h-20 w-20 rounded-2xl border border-line bg-white object-contain lg:h-28 lg:w-28"
              />
              <div>
                <h2 className="font-heading text-[20px] font-bold tracking-[-0.02em] text-ink">{owner.shortName}</h2>
                <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-xs text-primary">
                  <Icon name="map-pin" className="h-3 w-3" />
                  {owner.location}
                </p>
              </div>
            </div>

            <div className="mt-5 flex w-full flex-col gap-2 border-t border-line pt-4">
              <a
                href={owner.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg px-2 py-1.5 text-[13px] font-semibold text-ink hover:bg-surface"
              >
                <span className="inline-flex items-center gap-2">
                  <Icon name="code" className="h-3.5 w-3.5 text-muted-foreground" />
                  GitHub (@varuntejreddy03)
                </span>
                <Icon name="arrow-up-right" className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
              <a
                href={owner.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg px-2 py-1.5 text-[13px] font-semibold text-ink hover:bg-surface"
              >
                <span className="inline-flex items-center gap-2">
                  <Icon name="briefcase" className="h-3.5 w-3.5 text-muted-foreground" />
                  LinkedIn (/in/nvaruntej)
                </span>
                <Icon name="arrow-up-right" className="h-3.5 w-3.5 text-muted-foreground" />
              </a>
              <a
                href="/resume"
                className="flex items-center justify-between rounded-lg px-2 py-1.5 text-[13px] font-semibold text-primary hover:bg-surface"
              >
                <span className="inline-flex items-center gap-2">
                  <Icon name="file-text" className="h-3.5 w-3.5" />
                  View Resume &amp; PDF
                </span>
                <Icon name="arrow-up-right" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Simple English Story */}
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              <Icon name="sparkles" className="h-3.5 w-3.5" />
              04 / About Me &amp; Client Reviews
            </p>
            <h2 className="mt-2 font-heading text-[32px] font-bold tracking-[-0.03em] text-ink sm:text-[40px]">
              I learn fast by building and shipping real work.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.65] text-ink-soft">
              Most engineers learn only inside college classrooms. I learned by taking responsibility for {sitesShipped}+ live websites and software tools for real paying businesses. From making online medicine search super fast, to building Android inspection apps that work in signal-free basements, I enjoy solving practical problems cleanly.
            </p>

            <dl className="mt-7 divide-y divide-line border-y border-line">
              {profileRows.map((row) => (
                <div key={row.label} className="grid gap-1 py-3.5 sm:grid-cols-[130px_minmax(0,1fr)] sm:gap-6">
                  <dt className="font-mono text-xs font-semibold uppercase tracking-[0.06em] text-muted-foreground">
                    {row.label}
                  </dt>
                  <dd className="text-[14px] font-semibold text-ink">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Client Quotes */}
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.author} className="flex flex-col justify-between rounded-2xl border border-line bg-paper p-6">
              <blockquote className="text-[14px] leading-[1.65] text-ink-soft">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-line pt-3.5">
                <p className="font-heading text-[14px] font-bold text-ink">{t.author}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
