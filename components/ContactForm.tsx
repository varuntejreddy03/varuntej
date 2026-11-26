'use client';

import { useMemo, useState } from 'react';
import Icon from '@/components/Icon';

type FormState = { fullName: string; company: string; email: string; whatsapp: string; projectType: string; message: string; website: string };
const init: FormState = { fullName: '', company: '', email: '', whatsapp: '', projectType: 'Custom Web / Mobile App', message: '', website: '' };
const projectTypes = ['Custom Web / Mobile App', 'Business Website', 'AI Agent / Automation', 'Full-Time SWE Role'];

export default function ContactForm() {
  const [f, setF] = useState<FormState>(init);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [notice, setNotice] = useState('');
  const msg = useMemo(
    () => (status === 'success' ? 'Sent. You will hear back within 24 hours.' : status === 'error' ? notice || 'Something went wrong.' : ''),
    [notice, status],
  );
  const chg = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((c) => ({ ...c, [e.target.name]: e.target.value }));
  const ic =
    'h-11 w-full rounded-xl border border-line bg-paper px-3.5 text-[14px] text-ink outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary focus:bg-white';
  const lc = 'flex flex-col gap-1.5 text-[13px] font-semibold text-ink';

  async function sub(e: React.FormEvent) {
    e.preventDefault();
    setStatus('loading');
    setNotice('');
    const { whatsapp, ...rest } = f;
    const payload = { ...rest, message: whatsapp.trim() ? `${f.message}\n\nWhatsApp: ${whatsapp.trim()}` : f.message };
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const d = (await r.json()) as { message?: string; success?: boolean };
      if (!r.ok || !d.success) throw new Error(d.message || 'Failed');
      setStatus('success');
      setF(init);
    } catch (err) {
      setStatus('error');
      setNotice(err instanceof Error ? err.message : 'Failed');
    }
  }

  return (
    <form className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 text-ink sm:p-7" onSubmit={sub}>
      <fieldset>
        <legend className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          Topic / Scope
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {projectTypes.map((type) => (
            <label
              key={type}
              className={`inline-flex h-9 cursor-pointer items-center rounded-full px-3.5 text-[12px] transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary ${
                f.projectType === type ? 'bg-ink font-semibold text-white' : 'border border-line bg-paper font-medium text-ink-soft hover:border-ink/40'
              }`}
            >
              <input type="radio" name="projectType" value={type} checked={f.projectType === type} onChange={chg} className="sr-only" />
              {type}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className={lc}>
          Your name
          <input className={ic} name="fullName" placeholder="Full name" value={f.fullName} onChange={chg} required />
        </label>
        <label className={lc}>
          Company / Team
          <input className={ic} name="company" placeholder="Startup or business name" value={f.company} onChange={chg} required />
        </label>
        <label className={lc}>
          Email
          <input className={ic} name="email" type="email" placeholder="you@company.com" value={f.email} onChange={chg} required />
        </label>
        <label className={lc}>
          <span>
            WhatsApp <span className="font-normal text-muted-foreground">(optional)</span>
          </span>
          <input className={ic} name="whatsapp" type="tel" placeholder="+91" value={f.whatsapp} onChange={chg} />
        </label>
      </div>
      <div className="hidden">
        <input name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={chg} />
      </div>
      <label className={lc}>
        Details
        <textarea
          className={`${ic} h-[108px] resize-y py-2.5`}
          name="message"
          placeholder="Tell me about the engineering role, product scope, or timeline."
          value={f.message}
          onChange={chg}
          required
        />
      </label>

      {msg ? (
        <p role="status" className={`rounded-xl px-4 py-2.5 text-sm font-medium ${status === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
          {msg}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === 'loading'}
        className="flex h-12 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-white transition-colors hover:bg-primary disabled:opacity-60"
      >
        {status === 'loading' ? 'Sending...' : 'Send message'}
        <Icon name="arrow-right" className="h-4 w-4" />
      </button>
    </form>
  );
}
