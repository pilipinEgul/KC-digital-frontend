'use client';

import * as React from 'react';
import { Check, MessageSquare, FileText } from 'lucide-react';
import { PageHeader, StatusBadge } from '@/components/portal/widgets';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Modal } from '@/components/ui/modal';

interface Proposal {
  id: string;
  title: string;
  summary: string;
  amount: string;
  sent: string;
  status: 'pending' | 'approved' | 'in_review';
  scope: string[];
}

const seed: Proposal[] = [
  {
    id: 'pr1',
    title: 'Q1 Creator Push — Summer Launch',
    summary: '12 vetted creators across TikTok & IG Reels, 2 deliverables each, paired with ₱80k Meta amplification.',
    amount: '₱420,000',
    sent: '2d ago',
    status: 'pending',
    scope: ['12 creators', '24 deliverables', 'Meta boost', '6-week flight'],
  },
  {
    id: 'pr2',
    title: 'Always-On Social Retainer',
    summary: 'Monthly content calendar, community management, and 8 produced assets for Facebook, IG, and TikTok.',
    amount: '₱95,000 / mo',
    sent: '1w ago',
    status: 'in_review',
    scope: ['Content calendar', '8 assets / mo', 'Community mgmt', 'Monthly report'],
  },
  {
    id: 'pr3',
    title: 'TikTok Shop Launch Sprint',
    summary: 'Store setup, 3 live-selling sessions with KC hosts, and affiliate creator seeding for launch month.',
    amount: '₱180,000',
    sent: '3w ago',
    status: 'approved',
    scope: ['Shop setup', '3 live sessions', 'Affiliate seeding'],
  },
];

export default function BrandProposalsPage() {
  const [proposals, setProposals] = React.useState<Proposal[]>(seed);
  const [changing, setChanging] = React.useState<Proposal | null>(null);
  const [note, setNote] = React.useState('');

  const approve = (id: string) =>
    // Phase 2: POST /api/v1/brand/proposals/{id}/approve
    setProposals((prev) => prev.map((p) => (p.id === id ? { ...p, status: 'approved' } : p)));

  const requestChanges = (e: React.FormEvent) => {
    e.preventDefault();
    if (!changing) return;
    // Phase 2: POST /api/v1/brand/proposals/{id}/comments
    setProposals((prev) =>
      prev.map((p) => (p.id === changing.id ? { ...p, status: 'in_review' } : p)),
    );
    setChanging(null);
    setNote('');
  };

  return (
    <>
      <PageHeader
        eyebrow="/portal/brand/proposals"
        title="Proposals"
        description="Campaign proposals from the KC strategy team — review, comment, and approve."
      />

      <div className="space-y-4">
        {proposals.map((p) => (
          <Card key={p.id} className="transition-all duration-300 hover:border-brand/40">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <FileText className="size-4 text-brand" />
                  <h3 className="font-semibold">{p.title}</h3>
                  <StatusBadge status={p.status} />
                </div>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{p.summary}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.scope.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="text-right">
                <div className="font-display text-xl font-extrabold tracking-tight">{p.amount}</div>
                <div className="text-xs text-muted-foreground">sent {p.sent}</div>
              </div>
            </div>

            {p.status !== 'approved' && (
              <div className="mt-5 flex flex-wrap justify-end gap-2 border-t border-border/60 pt-4">
                <Button variant="outline" size="sm" onClick={() => setChanging(p)}>
                  <MessageSquare /> Request changes
                </Button>
                <Button size="sm" onClick={() => approve(p.id)}>
                  <Check /> Approve proposal
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>

      <Modal
        open={!!changing}
        onClose={() => setChanging(null)}
        title={changing ? `Request changes — ${changing.title}` : ''}
      >
        <form onSubmit={requestChanges} className="space-y-4">
          <Textarea
            required
            minLength={10}
            placeholder="What should the KC team adjust? Budget, creator mix, timeline…"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <div className="flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setChanging(null)}>
              Cancel
            </Button>
            <Button type="submit" disabled={note.length < 10}>
              <MessageSquare /> Send to KC team
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
