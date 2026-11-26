'use client';

// ResumeButton — clean light theme resume action button.
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Icon from '@/components/Icon';

type ResumeButtonProps = {
  label: string;
  href?: string;
  className?: string;
  showCount?: boolean;
  icon?: string;
  mode?: 'view' | 'download';
};

export default function ResumeButton({
  label,
  href = '/resume',
  className,
  showCount = true,
  icon = 'description',
  mode = 'view',
}: ResumeButtonProps) {
  const router = useRouter();
  const [count, setCount] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadCount() {
      const response = await fetch('/api/resume-download');
      if (!response.ok || ignore) {
        return;
      }

      const data = (await response.json()) as { count: number };
      if (!ignore) {
        setCount(data.count);
      }
    }

    loadCount();

    return () => {
      ignore = true;
    };
  }, []);

  async function handleClick() {
    setBusy(true);

    try {
      const response = await fetch('/api/resume-download', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: mode,
        }),
      });

      if (response.ok) {
        const data = (await response.json()) as { count: number };
        setCount(data.count);
      }
    } catch {
      // Navigation continues even if tracking fails.
    } finally {
      setBusy(false);
      if (mode === 'download') {
        const link = document.createElement('a');
        link.href = href;
        link.download = 'VarunTej_Reddy_Resume.pdf';
        link.rel = 'noopener noreferrer';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        router.push(href);
      }
    }
  }

  const buttonClassName = [
    'inline-flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-semibold transition-all',
    busy ? 'cursor-wait opacity-80' : 'hover:-translate-y-0.5',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="flex flex-col items-start gap-2">
      <button
        type="button"
        onClick={handleClick}
        className={buttonClassName}
      >
        <span>{label}</span>
        <Icon name={icon === 'download' ? 'download' : 'arrow-up-right'} className="h-4 w-4" />
      </button>
      {showCount ? (
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium " style={{ color: '#64748B' }}>
          Downloaded {count ?? '...'} times
        </span>
      ) : null}
    </div>
  );
}
