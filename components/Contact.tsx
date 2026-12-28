'use client';

// Contact: Calm obsidian card with direct symbols (Mail, Phone, Copy) + clean contact form.
import { useState } from 'react';
import ContactForm from '@/components/ContactForm';
import Icon from '@/components/Icon';
import { owner } from '@/lib/content';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(owner.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${owner.email}`;
    }
  }

  return (
    <section id="contact" className="border-t border-line bg-paper px-4 py-14 sm:px-8 lg:py-20">
      <div className="mx-auto grid max-w-[1160px] gap-10 rounded-3xl bg-night p-6 text-white shadow-elevated sm:p-10 lg:grid-cols-[minmax(0,1fr)_500px] lg:items-start lg:gap-14 lg:p-14">
        <div className="flex flex-col">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-light">
            <Icon name="mail" className="h-3.5 w-3.5" />
            05 / Let&apos;s Talk
          </p>
          <h2 className="mt-3 font-heading text-[32px] font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-[42px]">
            Hiring a developer or need a product built?
          </h2>
          <p className="mt-4 max-w-[440px] text-[15px] leading-[1.65] text-white/75">
            I&apos;m open to full-time Full Stack Developer roles and select website or app projects. Send a quick message and I&apos;ll reply within 24 hours.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 font-mono text-[12px] font-semibold text-ink transition-colors hover:bg-accent-light"
            >
              <Icon name={copied ? 'check' : 'copy'} className="h-3.5 w-3.5 text-primary" />
              {copied ? 'Email copied!' : `Copy ${owner.email}`}
            </button>
          </div>

          <dl className="mt-8 divide-y divide-white/15 border-t border-white/15">
            <div className="grid gap-1 py-3.5 sm:grid-cols-[150px_minmax(0,1fr)]">
              <dt className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-white/60">
                <Icon name="mail" className="h-3.5 w-3.5 text-accent-light" />
                Email
              </dt>
              <dd>
                <a href={`mailto:${owner.email}`} className="text-[15px] font-semibold text-white hover:text-accent-light">
                  {owner.email}
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-3.5 sm:grid-cols-[150px_minmax(0,1fr)]">
              <dt className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-white/60">
                <Icon name="phone" className="h-3.5 w-3.5 text-accent-light" />
                Phone / WhatsApp
              </dt>
              <dd>
                <a href={`tel:${owner.phone.replace(/-/g, '')}`} className="text-[15px] font-semibold text-white hover:text-accent-light">
                  +91 83749 67870
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-3.5 sm:grid-cols-[150px_minmax(0,1fr)]">
              <dt className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em] text-white/60">
                <Icon name="globe" className="h-3.5 w-3.5 text-accent-light" />
                Links
              </dt>
              <dd className="flex gap-4 text-[14px] font-semibold text-white">
                <a href={owner.github} target="_blank" rel="noreferrer" className="hover:text-accent-light">
                  GitHub ↗
                </a>
                <a href={owner.linkedin} target="_blank" rel="noreferrer" className="hover:text-accent-light">
                  LinkedIn ↗
                </a>
                <a href="/resume" className="hover:text-accent-light">
                  Resume ↗
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <ContactForm />
      </div>
    </section>
  );
}
