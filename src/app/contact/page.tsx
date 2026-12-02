import type { Metadata } from 'next';
import { PageShell } from '@/components/page-shell';
import { ContactForm } from '@/components/forms/contact-form';
import { BookingPanel } from '@/components/portal/discovery-call';
import { RiseBlur } from '@/components/sections/scrollfx';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Contact"
      title="Book a discovery call."
      description="Pick a slot that works for you — a free 1-hour call and social media audit with the KC strategy team."
    >
      <div className="space-y-16 py-10">
        {/* Calendly-style scheduler, embedded inline */}
        <RiseBlur>
          <div className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5">
            <BookingPanel source="contact-page" />
          </div>
        </RiseBlur>

        {/* Fallback: plain message */}
        <div className="mx-auto max-w-xl space-y-6">
          <RiseBlur className="text-center">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.25em] text-brand">
              Prefer to write instead?
            </span>
            <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight">
              Send us a message
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Tell us about your brand and goals. We&apos;ll get back within one business day.
            </p>
          </RiseBlur>
          <ContactForm />
        </div>
      </div>
    </PageShell>
  );
}
