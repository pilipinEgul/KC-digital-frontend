'use client';

import * as React from 'react';
import {
  CalendarCheck,
  Video,
  Check,
  Clock,
  ChevronLeft,
  ChevronRight,
  Globe2,
  ArrowLeft,
} from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { Modal } from '@/components/ui/modal';
import { bookDiscoveryCallAction } from '@/lib/actions/bookings';
import { cn } from '@/lib/utils';

const SLOTS = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const slotToTime: Record<string, [number, number]> = {
  '9:00 AM': [9, 0],
  '10:30 AM': [10, 30],
  '1:00 PM': [13, 0],
  '2:30 PM': [14, 30],
  '4:00 PM': [16, 0],
};

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/**
 * Calendly-style booking (left host panel · right date/time picker) that
 * POSTs to the Laravel API → Postgres `discovery_calls` via a server action.
 */
export function DiscoveryCallCard() {
  const [open, setOpen] = React.useState(false);
  const [booked, setBooked] = React.useState<string | null>(null);

  // Calendar state
  const today = React.useMemo(() => startOfDay(new Date()), []);
  const [month, setMonth] = React.useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [date, setDate] = React.useState<Date | null>(null);
  const [slot, setSlot] = React.useState<string | null>(null);

  // Details step
  const [step, setStep] = React.useState<'pick' | 'details'>('pick');
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [sending, setSending] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const monthLabel = month.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const atCurrentMonth =
    month.getFullYear() === today.getFullYear() && month.getMonth() === today.getMonth();

  // Build the day grid: leading blanks + days of month.
  const grid = React.useMemo(() => {
    const first = new Date(month.getFullYear(), month.getMonth(), 1);
    const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = Array.from({ length: first.getDay() }, () => null);
    for (let d = 1; d <= days; d++) {
      cells.push(new Date(month.getFullYear(), month.getMonth(), d));
    }
    return cells;
  }, [month]);

  const selectable = (d: Date) => d >= today && d.getDay() !== 0; // no past days, no Sundays

  const reset = () => {
    setStep('pick');
    setDate(null);
    setSlot(null);
    setError(null);
  };

  const confirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !slot) return;
    setSending(true);
    setError(null);
    const [h, m] = slotToTime[slot] ?? [9, 0];
    const when = new Date(date);
    when.setHours(h, m, 0, 0);

    const res = await bookDiscoveryCallAction({
      contact_name: name,
      contact_email: email,
      scheduled_for: when.toISOString(),
      timezone: 'Asia/Manila',
      notes: 'Booked from the brand portal',
    });

    setSending(false);
    if (!res.ok) {
      setError(res.error ?? 'Something went wrong — please try again.');
      return;
    }
    setBooked(
      `${when.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} · ${slot}`,
    );
    setOpen(false);
    reset();
  };

  return (
    <>
      {/* Dashboard card */}
      <Card className="border-brand/30 bg-gradient-to-br from-brand/5 to-transparent">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="size-4 text-brand" /> Discovery call
          </CardTitle>
        </CardHeader>
        {booked ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              <Check className="size-4 shrink-0" /> Booked — {booked}
            </div>
            <p className="text-xs text-muted-foreground">
              Web conferencing details will be provided upon confirmation.
            </p>
            <Button variant="outline" size="sm" onClick={() => { setBooked(null); setOpen(true); }}>
              Reschedule
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              A free 1-hour discovery call and social media audit with the KC strategy team.
            </p>
            <Button size="sm" onClick={() => setOpen(true)}>
              <CalendarCheck /> Book a free call
            </Button>
          </div>
        )}
      </Card>

      {/* ── Calendly-style booking dialog ── */}
      <Modal
        open={open}
        onClose={() => { setOpen(false); reset(); }}
        title="Book a discovery call"
        bare
        className="max-w-3xl p-0"
      >
        <div className="relative grid md:grid-cols-[1fr_1.25fr]">
          {/* Corner ribbon (clipped in its own layer so the modal can scroll) */}
          <span
            className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-3xl"
            aria-hidden
          >
            <span className="absolute -right-10 top-5 rotate-45 bg-[#16131F] px-10 py-1 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-amber-400">
              Free · 1 hr
            </span>
          </span>

          {/* ── Left: host panel ── */}
          <div className="border-b border-border p-7 md:border-b-0 md:border-r">
            <img
              src="/kc-logo.png"
              alt="Cleah Araujo Belloga"
              className="size-14 rounded-full border-2 border-brand/30 object-cover object-top shadow-sm"
            />
            <p className="mt-4 text-sm font-semibold text-muted-foreground">Cleah Araujo Belloga</p>
            <h2 className="mt-0.5 font-display text-2xl font-extrabold leading-tight tracking-tight">
              KC Digital Marketing Services
            </h2>

            <div className="mt-5 space-y-2.5 text-sm text-muted-foreground">
              <p className="flex items-center gap-2.5">
                <Clock className="size-4 shrink-0" /> 1 hr
              </p>
              <p className="flex items-start gap-2.5">
                <Video className="mt-0.5 size-4 shrink-0" />
                Web conferencing details provided upon confirmation.
              </p>
            </div>

            <div className="mt-6 space-y-3 text-sm leading-relaxed">
              <p className="font-semibold">Hello, Future Client! 💜</p>
              <p className="text-muted-foreground">
                Welcome to KC Digital Marketing Services! Here you can easily book your{' '}
                <strong className="text-foreground">FREE</strong> discovery call and social media
                auditing. We&apos;re looking forward to working with you!
              </p>
            </div>
          </div>

          {/* ── Right: date & time / details ── */}
          <div className="p-7">
            {step === 'pick' ? (
              <>
                <h3 className="font-display text-lg font-extrabold tracking-tight">
                  Select a Date &amp; Time
                </h3>

                {/* Month navigation */}
                <div className="mt-4 flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="Previous month"
                    disabled={atCurrentMonth}
                    onClick={() =>
                      setMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))
                    }
                    className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted disabled:opacity-30"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <span className="text-sm font-bold">{monthLabel}</span>
                  <button
                    type="button"
                    aria-label="Next month"
                    onClick={() =>
                      setMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))
                    }
                    className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>

                {/* Calendar grid */}
                <div className="mt-3 grid grid-cols-7 gap-1 text-center">
                  {WEEKDAYS.map((d) => (
                    <span key={d} className="py-1 text-[11px] font-semibold text-muted-foreground">
                      {d}
                    </span>
                  ))}
                  {grid.map((d, i) =>
                    d === null ? (
                      <span key={`blank-${i}`} />
                    ) : (
                      <button
                        key={d.toISOString()}
                        type="button"
                        disabled={!selectable(d)}
                        aria-pressed={date?.getTime() === d.getTime()}
                        onClick={() => { setDate(d); setSlot(null); }}
                        className={cn(
                          'relative mx-auto grid size-9 place-items-center rounded-full text-sm font-semibold transition-all',
                          date?.getTime() === d.getTime()
                            ? 'bg-brand text-brand-foreground shadow-md'
                            : selectable(d)
                              ? 'bg-brand/10 text-brand hover:bg-brand/20'
                              : 'text-muted-foreground/50',
                        )}
                      >
                        {d.getDate()}
                        {d.getTime() === today.getTime() && (
                          <span className="absolute bottom-1 size-1 rounded-full bg-current" aria-hidden />
                        )}
                      </button>
                    ),
                  )}
                </div>

                {/* Time slots for the chosen date */}
                {date && (
                  <div className="mt-4 space-y-2">
                    <span className="text-xs font-semibold text-muted-foreground">
                      {date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {SLOTS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          aria-pressed={slot === t}
                          onClick={() => setSlot(t)}
                          className={cn(
                            'rounded-lg border px-2 py-2 text-xs font-bold transition-all',
                            slot === t
                              ? 'border-brand bg-brand text-brand-foreground shadow-sm'
                              : 'border-brand/40 text-brand hover:bg-brand/10',
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Timezone + continue */}
                <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Globe2 className="size-3.5" /> Philippine Time (GMT+8)
                  </span>
                  <Button size="sm" disabled={!date || !slot} onClick={() => setStep('details')}>
                    Continue
                  </Button>
                </div>
              </>
            ) : (
              /* ── Details + confirm ── */
              <form onSubmit={confirm} className="flex h-full flex-col">
                <button
                  type="button"
                  onClick={() => setStep('pick')}
                  className="mb-4 inline-flex items-center gap-1 text-xs font-semibold text-brand"
                >
                  <ArrowLeft className="size-3.5" /> Change time
                </button>

                <div className="mb-5 rounded-xl bg-brand/5 px-4 py-3 text-sm">
                  <span className="font-bold">
                    {date?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                  </span>{' '}
                  · {slot} <span className="text-muted-foreground">(PHT, 1 hr)</span>
                </div>

                <div className="space-y-4">
                  <Field label="Your name" htmlFor="bk-name">
                    <Input
                      id="bk-name"
                      required
                      placeholder="Full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </Field>
                  <Field label="Email" htmlFor="bk-email">
                    <Input
                      id="bk-email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </Field>
                </div>

                {error && (
                  <p className="mt-3 rounded-lg bg-red-500/10 px-3 py-2 text-xs font-medium text-red-600">
                    {error}
                  </p>
                )}

                <div className="mt-auto pt-5">
                  <Button type="submit" className="w-full" disabled={sending || !name || !email}>
                    <CalendarCheck /> {sending ? 'Scheduling…' : 'Schedule event'}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Modal>
    </>
  );
}
