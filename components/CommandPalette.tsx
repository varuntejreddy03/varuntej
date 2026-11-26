'use client';

// CommandPalette (⌘K / Ctrl+K): Instant keyboard/click quick-jump & action menu inspired by Linear / Vercel / Rauno.
import { useEffect, useMemo, useState } from 'react';
import Icon, { type IconName } from '@/components/Icon';
import { owner } from '@/lib/content';

type CommandAction = {
  id: string;
  label: string;
  hint: string;
  icon: IconName;
  group: string;
  run: () => void;
};

export default function CommandPalette({
  open,
  onClose,
  onCopyEmail,
}: {
  open: boolean;
  onClose: () => void;
  onCopyEmail: () => void;
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const actions = useMemo<CommandAction[]>(
    () => [
      {
        id: 'flymeds',
        label: 'FlyMeds — Online Pharmacy Store',
        hint: 'Jump to section',
        icon: 'zap',
        group: 'Featured Work',
        run: () => {
          document.getElementById('flymeds')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'drive-shine',
        label: 'Drive Shine — Car Inspection & Android App',
        hint: 'Jump to section',
        icon: 'shield',
        group: 'Featured Work',
        run: () => {
          document.getElementById('drive-shine')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'waybond',
        label: 'WayBond — Social Travel App & Website',
        hint: 'Jump to section',
        icon: 'smartphone',
        group: 'Featured Work',
        run: () => {
          document.getElementById('waybond')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'nova-sitara',
        label: 'Nova Sitara & Ordering Platforms',
        hint: 'Jump to section',
        icon: 'layers',
        group: 'Featured Work',
        run: () => {
          document.getElementById('client-platforms')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'shipped',
        label: 'Browse All 61+ Live Client Websites',
        hint: 'Directory',
        icon: 'globe',
        group: 'Navigation',
        run: () => {
          document.getElementById('shipped')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'experience',
        label: 'Work Experience & Technical Skills',
        hint: 'StaffArc · Freelance',
        icon: 'briefcase',
        group: 'Navigation',
        run: () => {
          document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
          onClose();
        },
      },
      {
        id: 'copy-email',
        label: `Copy Email (${owner.email})`,
        hint: 'Clipboard',
        icon: 'copy',
        group: 'Quick Actions',
        run: () => {
          onCopyEmail();
          onClose();
        },
      },
      {
        id: 'resume-view',
        label: 'Open Interactive Resume Page',
        hint: '/resume',
        icon: 'file-text',
        group: 'Quick Actions',
        run: () => {
          window.location.href = '/resume';
        },
      },
      {
        id: 'resume-pdf',
        label: 'Download Resume PDF',
        hint: '1-Page PDF',
        icon: 'download',
        group: 'Quick Actions',
        run: () => {
          window.open(owner.resumePdfUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'github',
        label: 'Open GitHub Profile (@varuntejreddy03)',
        hint: 'External ↗',
        icon: 'code',
        group: 'Quick Actions',
        run: () => {
          window.open(owner.github, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
    ],
    [onClose, onCopyEmail],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, onClose, open, selectedIndex]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center bg-ink/40 px-4 pt-[12vh] backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command menu"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] overflow-hidden rounded-2xl border border-line bg-surface shadow-elevated"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Icon name="search" className="h-4 w-4 text-primary" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a project, copy email, or open resume..."
            className="w-full bg-transparent text-[14px] text-ink outline-none placeholder:text-muted-foreground"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-line bg-paper px-2 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground hover:text-ink"
          >
            ESC
          </button>
        </div>

        <ul className="max-h-[340px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <li className="py-8 text-center text-sm text-muted-foreground">No matching actions found.</li>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={item.run}
                    className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                      active ? 'bg-ink text-white' : 'text-ink-soft hover:bg-muted'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon name={item.icon} className={`h-4 w-4 ${active ? 'text-accent-light' : 'text-primary'}`} />
                      <span className="text-[13.5px] font-semibold">{item.label}</span>
                    </span>
                    <span
                      className={`font-mono text-[11px] ${active ? 'text-white/75' : 'text-muted-foreground'}`}
                    >
                      {item.hint}
                    </span>
                  </button>
                </li>
              );
            })
          )}
        </ul>

        <div className="flex items-center justify-between border-t border-line bg-paper px-4 py-2 font-mono text-[11px] text-muted-foreground">
          <span>↑↓ Navigate · ↵ Open</span>
          <span>Varun Tej Portfolio</span>
        </div>
      </div>
    </div>
  );
}
