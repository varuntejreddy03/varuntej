'use client';

// Interactive Resume page synced strictly with completed production projects + plain-English copy + PDF download.
import Icon from '@/components/Icon';
import ResumeButton from '@/components/ResumeButton';
import Footer from '@/components/Footer';
import { caseStudies, experienceTimeline, otherExplorations, owner, skillGroups, sitesShipped } from '@/lib/content';

export default function ResumeContent() {
  return (
    <div className="min-h-screen bg-paper text-ink-soft">
      {/* Top Action Bar */}
      <div className="border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1000px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <a
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:border-ink/40"
          >
            <Icon name="arrow-left" className="h-4 w-4 text-muted-foreground" />
            Back to Portfolio
          </a>

          <ResumeButton
            label="Download PDF"
            href={owner.resumePdfUrl}
            mode="download"
            showCount={false}
            icon="download"
            className="h-10 rounded-full border-0 bg-ink px-5 text-sm font-semibold text-white hover:bg-primary"
          />
        </div>
      </div>

      {/* Main Single-Column Editorial Resume */}
      <main className="mx-auto max-w-[1000px] px-5 py-10 sm:px-8 lg:py-14">
        <div className="rounded-3xl border border-line bg-surface p-6 shadow-card sm:p-10 lg:p-12">
          {/* Header */}
          <header className="border-b border-line pb-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                  <Icon name="file-text" className="h-3.5 w-3.5" />
                  My Resume
                </p>
                <h1 className="mt-2 font-heading text-[32px] font-bold tracking-[-0.03em] text-ink sm:text-[40px]">
                  {owner.name}
                </h1>
                <p className="mt-1 text-[16px] font-semibold text-ink-soft">{owner.role}</p>
              </div>
              <div className="space-y-1 font-mono text-xs text-muted-foreground sm:text-right">
                <p>{owner.location}</p>
                <p>
                  <a href={`mailto:${owner.email}`} className="text-ink hover:text-primary">
                    {owner.email}
                  </a>
                </p>
                <p>{owner.phone}</p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3 font-mono text-xs">
              <a
                href={owner.portfolio}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line bg-paper px-3 py-1 font-medium text-ink hover:border-primary"
              >
                varuntej.in ↗
              </a>
              <a
                href={owner.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line bg-paper px-3 py-1 font-medium text-ink hover:border-primary"
              >
                github.com/varuntejreddy03 ↗
              </a>
              <a
                href={owner.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-line bg-paper px-3 py-1 font-medium text-ink hover:border-primary"
              >
                linkedin.com/in/nvaruntej ↗
              </a>
            </div>
          </header>

          {/* Summary */}
          <section className="border-b border-line py-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">Summary</h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-ink-soft">
              Full Stack &amp; Mobile Software Engineer who has built and launched {sitesShipped}+ live websites, online
              stores, and Android apps used by real businesses. Comfortable owning everything from clear UI design and
              database modeling to deployment and ongoing support.
            </p>
          </section>

          {/* Skills */}
          <section className="border-b border-line py-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Skills &amp; Tools
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div key={group.title} className="rounded-xl border border-line bg-paper p-4">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-ink">
                    <Icon name={group.icon} className="h-3.5 w-3.5 text-primary" />
                    {group.title}
                  </p>
                  <p className="mt-1.5 font-mono text-xs leading-[1.6] text-muted-foreground">
                    {group.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="border-b border-line py-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Experience &amp; Education
            </h2>
            <div className="mt-5 space-y-6">
              {experienceTimeline.map((item) => (
                <div key={`${item.company}-${item.period}`}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-[18px] font-bold text-ink">{item.role}</h3>
                    <span className="font-mono text-xs text-muted-foreground">{item.period}</span>
                  </div>
                  <p className="text-sm font-semibold text-primary">
                    {item.company} <span className="font-normal text-muted-foreground">· {item.meta}</span>
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-[14px] leading-[1.6] text-ink-soft">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <Icon name="check" className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Selected Projects */}
          <section className="pt-7">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Featured Projects
            </h2>
            <div className="mt-5 space-y-5">
              {caseStudies.map((study) => (
                <div key={study.id} className="rounded-2xl border border-line bg-paper p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-[18px] font-bold text-ink">
                      {study.title} — <span className="font-medium text-ink-soft">{study.subtitle}</span>
                    </h3>
                    <span className="font-mono text-xs text-muted-foreground">{study.period}</span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-primary">{study.tags.join(' · ')}</p>
                  <ul className="mt-3 space-y-1.5 text-[14px] leading-[1.6] text-ink-soft">
                    {study.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <Icon name="check" className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-paper p-4">
                <span className="font-mono text-xs font-semibold text-muted-foreground">
                  Other prototypes explored:
                </span>
                {otherExplorations.map((name) => (
                  <span key={name} className="rounded-full border border-line bg-surface px-3 py-0.5 font-mono text-xs text-ink">
                    {name}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer tone="light" />
    </div>
  );
}
