'use client';

import * as React from 'react';
import { CalendarCheck, Video, Check } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { cn } from '@/lib/utils';

const SLOTS = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];

/** Next 5 weekdays, computed client-side. */
function nextBusinessDays(count: number): { label: string; sub: string }[] {
  const days: { label: string; sub: string }[] = [];
  const d = new Date();
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    const day = d.getDay();
    if (day === 0 || day === 6) continue;
    days.push({
      label: d.toLocaleDateString('en-US', { weekday: 'short' }),
      sub: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    });
  }
  return days;
}

/** Discovery-call booking card + slot-picker modal (brand dashboard). */
export function DiscoveryCallCard() {
  const [open, setOpen] = React.useState(false);
  const [days, setDays] = React.useState<{ label: string; sub: string }[]>([]);
  const [day, setDay] = React.useState(0);
  const [slot, setSlot] = React.useState<string | null>(null);
  const [booked, setBooked] = React.useState<string | null>(null);

  React.useEffect(() => setDays(nextBusinessDays(5)), []);

  const confirm = async () => {
    // Phase 2: POST /api/v1/brand/discovery-calls (Google Meet / Calendly)
    await new Promise((r) => setTimeout(r, 400));
    setBooked(`${days[day]?.label} ${days[day]?.sub} · ${slot}`);
    setOpen(false);
  };

  return (
    <>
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
              A Google Meet invite will land in your inbox. Need to move it? Rebook anytime.
            </p>
            <Button variant="outline" size="sm" onClick={() => { setBooked(null); setSlot(null); setOpen(true); }}>
              Reschedule
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground">
              30 minutes with the KC strategy team — goals, budget, and the fastest route to launch.
            </p>
            <Button size="sm" onClick={() => setOpen(true)}>
              <CalendarCheck /> Book a free call
            </Button>
          </div>
        )}
      </Card>

      <Modal open={open} onClose={() => setOpen(false)} title="Book your discovery call">
        <div className="space-y-5">
          <div className="space-y-2">
            <span className="text-sm font-medium">Pick a day</span>
            <div className="grid grid-cols-5 gap-2">
              {days.map((d, i) => (
                <button
                  key={d.sub}
                  type="button"
                  aria-pressed={day === i}
                  onClick={() => setDay(i)}
                  className={cn(
                    'rounded-xl border px-1 py-2.5 text-center transition-all',
                    day === i
                      ? 'border-brand bg-brand/10 text-brand shadow-sm'
                      : 'border-border text-muted-foreground hover:border-brand/40',
                  )}
                >
                  <span className="block text-[11px] font-bold">{d.label}</span>
                  <span className="block text-[10px]">{d.sub}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-sm font-medium">Pick a time (PHT)</span>
            <div className="flex flex-wrap gap-2">
              {SLOTS.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={slot === t}
                  onClick={() => setSlot(t)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                    slot === t
                      ? 'border-brand bg-brand text-brand-foreground shadow-sm'
                      : 'border-border text-muted-foreground hover:border-brand/50',
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-border/60 pt-4">
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={confirm} disabled={!slot}>
              <CalendarCheck /> Confirm booking
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
}
