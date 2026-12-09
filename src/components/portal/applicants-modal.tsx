'use client';

import * as React from 'react';
import {
  Mail,
  Phone,
  MapPin,
  FileText,
  Link2,
  Facebook,
  Briefcase,
  Wallet,
  CalendarDays,
  Loader2,
} from 'lucide-react';
import { Modal } from '@/components/ui/modal';
import { listApplicationsAction, setApplicationStatusAction } from '@/lib/actions/vacancies';
import type { Application, ApplicationStatus } from '@/lib/server/vacancies';
import { cn } from '@/lib/utils';

const STATUSES: ApplicationStatus[] = ['new', 'reviewing', 'shortlisted', 'hired', 'rejected'];

const statusTone: Record<ApplicationStatus, string> = {
  new: 'bg-muted text-muted-foreground',
  reviewing: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
  shortlisted: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  hired: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  rejected: 'bg-red-500/15 text-red-600 dark:text-red-400',
};

function Link_({ href, icon: Icon, label }: { href: string; icon: typeof Mail; label: string }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs text-foreground/80 transition-colors hover:bg-brand/10 hover:text-brand"
    >
      <Icon className="size-3.5" /> {label}
    </a>
  );
}

function ApplicantCard({ slug, app }: { slug: string; app: Application }) {
  const [status, setStatus] = React.useState<ApplicationStatus>(app.status);
  const [saving, setSaving] = React.useState<ApplicationStatus | null>(null);

  const move = async (next: ApplicationStatus) => {
    if (next === status) return;
    const prev = status;
    setStatus(next);
    setSaving(next);
    const res = await setApplicationStatusAction(slug, app.id, next);
    setSaving(null);
    if (!res.ok) setStatus(prev);
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-semibold">{app.name}</p>
          <p className="text-xs text-muted-foreground">
            Applied {new Date(app.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
          </p>
        </div>
        <span className={cn('rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize', statusTone[status])}>
          {status}
        </span>
      </div>

      {/* Contact + links */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        <Link_ href={`mailto:${app.email}`} icon={Mail} label={app.email} />
        {app.phone && <Link_ href={`tel:${app.phone}`} icon={Phone} label={app.phone} />}
        {app.resume_url && <Link_ href={app.resume_url} icon={FileText} label="Resume" />}
        {app.portfolio_url && <Link_ href={app.portfolio_url} icon={Link2} label="Portfolio" />}
        {app.facebook_url && <Link_ href={app.facebook_url} icon={Facebook} label="Facebook" />}
      </div>

      {/* Facts */}
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {app.location && <span className="inline-flex items-center gap-1"><MapPin className="size-3" /> {app.location}</span>}
        {app.experience && <span className="inline-flex items-center gap-1"><Briefcase className="size-3" /> {app.experience}</span>}
        {app.expected_salary && <span className="inline-flex items-center gap-1"><Wallet className="size-3" /> ₱{app.expected_salary}</span>}
        {app.available_from && (
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="size-3" /> from {new Date(app.available_from).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        )}
      </div>

      {app.message && <p className="mt-3 rounded-lg bg-muted/50 p-3 text-sm text-foreground/80">{app.message}</p>}

      {app.answers && app.answers.length > 0 && (
        <dl className="mt-3 space-y-1.5">
          {app.answers.map((a, i) => (
            <div key={i} className="text-sm">
              <dt className="text-xs font-semibold text-muted-foreground">{a.label}</dt>
              <dd>{a.value || <span className="text-muted-foreground">—</span>}</dd>
            </div>
          ))}
        </dl>
      )}

      {/* Pipeline controls */}
      <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border/60 pt-3">
        {STATUSES.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => move(s)}
            disabled={!!saving}
            className={cn(
              'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold capitalize transition-all disabled:opacity-60',
              s === status
                ? 'bg-foreground text-background'
                : 'border border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground',
            )}
          >
            {saving === s && <Loader2 className="size-3 animate-spin" />}
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ApplicantsModal({
  slug,
  title,
  open,
  onClose,
}: {
  slug: string | null;
  title: string;
  open: boolean;
  onClose: () => void;
}) {
  const [loading, setLoading] = React.useState(false);
  const [apps, setApps] = React.useState<Application[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (!open || !slug) return;
    let active = true;
    setLoading(true);
    setError(null);
    listApplicationsAction(slug).then((res) => {
      if (!active) return;
      setApps(res.applications);
      setError(res.error ?? null);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [open, slug]);

  return (
    <Modal open={open} onClose={onClose} title={`Applicants — ${title}`} className="max-w-2xl">
      {loading ? (
        <div className="grid place-items-center py-12 text-muted-foreground">
          <Loader2 className="size-6 animate-spin" />
        </div>
      ) : error ? (
        <p className="rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-600">{error}</p>
      ) : apps.length === 0 ? (
        <p className="py-12 text-center text-sm text-muted-foreground">No applications yet.</p>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">{apps.length} applicant{apps.length === 1 ? '' : 's'}</p>
          {slug && apps.map((a) => <ApplicantCard key={a.id} slug={slug} app={a} />)}
        </div>
      )}
    </Modal>
  );
}
