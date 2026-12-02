'use client';

import * as React from 'react';
import { Send, PartyPopper } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import { applyVacancyAction } from '@/lib/actions/vacancies';
import type { CustomField } from '@/lib/server/vacancies';

const EXPERIENCE_LEVELS = [
  'Less than 1 year',
  '1-2 years',
  '3-5 years',
  '5+ years',
];

const selectClass =
  'h-11 w-full rounded-xl border border-input bg-background px-3 text-sm outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-ring';

/** KC's native application form — every submission lands in Postgres.
 *  `customFields` renders the vacancy's admin-defined extra questions. */
export function ApplyForm({
  slug,
  customFields = [],
}: {
  slug: string;
  customFields?: CustomField[];
}) {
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
      location: String(fd.get('location') ?? '') || undefined,
      facebook_url: String(fd.get('facebook') ?? '') || undefined,
      portfolio_url: String(fd.get('portfolio') ?? '') || undefined,
      resume_url: String(fd.get('resume') ?? '') || undefined,
      experience: String(fd.get('experience') ?? '') || undefined,
      expected_salary: String(fd.get('salary') ?? '') || undefined,
      available_from: String(fd.get('available') ?? '') || undefined,
      message: String(fd.get('message') ?? '') || undefined,
      answers: customFields.map((f, i) => ({
        label: f.label,
        value: String(fd.get(`custom_${i}`) ?? ''),
      })),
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
        <Field label="Phone / WhatsApp" htmlFor="ap-phone">
          <Input id="ap-phone" name="phone" required placeholder="+63 9XX XXX XXXX" />
        </Field>
      </div>
      <Field label="City / Location" htmlFor="ap-location">
        <Input id="ap-location" name="location" placeholder="e.g. Surallah, South Cotabato" />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Facebook profile" htmlFor="ap-facebook">
          <Input id="ap-facebook" name="facebook" type="url" placeholder="https://facebook.com/you" />
        </Field>
        <Field label="Portfolio / work samples" htmlFor="ap-portfolio">
          <Input id="ap-portfolio" name="portfolio" type="url" placeholder="https://…" />
        </Field>
      </div>
      <Field label="Resume / CV link" htmlFor="ap-resume">
        <Input
          id="ap-resume"
          name="resume"
          type="url"
          required
          placeholder="Google Drive / PDF link (set sharing to “anyone with the link”)"
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Experience" htmlFor="ap-exp">
          <select id="ap-exp" name="experience" required defaultValue="" className={selectClass}>
            <option value="" disabled>
              Select…
            </option>
            {EXPERIENCE_LEVELS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Expected salary (₱)" htmlFor="ap-salary">
          <Input id="ap-salary" name="salary" placeholder="e.g. 18,000/mo" />
        </Field>
        <Field label="Can start on" htmlFor="ap-available">
          <Input id="ap-available" name="available" type="date" />
        </Field>
      </div>

      {customFields.length > 0 && (
        <div className="space-y-4 rounded-2xl border border-border/60 bg-muted/30 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Additional questions
          </p>
          {customFields.map((f, i) => (
            <Field key={`${f.label}-${i}`} label={f.label} htmlFor={`ap-custom-${i}`}>
              {f.type === 'textarea' ? (
                <Textarea
                  id={`ap-custom-${i}`}
                  name={`custom_${i}`}
                  required={f.required}
                  placeholder="Your answer"
                />
              ) : (
                <Input
                  id={`ap-custom-${i}`}
                  name={`custom_${i}`}
                  required={f.required}
                  placeholder="Your answer"
                />
              )}
            </Field>
          ))}
        </div>
      )}

      <Field label="Why should we hire you?" htmlFor="ap-message">
        <Textarea
          id="ap-message"
          name="message"
          required
          minLength={20}
          placeholder="Tell us about yourself — experience, best work, and why KC…"
        />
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
