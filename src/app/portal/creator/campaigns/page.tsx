'use client';

import * as React from 'react';
import { Check, Send, Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import { Modal } from '@/components/ui/modal';

interface OpenCampaign {
  id: string;
  brand: string;
  title: string;
  budget: string;
  tags: string[];
  match: number;
  deadline: string;
}

const openCampaigns: OpenCampaign[] = [
  { id: 'oc_1', brand: 'Cleah Shop', title: 'Summer Launch reels', budget: '₱15,000 / deliverable', tags: ['Fashion', 'Reels'], match: 96, deadline: 'Dec 12' },
  { id: 'oc_2', brand: 'KC Travel', title: 'Destination vlog series', budget: '₱40,000 / vlog', tags: ['Travel', 'YouTube'], match: 88, deadline: 'Dec 20' },
  { id: 'oc_3', brand: 'Vertex Fitness', title: 'Fitness transformation', budget: '₱12,000 / post', tags: ['Fitness', 'IG'], match: 81, deadline: 'Jan 5' },
  { id: 'oc_4', brand: 'Harbor Cafe', title: 'Café opening live sell', budget: '₱9,500 / session', tags: ['F&B', 'Live'], match: 74, deadline: 'Dec 9' },
];

export default function CreatorCampaignsPage() {
  const [applying, setApplying] = React.useState<OpenCampaign | null>(null);
  const [applied, setApplied] = React.useState<Set<string>>(new Set());
  const [pitch, setPitch] = React.useState('');
  const [rate, setRate] = React.useState('');
  const [sending, setSending] = React.useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!applying) return;
    setSending(true);
    // Phase 2: POST /api/v1/creator/applications
    await new Promise((r) => setTimeout(r, 500));
    setApplied((prev) => new Set(prev).add(applying.id));
    setSending(false);
    setApplying(null);
    setPitch('');
    setRate('');
  };

  return (
    <>
      <PageHeader
        eyebrow="/portal/creator/campaigns"
        title="Open Campaigns"
        description="Campaigns matched to your profile and niche — apply with a pitch and your rate."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {openCampaigns.map((c) => {
          const isApplied = applied.has(c.id);
          return (
            <Card key={c.id} className="transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md">
              <CardHeader>
                <div>
                  <p className="text-sm text-muted-foreground">{c.brand}</p>
                  <CardTitle className="mt-1">{c.title}</CardTitle>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-bold text-brand">
                  <Sparkles className="size-3" /> {c.match}% match
                </span>
              </CardHeader>
              <div className="flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <Badge key={t} tone="brand">
                    {t}
                  </Badge>
                ))}
                <Badge tone="neutral">Apply by {c.deadline}</Badge>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-sm font-semibold">{c.budget}</span>
                {isApplied ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3.5 py-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    <Check className="size-4" /> Applied
                  </span>
                ) : (
                  <Button size="sm" onClick={() => setApplying(c)}>
                    Apply
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Application modal */}
      <Modal
        open={!!applying}
        onClose={() => setApplying(null)}
        title={applying ? `Apply — ${applying.title}` : ''}
      >
        {applying && (
          <form onSubmit={submit} className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-muted/60 px-4 py-3 text-sm">
              <span className="text-muted-foreground">{applying.brand}</span>
              <span className="font-semibold">{applying.budget}</span>
            </div>
            <Field label="Your pitch" htmlFor="pitch">
              <Textarea
                id="pitch"
                required
                minLength={20}
                placeholder="Why you're the right creator for this campaign — concept, angle, past results…"
                value={pitch}
                onChange={(e) => setPitch(e.target.value)}
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Your rate (₱)" htmlFor="rate">
                <Input
                  id="rate"
                  inputMode="numeric"
                  required
                  placeholder="15,000"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                />
              </Field>
              <Field label="Best work link" htmlFor="link">
                <Input id="link" type="url" placeholder="https://tiktok.com/…" />
              </Field>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="ghost" onClick={() => setApplying(null)}>
                Cancel
              </Button>
              <Button type="submit" disabled={sending || pitch.length < 20}>
                <Send /> {sending ? 'Sending…' : 'Submit application'}
              </Button>
            </div>
          </form>
        )}
      </Modal>
    </>
  );
}
