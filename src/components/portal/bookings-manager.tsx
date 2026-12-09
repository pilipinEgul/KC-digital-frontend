'use client';

import * as React from 'react';
import { Mail, Building2, Clock, Video, Check, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { updateBookingAction } from '@/lib/actions/bookings';
import type { Booking, BookingStatus } from '@/lib/server/bookings';
import { cn } from '@/lib/utils';

const STATUSES: BookingStatus[] = ['pending', 'confirmed', 'completed', 'cancelled'];

const statusTone: Record<BookingStatus, string> = {
  pending: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
  confirmed: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
  completed: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
  cancelled: 'bg-red-500/15 text-red-600 dark:text-red-400',
};

function when(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function BookingCard({ booking }: { booking: Booking }) {
  const [status, setStatus] = React.useState<BookingStatus>(booking.status);
  const [link, setLink] = React.useState(booking.meeting_link ?? '');
  const [saving, setSaving] = React.useState<string | null>(null);

  const move = async (next: BookingStatus) => {
    if (next === status) return;
    const prev = status;
    setStatus(next);
    setSaving(next);
    const res = await updateBookingAction(booking.id, { status: next });
    setSaving(null);
    if (!res.ok) setStatus(prev);
  };

  const saveLink = async () => {
    setSaving('link');
    await updateBookingAction(booking.id, { meeting_link: link.trim() || null });
    setSaving(null);
  };

  const upcoming = new Date(booking.scheduled_for) > new Date();

  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-semibold">{booking.contact_name}</p>
          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <a href={`mailto:${booking.contact_email}`} className="inline-flex items-center gap-1 hover:text-brand">
              <Mail className="size-3" /> {booking.contact_email}
            </a>
            {booking.company && (
              <span className="inline-flex items-center gap-1">
                <Building2 className="size-3" /> {booking.company}
              </span>
            )}
          </div>
        </div>
        <span className={cn('rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize', statusTone[status])}>
          {status}
        </span>
      </div>

      <div className="flex items-center gap-2 text-sm">
        <Clock className="size-4 text-brand" />
        <span className="font-medium">{when(booking.scheduled_for)}</span>
        <span className="text-xs text-muted-foreground">({booking.timezone})</span>
        {upcoming && status !== 'cancelled' && (
          <span className="rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-bold text-brand">upcoming</span>
        )}
      </div>

      {booking.notes && <p className="text-xs text-muted-foreground">{booking.notes}</p>}

      {/* Meeting link */}
      <div className="flex items-center gap-2">
        <Video className="size-4 shrink-0 text-muted-foreground" />
        <Input
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="Paste Google Meet / Zoom link…"
          className="h-9"
        />
        <Button size="sm" variant="outline" onClick={saveLink} disabled={saving === 'link'}>
          {saving === 'link' ? <Loader2 className="size-4 animate-spin" /> : <Check className="size-4" />}
          Save
        </Button>
      </div>

      {/* Pipeline */}
      <div className="flex flex-wrap gap-1.5 border-t border-border/60 pt-3">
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
    </Card>
  );
}

export function BookingsManager({ initial, error }: { initial: Booking[]; error?: string }) {
  const [filter, setFilter] = React.useState<BookingStatus | 'all'>('all');
  const shown = filter === 'all' ? initial : initial.filter((b) => b.status === filter);

  return (
    <>
      {error && (
        <p className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/5 px-4 py-2.5 text-xs text-amber-500">
          {error}
        </p>
      )}

      <div className="mb-5 flex flex-wrap items-center gap-1.5">
        {(['all', ...STATUSES] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setFilter(s)}
            className={cn(
              'rounded-full px-3 py-1 text-xs font-semibold capitalize transition-colors',
              filter === s ? 'bg-brand text-brand-foreground' : 'bg-muted text-muted-foreground hover:bg-muted/70',
            )}
          >
            {s}
            {s !== 'all' && ` (${initial.filter((b) => b.status === s).length})`}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <Card className="grid place-items-center py-12 text-center text-sm text-muted-foreground">
          No bookings{filter === 'all' ? ' yet' : ` with status “${filter}”`}.
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {shown.map((b) => (
            <BookingCard key={b.id} booking={b} />
          ))}
        </div>
      )}
    </>
  );
}
