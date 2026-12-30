'use client';

// Streamlined Editorial Flow with Global ⌘K / Ctrl+K Command Palette and copy feedback.
import { useCallback, useEffect, useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/CinematicHero';
import Projects from '@/components/Projects';
import Experience from '@/components/Experience';
import Shipped from '@/components/Shipped';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import KonamiEasterEgg from '@/components/KonamiEasterEgg';
import CommandPalette from '@/components/CommandPalette';
import { owner } from '@/lib/content';

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    function onGlobalKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(owner.email);
      setToast(`Copied ${owner.email}`);
      window.setTimeout(() => setToast(null), 2400);
    } catch {
      window.location.href = `mailto:${owner.email}`;
    }
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-paper text-ink-soft">
      <Header onOpenCommand={() => setCommandOpen(true)} />

      <main className="relative z-10">
        <Hero />
        <Projects />
        <Experience />
        <Shipped />
        <About />
        <Contact />
      </main>

      <Footer />
      <KonamiEasterEgg />
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onCopyEmail={handleCopyEmail}
      />

      {toast ? (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-[220] -translate-x-1/2 rounded-full border border-white/15 bg-night px-4 py-2 font-mono text-xs font-semibold text-white shadow-elevated"
        >
          {toast}
        </div>
      ) : null}
    </div>
  );
}
