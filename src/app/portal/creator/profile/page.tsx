'use client';

import * as React from 'react';
import { BadgeCheck, Save } from 'lucide-react';
import { PageHeader } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import { UploadSlot } from '@/components/ui/upload';
import { cn } from '@/lib/utils';

const NICHES = ['Lifestyle', 'Travel', 'Fashion', 'Beauty', 'Fitness', 'Food', 'Tech', 'Gaming', 'Live Selling'];

export default function CreatorProfilePage() {
  const [niches, setNiches] = React.useState<Set<string>>(new Set(['Lifestyle', 'Travel']));
  const [saved, setSaved] = React.useState(false);

  const toggleNiche = (n: string) =>
    setNiches((prev) => {
      const next = new Set(prev);
      if (next.has(n)) next.delete(n);
      else next.add(n);
      return next;
    });

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    // Phase 2: PATCH /api/v1/creator/profile (+ media upload)
    await new Promise((r) => setTimeout(r, 400));
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <>
      <PageHeader
        eyebrow="/portal/creator/profile"
        title="Creator Profile"
        description="This is what brands see when they discover you — keep it sharp."
        action={
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <BadgeCheck className="size-4" /> Verified Pro Creator
          </span>
        }
      />

      <form onSubmit={save} className="grid max-w-5xl gap-6 lg:grid-cols-5">
        {/* ── Left: identity + socials + rates ── */}
        <div className="space-y-6 lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Creator details</CardTitle>
            </CardHeader>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Display name" htmlFor="name">
                <Input id="name" defaultValue="Alex Rivera" />
              </Field>
              <Field label="Location" htmlFor="loc">
                <Input id="loc" defaultValue="Surallah, South Cotabato" />
              </Field>
              <div className="sm:col-span-2">
                <Field label="Bio" htmlFor="bio">
                  <Textarea
                    id="bio"
                    defaultValue="Lifestyle & travel storyteller. 148K across platforms — brand collabs that feel native, not forced."
                  />
                </Field>
              </div>
            </div>

            <div className="mt-5 space-y-2">
              <span className="text-sm font-medium">Niches</span>
              <div className="flex flex-wrap gap-2">
                {NICHES.map((n) => (
                  <button
                    key={n}
                    type="button"
                    aria-pressed={niches.has(n)}
                    onClick={() => toggleNiche(n)}
                    className={cn(
                      'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                      niches.has(n)
                        ? 'border-brand bg-brand text-brand-foreground shadow-sm'
                        : 'border-border text-muted-foreground hover:border-brand/50 hover:text-foreground',
                    )}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Social links</CardTitle>
            </CardHeader>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="TikTok" htmlFor="tt">
                <Input id="tt" defaultValue="@alexrivera" />
              </Field>
              <Field label="Instagram" htmlFor="ig">
                <Input id="ig" defaultValue="@alexrivera" />
              </Field>
              <Field label="YouTube" htmlFor="yt">
                <Input id="yt" placeholder="channel URL" />
              </Field>
              <Field label="Facebook page" htmlFor="fb">
                <Input id="fb" placeholder="page URL" />
              </Field>
            </div>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Rates</CardTitle>
            </CardHeader>
            <div className="grid gap-5 sm:grid-cols-3">
              <Field label="Per reel (₱)" htmlFor="r1">
                <Input id="r1" inputMode="numeric" defaultValue="15,000" />
              </Field>
              <Field label="Per photo post (₱)" htmlFor="r2">
                <Input id="r2" inputMode="numeric" defaultValue="8,000" />
              </Field>
              <Field label="Live session (₱)" htmlFor="r3">
                <Input id="r3" inputMode="numeric" defaultValue="12,000" />
              </Field>
            </div>
          </Card>
        </div>

        {/* ── Right: verification documents (blueprint requirement) ── */}
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Verification</CardTitle>
            </CardHeader>
            <p className="-mt-2 mb-4 text-xs text-muted-foreground">
              Required to receive campaign payouts. Reviewed by the KC team within 2 business days.
            </p>
            <div className="space-y-4">
              <UploadSlot label="Government ID" hint="JPG/PNG/PDF · max 10 MB" accept="image/*,.pdf" preview />
              <UploadSlot label="Resume / media kit" hint="PDF · max 10 MB" accept=".pdf" />
              <UploadSlot label="Sample work" hint="Video or image of your best collab" accept="image/*,video/*" preview />
            </div>
          </Card>

          <Button type="submit" className="w-full">
            <Save /> {saved ? 'Saved ✓' : 'Save profile'}
          </Button>
        </div>
      </form>
    </>
  );
}
