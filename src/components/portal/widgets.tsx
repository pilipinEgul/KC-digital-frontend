'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { CountUp } from '@/components/portal/count-up';
import type { ReactNode } from 'react';

export function PageHeader({
  title,
  description,
  eyebrow,
  action,
}: {
  title: string;
  description?: string;
  /** Mono route-path / section label shown above the title (reference style). */
  eyebrow?: string;
  /** Right-aligned control (e.g. a primary CTA button). */
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <span className="font-mono text-[11px] font-semibold text-brand">{eyebrow}</span>
        )}
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        {description && <p className="mt-2 text-muted-foreground">{description}</p>}
      </div>
      {action}
    </div>
  );
}

/** Named value accents matching the reference KPI color-coding per layer. */
const accentClass = {
  indigo: 'text-indigo-600 dark:text-indigo-400',
  amber: 'text-amber-600 dark:text-amber-400',
  emerald: 'text-emerald-600 dark:text-emerald-400',
  rose: 'text-rose-600 dark:text-rose-400',
  violet: 'text-violet-600 dark:text-violet-400',
  sky: 'text-sky-600 dark:text-sky-400',
  cyan: 'text-cyan-500',
} as const;

export type StatAccent = keyof typeof accentClass;

export function StatCard({
  label,
  value,
  delta,
  accent,
  index = 0,
}: {
  label: string;
  value: string;
  delta?: string;
  accent?: StatAccent;
  /** Position in a KPI row — drives the staggered entrance. */
  index?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 20 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reduce ? undefined : { y: -4 }}
      className="group rounded-3xl border border-border bg-card p-5 shadow-sm transition-colors hover:border-brand/40 hover:shadow-md"
    >
      <p className="text-sm text-muted-foreground">{label}</p>
      <p
        className={cn(
          'mt-2 font-display text-3xl font-semibold tracking-tightest',
          accent && accentClass[accent],
        )}
      >
        <CountUp value={value} />
      </p>
      {delta && <p className="mt-1 text-xs text-muted-foreground">{delta}</p>}
    </motion.div>
  );
}

const statusTone: Record<string, 'neutral' | 'brand' | 'success' | 'warning' | 'danger'> = {
  draft: 'neutral',
  in_review: 'warning',
  active: 'success',
  completed: 'brand',
  submitted: 'neutral',
  shortlisted: 'warning',
  accepted: 'success',
  declined: 'danger',
  // SAP role-flow statuses + workflow/deployment stages
  approved: 'success',
  rejected: 'danger',
  pending: 'warning',
  suspended: 'danger',
  configure: 'neutral',
  test: 'warning',
  deploy: 'brand',
  review: 'warning',
  live: 'success',
  complete: 'brand',
  // CEO cockpit statuses (sales / contracts / payroll)
  won: 'success',
  lost: 'danger',
  negotiation: 'brand',
  expired: 'danger',
  paid: 'success',
  overdue: 'danger',
  scheduled: 'warning',
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <Badge tone={statusTone[status] ?? 'neutral'}>{status.replace('_', ' ')}</Badge>
  );
}

/** Consistent placeholder for portal sections not yet backed by the API. */
export function EmptySection({ title, hint }: { title: string; hint: string }) {
  return (
    <Card className="flex min-h-[240px] flex-col items-center justify-center text-center">
      <p className="font-medium">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-muted-foreground">{hint}</p>
    </Card>
  );
}
