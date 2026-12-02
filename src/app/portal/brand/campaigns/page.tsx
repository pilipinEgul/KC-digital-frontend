'use client';

import * as React from 'react';
import { Plus, Rocket } from 'lucide-react';
import { PageHeader, StatusBadge } from '@/components/portal/widgets';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { Textarea } from '@/components/ui/textarea';
import { Modal } from '@/components/ui/modal';
import { demoBrandCampaigns, type DemoCampaign } from '@/lib/portal';
import { cn } from '@/lib/utils';

const SERVICES = ['Creator Marketing', 'Meta Ads', 'TikTok Ads', 'Content Production', 'Live Selling', 'E-Commerce'];

export default function BrandCampaignsPage() {
  const [campaigns, setCampaigns] = React.useState<DemoCampaign[]>(demoBrandCampaigns);
  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState('');
  const [budget, setBudget] = React.useState('');
  const [goal, setGoal] = React.useState('');
  const [services, setServices] = React.useState<Set<string>>(new Set(['Creator Marketing']));
  const [sending, setSending] = React.useState(false);

  const toggleService = (s: string) =>
    setServices((prev) => {
      const next = new Set(prev);
      if (next.has(s)) next.delete(s);
      else next.add(s);
      return next;
    });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    // Phase 2: POST /api/v1/brand/campaigns (brief → KC strategy review)
    await new Promise((r) => setTimeout(r, 500));
    setCampaigns((prev) => [
      {
        id: `c_${Date.now()}`,
        name: name.trim(),
        status: 'draft',
        budget: budget.trim() ? `₱${budget.trim()}` : '₱—',
        creators: 0,
        updatedAt: 'just now',
      },
      ...prev,
    ]);
    setSending(false);
    setOpen(false);
    setName('');
    setBudget('');
    setGoal('');
  };

  return (
    <>
      <PageHeader
        eyebrow="/portal/brand/campaigns"
        title="Campaigns"
        description="Submit a campaign brief and track it from strategy to live results."
        action={
          <Button onClick={() => setOpen(true)}>
            <Plus /> New campaign
          </Button>
        }
      />

      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="p-4 font-medium">Campaign</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Budget</th>
                <th className="p-4 font-medium">Creators</th>
                <th className="p-4 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-border/60 transition-colors last:border-0 hover:bg-muted/40"
                >
                  <td className="p-4 font-medium">{c.name}</td>
                  <td className="p-4">
                    <StatusBadge status={c.status} />
                  </td>
                  <td className="p-4 text-muted-foreground">{c.budget}</td>
                  <td className="p-4 text-muted-foreground">{c.creators}</td>
                  <td className="p-4 text-muted-foreground">{c.updatedAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Campaign brief modal (the blueprint's "inquiry form") */}
      <Modal open={open} onClose={() => setOpen(false)} title="New campaign brief">
        <form onSubmit={submit} className="space-y-4">
          <Field label="Campaign name" htmlFor="c-name">
            <Input
              id="c-name"
              required
              placeholder="e.g. Holiday Gift Guide Launch"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Field>
          <Field label="Goal" htmlFor="c-goal">
            <Textarea
              id="c-goal"
              required
              minLength={15}
              placeholder="What success looks like — sales, awareness, launch, UGC volume…"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            />
          </Field>

          <div className="space-y-2">
            <span className="text-sm font-medium">Services needed</span>
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={services.has(s)}
                  onClick={() => toggleService(s)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all',
                    services.has(s)
                      ? 'border-brand bg-brand text-brand-foreground shadow-sm'
                      : 'border-border text-muted-foreground hover:border-brand/50 hover:text-foreground',
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Budget range (₱)" htmlFor="c-budget">
              <Input
                id="c-budget"
                inputMode="numeric"
                placeholder="250,000"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
              />
            </Field>
            <Field label="Target launch" htmlFor="c-date">
              <Input id="c-date" type="date" />
            </Field>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={sending || !name.trim() || goal.length < 15}>
              <Rocket /> {sending ? 'Submitting…' : 'Submit brief'}
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
