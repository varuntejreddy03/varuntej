'use client';

// Cinematic scroll hero (preview) — adapted from MotionSites cinematic-scroll
// (MIT, https://github.com/Motionsites-AI/cinematic-scroll), Ambrel-style:
// all code, no film. Real project previews travel through a sticky stage as
// the visitor scrolls; reverse scroll reverses cleanly. Reduced-motion and
// no-JS visitors get the same content stacked statically.
import { useEffect, useRef, useState } from 'react';
import Icon from '@/components/Icon';
import { owner, sitesShipped } from '@/lib/content';

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
// Scene i is centred at i/(n-1); fade/slide based on distance from centre.
const sceneStyle = (p: number, i: number, n: number) => {
  const c = i / (n - 1);
  const d = (p - c) * (n - 1); // -1..1 across neighbours
  const a = clamp01(1 - Math.abs(d) * 1.6);
  return {
    opacity: a,
    transform: `translateY(${d * -56}px) scale(${1 - Math.abs(d) * 0.06})`,
    pointerEvents: (a > 0.6 ? 'auto' : 'none') as 'auto' | 'none',
    visibility: (a <= 0.01 ? 'hidden' : 'visible') as 'hidden' | 'visible',
  };
};

function BrowserFrame({ src, domain, alt }: { src: string; domain: string; alt: string }) {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-elevated">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="ml-2 truncate rounded-md bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-white/80">
          {domain}
        </span>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="aspect-[16/10] w-full object-cover object-top" loading="eager" />
    </div>
  );
}

const scenes = [
  { id: 'intro' },
  { id: 'flymeds', img: '/previews/flymeds-desktop.jpg', domain: 'flymeds.in', alt: 'FlyMeds online pharmacy website',
    kicker: '01 · Healthcare web app', title: 'FlyMeds — a pharmacy people can actually search.',
    line: 'Medicine search by brand or salt, prescription upload, smooth checkout.' },
  { id: 'clients', img: '/previews/novasitara-desktop.jpg', domain: 'novasitara.com', alt: 'Nova Sitara client website',
    kicker: '02 · Client websites · StaffArc', title: `${sitesShipped}+ live websites for real businesses.`,
    line: 'Design, build, deploy, feedback — multi-page sites with real domains and WhatsApp ordering.' },
  { id: 'cta' },
] as const;

export default function CinematicHero() {
  const wrapRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    if (mq.matches) return;
    let raf = 0;
    let current = 0;
    const tick = () => {
      const el = wrapRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight - window.innerHeight;
        const target = total > 0 ? clamp01(-rect.top / total) : 0;
        current += (target - current) * 0.12; // eased scrub
        if (Math.abs(target - current) < 0.0005) current = target;
        setProgress(current);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(owner.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${owner.email}`;
    }
  }

  const intro = (
    <div className="flex flex-col items-start">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-1.5 font-mono text-[11px] text-white/85">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        Full Stack Developer · StaffArc · Hyderabad
      </span>
      <h1 className="mt-5 font-heading text-[38px] font-bold leading-[1.04] tracking-[-0.04em] text-white sm:text-[56px] lg:text-[68px]">
        I build websites<br />businesses <span className="text-emerald-400">run on.</span>
      </h1>
      <p className="mt-4 max-w-[520px] text-[15.5px] leading-[1.65] text-white/75 sm:text-[17px]">
        Hi, I&apos;m <strong className="text-white">Varun Tej Reddy</strong>. Scroll — the work
        below is live, with real clients behind it.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <a href="#work" className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[13.5px] font-semibold text-night transition hover:-translate-y-0.5">
          <Icon name="layers" className="h-4 w-4" /> See my work
        </a>
        <a href="/resume" className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/25 px-4 text-[13.5px] font-semibold text-white transition hover:border-white/60">
          <Icon name="file-text" className="h-3.5 w-3.5" /> Resume
        </a>
      </div>
      <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">Scroll ↓</p>
    </div>
  );

  const cta = (
    <div className="flex flex-col items-start">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400">03 · Next</p>
      <h2 className="mt-4 font-heading text-[34px] font-bold leading-[1.06] tracking-[-0.04em] text-white sm:text-[52px]">
        Your business could be<br />the next live site.
      </h2>
      <p className="mt-4 max-w-[480px] text-[15.5px] leading-[1.65] text-white/75">
        Open to full-time roles and freelance work. React, TypeScript, Node.js, PostgreSQL.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <button type="button" onClick={copyEmail}
          className="inline-flex h-11 max-w-full items-center gap-2 rounded-full bg-emerald-400 px-5 font-mono text-[12px] font-semibold text-night transition hover:-translate-y-0.5">
          <Icon name={copied ? 'check' : 'copy'} className="h-3.5 w-3.5" />
          <span className="truncate">{copied ? 'Copied email!' : owner.email}</span>
        </button>
        <a href="#work" className="inline-flex h-11 items-center rounded-full border border-white/25 px-4 text-[13.5px] font-semibold text-white transition hover:border-white/60">
          See all work
        </a>
      </div>
    </div>
  );

  const projectScene = (s: (typeof scenes)[1] | (typeof scenes)[2]) => (
    <div className="grid w-full items-center gap-6 lg:grid-cols-2 lg:gap-12">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-400">{s.kicker}</p>
        <h2 className="mt-4 font-heading text-[30px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-[44px]">{s.title}</h2>
        <p className="mt-3 max-w-[440px] text-[15px] leading-[1.65] text-white/75">{s.line}</p>
      </div>
      <BrowserFrame src={s.img} domain={s.domain} alt={s.alt} />
    </div>
  );

  const content = [intro, projectScene(scenes[1]), projectScene(scenes[2]), cta];

  if (reduced) {
    return (
      <section id="home" className="studio-grain bg-night px-5 pb-16 pt-[104px] sm:px-8">
        <div className="mx-auto flex max-w-[1160px] flex-col gap-16">
          {content.map((c, i) => <div key={i}>{c}</div>)}
        </div>
      </section>
    );
  }

  return (
    <section id="home" ref={wrapRef} className="relative bg-night" style={{ height: '380svh' }}>
      <div className="studio-grain sticky top-0 flex h-[100svh] items-center overflow-hidden px-5 sm:px-8">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0"
          style={{ background: `radial-gradient(ellipse 70% 55% at ${30 + progress * 40}% 20%, rgba(16,185,129,0.16), transparent 65%)` }} />
        <div className="relative mx-auto w-full max-w-[1160px]">
          {content.map((c, i) => (
            <div key={i} className={i === 0 ? 'relative' : 'absolute inset-0 flex items-center'}
              style={sceneStyle(progress, i, content.length)} aria-hidden={Math.abs(progress * 3 - i) > 0.6}>
              <div className="w-full">{c}</div>
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
          {content.map((_, i) => (
            <span key={i} className="h-1.5 rounded-full transition-all"
              style={{ width: Math.abs(progress * 3 - i) < 0.5 ? 22 : 8,
                       background: Math.abs(progress * 3 - i) < 0.5 ? '#34d399' : 'rgba(255,255,255,0.3)' }} />
          ))}
        </div>
      </div>
    </section>
  );
}
