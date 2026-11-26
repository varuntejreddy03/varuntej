'use client';

// Clean Gallery Alabaster loading screen aligned with the redesigned typography and color palette.
import Icon from '@/components/Icon';
import { owner } from '@/lib/content';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-paper px-6">
      <div className="w-full max-w-sm text-center">
        <div className="mb-5 flex justify-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-surface shadow-card">
            <Icon name="code" className="h-5 w-5 animate-pulse text-primary" />
          </div>
        </div>
        <p className="font-heading text-lg font-bold tracking-[-0.02em] text-ink">{owner.shortName}</p>
        <p className="mt-1 font-mono text-xs text-muted-foreground">Loading workspace...</p>
      </div>
    </div>
  );
}
