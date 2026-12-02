'use client';

import * as React from 'react';
import { Send, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import { applyVacancyAction } from '@/lib/actions/vacancies';

/** Native application form for a vacancy (used when no external apply_url). */
export function ApplyForm({ slug }: { slug: string }) {
  const [sending, setSending] = React.useState(false);
  const [done, setDone] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSending(true);
    setError(null);
    const res = await applyVacancyAction(slug, {
      name: String(fd.get('name') ?? ''),
      email: String(fd.get('email') ?? ''),
      phone: String(fd.get('phone') ?? '') || undefined,
      portfolio_url: String(fd.get('portfolio') ?? '') || undefined,
      resume_url: String(fd.get('resume') ?? '') || undefined,
      message: String(fd.get('message') ?? '') || undefined,
    });
    setSending(false);
    if (!res.ok) {
      setError(res.error ?? 'Something went wrong — please try again.');
      return;
    }
    setDone(true);
  };

  if (done) {
    return (
      <div className="space-y-3 rounded-2xl bg-emerald-500/10 p-6 text-center">
        <PartyPopper className="mx-auto size-7 text-emerald-600 dark:text-emerald-400" />
        <h4 className="font-display text-base font-extrabold">Application sent!</h4>
        <p className="text-sm text-muted-foreground">
          Thanks for applying — the KC team will get back to you within a week.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Full name" htmlFor="ap-name">
        <Input id="ap-name" name="name" required placeholder="Your name" />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Email" htmlFor="ap-email">
          <Input id="ap-email" name="email" type="email" required placeholder="you@email.com" />
        </Field>
        <Field label="Phone (optional)" htmlFor="ap-phone">
          <Input id="ap-phone" name="phone" placeholder="+63 …" />
        </Field>
      </div>
      <Field label="Portfolio / profile link (optional)" htmlFor="ap-portfolio">
        <Input id="ap-portfolio" name="portfolio" type="url" placeholder="https://…" />
      </Field>
      <Field label="Resume link (optional)" htmlFor="ap-resume">
        <Input id="ap-resume" name="resume" type="url" placeholder="Google Drive / PDF link" />
      </Field>
      <Field label="Why you? (optional)" htmlFor="ap-message">
        <Textarea id="ap-message" name="message" placeholder="A short pitch — experience, niches, results…" />
      </Field>

      {error && (
        <p className="rounded-lg bg-red-500/10 px-3 py-2 text-xs font-medium text-red-600">{error}</p>
      )}

      <Button type="submit" className="w-full" disabled={sending}>
        <Send /> {sending ? 'Sending…' : 'Submit application'}
      </Button>
    </form>
  );
}
