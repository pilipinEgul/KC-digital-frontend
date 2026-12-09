'use client';

import * as React from 'react';
import {
  Plus,
  Link2,
  Check,
  Lock,
  LockOpen,
  Users,
  ExternalLink,
  BriefcaseBusiness,
  X,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import { Modal } from '@/components/ui/modal';
import { createVacancyAction, toggleVacancyAction } from '@/lib/actions/vacancies';
import type { CustomField, Vacancy } from '@/lib/server/vacancies';
import { ApplicantsModal } from '@/components/portal/applicants-modal';
import { cn } from '@/lib/utils';

const blankField = (): CustomField => ({ label: '', type: 'text', required: false });

/** Control-center hiring console: create vacancies (generates the shareable
 *  /careers/{slug} link), copy links, and open/close positions. */
export function HiringManager({ initial, live }: { initial: Vacancy[]; live: boolean }) {
  const [vacancies, setVacancies] = React.useState<Vacancy[]>(initial);
  const [creating, setCreating] = React.useState(false);
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [copied, setCopied] = React.useState<string | null>(null);
  const [justCreated, setJustCreated] = React.useState<Vacancy | null>(null);
  /** Google-Forms-style extra questions for the application form. */
  const [customFields, setCustomFields] = React.useState<CustomField[]>([]);
  const [viewing, setViewing] = React.useState<Vacancy | null>(null);

  const patchField = (i: number, patch: Partial<CustomField>) =>
    setCustomFields((prev) => prev.map((f, idx) => (idx === i ? { ...f, ...patch } : f)));

  const linkFor = (slug: string) =>
    `${typeof window !== 'undefined' ? window.location.origin : ''}/careers/${slug}`;

  const copy = (slug: string) => {
    navigator.clipboard?.writeText(linkFor(slug));
    setCopied(slug);
    setTimeout(() => setCopied(null), 1800);
  };

  const create = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSending(true);
    setError(null);
    const res = await createVacancyAction({
      title: String(fd.get('title') ?? ''),
      department: String(fd.get('department') ?? '') || undefined,
      location: String(fd.get('location') ?? '') || undefined,
      employment_type: String(fd.get('type') ?? '') || undefined,
      description: String(fd.get('description') ?? ''),
      requirements: String(fd.get('requirements') ?? '') || undefined,
      custom_fields: customFields.filter((f) => f.label.trim() !== ''),
    });
    setSending(false);
    if (!res.ok || !res.vacancy) {
      setError(res.error ?? 'Could not create the vacancy.');
      return;
    }
    setVacancies((prev) => [{ ...res.vacancy!, applications_count: 0 }, ...prev]);
    setCreating(false);
    setCustomFields([]);
    setJustCreated(res.vacancy);
  };

  const toggle = async (v: Vacancy) => {
    const next = v.status === 'open' ? 'closed' : 'open';
    // optimistic
    setVacancies((prev) => prev.map((x) => (x.slug === v.slug ? { ...x, status: next } : x)));
    const res = await toggleVacancyAction(v.slug, next);
    if (!res.ok) {
      setVacancies((prev) => prev.map((x) => (x.slug === v.slug ? { ...x, status: v.status } : x)));
      setError(res.error ?? 'Could not update the vacancy.');
    }
  };

  return (
    <>
      {!live && (
        <p className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-2.5 text-xs text-amber-500">
          Hiring API offline — showing sample data; changes won&apos;t persist.
        </p>
      )}
      {error && (
        <p className="mb-4 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-400">
          {error}
        </p>
      )}

      <div className="mb-5 flex items-center justify-between">
        <span className="font-mono text-xs text-muted-foreground">
          {vacancies.filter((v) => v.status === 'open').length} open ·{' '}
          {vacancies.filter((v) => v.status === 'closed').length} closed
        </span>
        <Button size="sm" onClick={() => setCreating(true)}>
          <Plus /> New vacancy
        </Button>
      </div>

      <div className="space-y-3">
        {vacancies.length === 0 && (
          <div className="grid place-items-center rounded-xl border border-border p-10 text-center text-sm text-muted-foreground">
            <BriefcaseBusiness className="mb-2 size-6" />
            No vacancies yet — create the first one.
          </div>
        )}
        {vacancies.map((v) => (
          <div
            key={v.slug}
            className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold">{v.title}</span>
                <span
                  className={cn(
                    'rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase',
                    v.status === 'open'
                      ? 'bg-emerald-500/15 text-emerald-400'
                      : 'bg-red-500/15 text-red-400',
                  )}
                >
                  {v.status}
                </span>
              </div>
              <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                <span className="font-mono">/careers/{v.slug}</span>
                <button
                  type="button"
                  onClick={() => setViewing(v)}
                  className="inline-flex items-center gap-1 font-medium text-brand hover:underline"
                >
                  <Users className="size-3" /> {v.applications_count ?? 0} applicants
                </button>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <Button variant="outline" size="sm" onClick={() => copy(v.slug)}>
                {copied === v.slug ? <Check className="text-emerald-400" /> : <Link2 />}
                {copied === v.slug ? 'Copied' : 'Copy link'}
              </Button>
              <a
                href={`/careers/${v.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-9 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:text-foreground"
                title="Preview"
              >
                <ExternalLink className="size-4" />
              </a>
              <Button
                size="sm"
                variant={v.status === 'open' ? 'secondary' : 'default'}
                onClick={() => toggle(v)}
              >
                {v.status === 'open' ? (
                  <>
                    <Lock /> Close
                  </>
                ) : (
                  <>
                    <LockOpen /> Reopen
                  </>
                )}
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Create modal */}
      <Modal open={creating} onClose={() => setCreating(false)} title="New vacancy">
        <form onSubmit={create} className="space-y-4">
          <Field label="Job title" htmlFor="v-title">
            <Input id="v-title" name="title" required placeholder="e.g. Social Media Manager" />
          </Field>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Department" htmlFor="v-dept">
              <Input id="v-dept" name="department" placeholder="Marketing" />
            </Field>
            <Field label="Location" htmlFor="v-loc">
              <Input id="v-loc" name="location" placeholder="Surallah HQ / Remote" />
            </Field>
            <Field label="Type" htmlFor="v-type">
              <Input id="v-type" name="type" placeholder="Full-time" />
            </Field>
          </div>
          <Field label="Description" htmlFor="v-desc">
            <Textarea id="v-desc" name="description" required placeholder="What this role does at KC…" />
          </Field>
          <Field label="Requirements (one per line)" htmlFor="v-req">
            <Textarea
              id="v-req"
              name="requirements"
              placeholder={'1+ year experience\nStrong copywriting\nCanva skills'}
            />
          </Field>

          {/* Google-Forms-style custom questions */}
          <div className="space-y-2 rounded-xl border border-border bg-muted/30 p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Extra questions on the apply form</span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCustomFields((prev) => [...prev, blankField()])}
              >
                <Plus /> Add question
              </Button>
            </div>
            {customFields.length === 0 && (
              <p className="text-xs text-muted-foreground">
                e.g. add an &ldquo;Address&rdquo; field and applicants will be asked for it.
              </p>
            )}
            {customFields.map((f, i) => (
              <div key={i} className="flex flex-wrap items-center gap-2">
                <Input
                  aria-label={`Question ${i + 1} label`}
                  placeholder="e.g. Address"
                  value={f.label}
                  onChange={(e) => patchField(i, { label: e.target.value })}
                  className="h-9 min-w-40 flex-1"
                />
                <select
                  aria-label={`Question ${i + 1} type`}
                  value={f.type}
                  onChange={(e) => patchField(i, { type: e.target.value as CustomField['type'] })}
                  className="h-9 rounded-lg border border-input bg-background px-2 text-xs outline-none"
                >
                  <option value="text">Short answer</option>
                  <option value="textarea">Paragraph</option>
                </select>
                <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={f.required}
                    onChange={(e) => patchField(i, { required: e.target.checked })}
                    className="size-3.5 accent-[var(--tw-prose-links,#06b6d4)]"
                  />
                  Required
                </label>
                <button
                  type="button"
                  aria-label={`Remove question ${i + 1}`}
                  onClick={() => setCustomFields((prev) => prev.filter((_, idx) => idx !== i))}
                  className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-muted hover:text-red-400"
                >
                  <X className="size-4" />
                </button>
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setCreating(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={sending}>
              <Plus /> {sending ? 'Creating…' : 'Create & generate link'}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Link-generated confirmation */}
      <Modal
        open={!!justCreated}
        onClose={() => setJustCreated(null)}
        title="Vacancy published 🎉"
      >
        {justCreated && (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              <strong className="text-foreground">{justCreated.title}</strong> is live. Share this
            link anywhere — applicants land on the role page and apply.
            </p>
            <div className="flex items-center gap-2 rounded-xl border border-border bg-muted/40 p-3">
              <span className="min-w-0 flex-1 truncate font-mono text-xs">
                {linkFor(justCreated.slug)}
              </span>
              <Button size="sm" variant="outline" onClick={() => copy(justCreated.slug)}>
                {copied === justCreated.slug ? <Check className="text-emerald-400" /> : <Link2 />}
                {copied === justCreated.slug ? 'Copied' : 'Copy'}
              </Button>
            </div>
            <a
              href={`/careers/${justCreated.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand"
            >
              Preview the page <ExternalLink className="size-4" />
            </a>
          </div>
        )}
      </Modal>

      {/* Applicants viewer */}
      <ApplicantsModal
        slug={viewing?.slug ?? null}
        title={viewing?.title ?? ''}
        open={!!viewing}
        onClose={() => setViewing(null)}
      />
    </>
  );
}
