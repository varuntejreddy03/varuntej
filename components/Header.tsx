'use client';

// Calm editorial header with scroll progress bar, Command Palette (⌘K) shortcut, nav links, and Resume CTA.
import { memo, useEffect, useState } from 'react';
import Icon from '@/components/Icon';
import Logo from '@/components/Logo';
import { navLinks, owner } from '@/lib/content';

function Header({ onOpenCommand }: { onOpenCommand?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 12);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-200 ${
          scrolled ? 'border-b border-line bg-paper/95 shadow-card backdrop-blur-md' : 'border-b border-line/60 bg-paper/90 backdrop-blur-sm'
        }`}
      >
        <div aria-hidden="true" className="h-[2px] w-full bg-transparent">
          <div className="h-full bg-primary transition-[width] duration-75" style={{ width: `${progress}%` }} />
        </div>

        <nav className="mx-auto flex h-[68px] max-w-[1160px] items-center justify-between px-5 sm:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="Back to top">
            <Logo />
            <div className="flex flex-col">
              <span className="font-heading text-[16px] font-bold tracking-[-0.02em] text-ink">
                {owner.shortName}
              </span>
              <span className="hidden items-center gap-1.5 font-mono text-[11px] text-muted-foreground sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Full Stack &amp; Mobile Engineer
              </span>
            </div>
          </a>

          <div className="hidden items-center gap-8 text-[14px] font-medium text-ink-soft lg:flex">
            {navLinks.map((item) => (
              <a key={item.name} href={item.href} className="transition-colors hover:text-ink">
                {item.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {onOpenCommand ? (
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open quick command menu"
                title="Quick menu (Ctrl+K or ⌘K)"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-3 font-mono text-[11.5px] font-medium text-muted-foreground transition-colors hover:border-ink/40 hover:text-ink"
              >
                <Icon name="command" className="h-3.5 w-3.5 text-primary" />
                <span className="hidden sm:inline">⌘K</span>
              </button>
            ) : null}

            <a
              href="/resume"
              className="hidden h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-4 text-[13px] font-semibold text-ink transition-colors hover:border-ink/40 sm:inline-flex"
            >
              <Icon name="file-text" className="h-3.5 w-3.5 text-muted-foreground" />
              Resume
            </a>
            <a
              href="#contact"
              className="hidden h-9 items-center gap-1.5 rounded-full bg-ink px-4 text-[13px] font-semibold text-white transition-colors hover:bg-primary sm:inline-flex"
            >
              Let&apos;s talk
              <Icon name="arrow-right" className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((current) => !current)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink lg:hidden"
            >
              <Icon name={mobileMenuOpen ? 'close' : 'menu'} className="h-5 w-5" />
            </button>
          </div>
        </nav>

        <div
          className={`overflow-hidden border-t border-line bg-surface transition-all duration-200 lg:hidden ${
            mobileMenuOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 border-t-0 opacity-0'
          }`}
        >
          <div className="flex flex-col gap-1 px-5 py-4">
            {navLinks.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-xl px-3 py-2.5 text-[15px] font-medium text-ink transition-colors hover:bg-muted"
              >
                {item.name}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-3">
              <a
                href="/resume"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-11 items-center justify-center rounded-xl border border-line bg-paper text-sm font-semibold text-ink"
              >
                Resume
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="flex h-11 items-center justify-center gap-1.5 rounded-xl bg-ink text-sm font-semibold text-white"
              >
                Let&apos;s talk
              </a>
            </div>
          </div>
        </div>
      </header>

      {mobileMenuOpen ? (
        <div className="fixed inset-0 z-[90] bg-ink/10 backdrop-blur-[1px] lg:hidden" onClick={() => setMobileMenuOpen(false)} />
      ) : null}
    </>
  );
}

export default memo(Header);
