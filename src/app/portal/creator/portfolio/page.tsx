'use client';

import * as React from 'react';
import { Plus, Film, ImageIcon } from 'lucide-react';
import { PageHeader } from '@/components/portal/widgets';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';
import { Modal } from '@/components/ui/modal';
import { UploadSlot } from '@/components/ui/upload';

interface Work {
  id: string;
  title: string;
  meta: string;
  kind: 'video' | 'photo';
  accent: string;
}

const seed: Work[] = [
  { id: 'p1', title: 'Brand campaign — reel', meta: '1.2M views', kind: 'video', accent: 'from-rose-500/30 to-orange-400/30' },
  { id: 'p2', title: 'Product review', meta: '480K views', kind: 'video', accent: 'from-amber-500/30 to-rose-500/30' },
  { id: 'p3', title: 'Travel vlog', meta: '2.4M views', kind: 'video', accent: 'from-sky-500/30 to-indigo-500/30' },
  { id: 'p4', title: 'Lifestyle photo set', meta: '96K likes', kind: 'photo', accent: 'from-fuchsia-500/30 to-indigo-500/30' },
];

export default function CreatorPortfolioPage() {
  const [items, setItems] = React.useState<Work[]>(seed);
  const [adding, setAdding] = React.useState(false);
  const [title, setTitle] = React.useState('');
  const [meta, setMeta] = React.useState('');

  const add = (e: React.FormEvent) => {
    e.preventDefault();
    // Phase 2: upload media + POST /api/v1/creator/portfolio
    setItems((prev) => [
      {
        id: `p${Date.now()}`,
        title: title.trim(),
        meta: meta.trim() || 'Just added',
        kind: 'photo',
        accent: 'from-emerald-500/30 to-sky-500/30',
      },
      ...prev,
    ]);
    setAdding(false);
    setTitle('');
    setMeta('');
  };

  return (
    <>
      <PageHeader
        eyebrow="/portal/creator/portfolio"
        title="Portfolio"
        description="Showcase your best work to brands — this is your storefront."
        action={
          <Button onClick={() => setAdding(true)}>
            <Plus /> Add work
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Add tile */}
        <button
          type="button"
          onClick={() => setAdding(true)}
          className="grid min-h-48 place-items-center rounded-3xl border-2 border-dashed border-border text-muted-foreground transition-colors hover:border-brand hover:bg-brand/5 hover:text-brand"
        >
          <span className="flex flex-col items-center gap-2 text-sm font-medium">
            <Plus className="size-6" /> Add new work
          </span>
        </button>

        {items.map((item) => (
          <Card
            key={item.id}
            className="group overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div
              className={`relative aspect-video bg-gradient-to-br ${item.accent} transition-transform duration-500 group-hover:scale-[1.03]`}
              aria-hidden
            >
              <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/45 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur">
                {item.kind === 'video' ? <Film className="size-3" /> : <ImageIcon className="size-3" />}
                {item.kind}
              </span>
            </div>
            <div className="p-5">
              <p className="font-semibold">{item.title}</p>
              <p className="text-sm text-muted-foreground">{item.meta}</p>
            </div>
          </Card>
        ))}
      </div>

      <Modal open={adding} onClose={() => setAdding(false)} title="Add work to your portfolio">
        <form onSubmit={add} className="space-y-4">
          <Field label="Title" htmlFor="w-title">
            <Input
              id="w-title"
              required
              placeholder="e.g. Holiday campaign reel"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </Field>
          <Field label="Result / metric" htmlFor="w-meta">
            <Input
              id="w-meta"
              placeholder="e.g. 1.2M views · 4.8% CTR"
              value={meta}
              onChange={(e) => setMeta(e.target.value)}
            />
          </Field>
          <UploadSlot
            label="Media"
            hint="Video or image, up to 100 MB"
            accept="image/*,video/*"
            preview
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setAdding(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={!title.trim()}>
              <Plus /> Add to portfolio
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
