'use client';

import { owner } from '@/lib/content';

export default function Footer({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark';
  const linkClass = `transition-colors ${dark ? 'hover:text-white' : 'hover:text-ink'}`;

  return (
    <footer className={`border-t ${dark ? 'border-white/10 bg-night' : 'border-line bg-paper'}`}>
      <div
        className={`mx-auto flex max-w-[1160px] flex-col gap-3 px-5 py-8 text-[13px] sm:flex-row sm:items-center sm:justify-between sm:px-8 ${
          dark ? 'text-white/55' : 'text-muted-foreground'
        }`}
      >
        <p className="font-mono text-xs">
          © {new Date().getFullYear()} {owner.name} · {owner.location}
        </p>
        <div className="flex flex-wrap gap-5 font-medium">
          <a href={`mailto:${owner.email}`} className={linkClass}>
            Email
          </a>
          <a href={owner.github} target="_blank" rel="noreferrer" className={linkClass}>
            GitHub
          </a>
          <a href={owner.linkedin} target="_blank" rel="noreferrer" className={linkClass}>
            LinkedIn
          </a>
          <a href="/resume" className={linkClass}>
            Resume
          </a>
          <a href={dark ? '/' : '#home'} className={linkClass}>
            {dark ? 'Portfolio' : 'Back to top ↑'}
          </a>
        </div>
      </div>
    </footer>
  );
}
