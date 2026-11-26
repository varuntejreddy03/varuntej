'use client';

// Experience & Toolkit: Plain English timeline with crisp visual symbols + categorized skill pills.
import Icon from '@/components/Icon';
import { experienceTimeline, skillGroups } from '@/lib/content';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export default function Experience() {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section id="experience" className="border-t border-line bg-surface py-16 lg:py-24">
      <div ref={ref} className={`mx-auto max-w-[1160px] px-5 sm:px-8 section-fade ${isVisible ? 'is-visible' : 'is-pending'}`}>
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              <Icon name="briefcase" className="h-3.5 w-3.5" />
              02 / Experience &amp; Skills
            </p>
            <h2 className="mt-2 font-heading text-[32px] font-bold tracking-[-0.03em] text-ink sm:text-[42px]">
              Where I&apos;ve worked &amp; tools I use.
            </h2>
          </div>
          <a
            href="/resume"
            className="inline-flex h-10 w-fit items-center gap-2 rounded-full border border-line bg-paper px-5 text-[13px] font-semibold text-ink transition-colors hover:border-ink/40"
          >
            <Icon name="file-text" className="h-3.5 w-3.5 text-primary" />
            View Resume
          </a>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          {/* Timeline with Role Symbols */}
          <div className="space-y-6">
            {experienceTimeline.map((item, idx) => (
              <div
                key={`${item.company}-${item.period}`}
                className="bento-card rounded-2xl border border-line bg-paper p-6"
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                      idx === 0
                        ? 'border-primary/20 bg-accent-soft text-primary'
                        : 'border-line bg-surface text-ink'
                    }`}
                  >
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-heading text-[19px] font-bold tracking-[-0.02em] text-ink">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs font-medium text-muted-foreground">{item.period}</span>
                    </div>
                    <p className="mt-0.5 text-[14px] font-semibold text-primary">
                      {item.company} <span className="font-normal text-muted-foreground">· {item.meta}</span>
                    </p>

                    <ul className="mt-3 space-y-2 text-[14px] leading-[1.6] text-ink-soft">
                      {item.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <Icon name="check" className="mt-1 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-ink-soft"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Rail: Clean Tech Stack with Symbols */}
          <div className="flex flex-col gap-5">
            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                <Icon name="cpu" className="h-3.5 w-3.5 text-primary" />
                Skills &amp; Technologies
              </p>

              <div className="mt-4 space-y-4">
                {skillGroups.map((group) => (
                  <div key={group.title} className="border-b border-line pb-3.5 last:border-b-0 last:pb-0">
                    <p className="flex items-center gap-2 text-[13px] font-bold text-ink">
                      <Icon name={group.icon} className="h-4 w-4 text-primary" />
                      {group.title}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink-soft"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-paper p-6">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-primary">
                <Icon name="globe" className="h-3.5 w-3.5" />
                How I Help Teams &amp; Founders
              </p>
              <h3 className="mt-2 font-heading text-[18px] font-bold text-ink">
                Full-Time Roles or Direct Builds
              </h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-muted-foreground">
                I talk directly with owners and product teams, explain technical choices simply, and deliver fast websites, mobile apps, and reliable backends on schedule.
              </p>
              <a
                href="#contact"
                className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink hover:text-primary"
              >
                Start a conversation
                <Icon name="arrow-right" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
