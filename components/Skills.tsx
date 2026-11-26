'use client';

// Skills section component powered by unified skillGroups data.
import { skillGroups } from '@/lib/content';

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="mb-10 max-w-[600px]">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-primary">Toolkit</p>
          <h2 className="mt-2 font-heading text-[32px] font-bold tracking-[-0.03em] text-ink sm:text-[40px]">
            Technologies powering shipped production software.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-2xl border border-line bg-paper p-6">
              <h3 className="font-heading text-[18px] font-bold tracking-[-0.02em] text-ink">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-ink-soft"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
