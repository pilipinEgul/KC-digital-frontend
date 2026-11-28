import { Card } from '@/components/ui/card';
import { StatusBadge } from '@/components/portal/widgets';
import { cn } from '@/lib/utils';

/**
 * Editorial deliverable card (Creator portal) — a gradient "cover" with a
 * frosted stage pill, title, and mono contract fee. Mirrors the reference
 * CreatorPortalPreview cards.
 */
export function DeliverableCard({
  title,
  stage,
  fee,
  accent,
}: {
  title: string;
  stage: string;
  fee: string;
  accent: string;
}) {
  return (
    <Card className="group flex flex-col justify-between overflow-hidden p-0 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative h-24 overflow-hidden">
        <div
          className={cn(
            'flex size-full items-end bg-gradient-to-br p-4 transition-transform duration-500 group-hover:scale-110',
            accent,
          )}
        >
          <span className="relative z-10 rounded-full bg-black/50 px-2.5 py-0.5 text-[10px] font-medium text-white backdrop-blur-md">
            {stage}
          </span>
        </div>
        {/* diagonal sheen sweep on hover */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      </div>
      <div className="space-y-2 p-4">
        <h3 className="text-xs font-bold leading-snug">{title}</h3>
        <div className="flex items-center justify-between border-t border-border/60 pt-2 text-xs">
          <span className="text-muted-foreground">Contract Fee</span>
          <span className="font-mono font-bold">{fee}</span>
        </div>
      </div>
    </Card>
  );
}

export interface RecordMeta {
  label: string;
  value: string | number;
}

/**
 * A modern, hover-elevated card for a single list record (deal, customer,
 * employee, contract, …). Replaces dense tables across the CEO portal.
 */
export function RecordCard({
  title,
  subtitle,
  value,
  valueTone = 'default',
  status,
  meta,
}: {
  title: string;
  subtitle?: string;
  value?: string;
  valueTone?: 'default' | 'danger';
  status?: string;
  meta?: RecordMeta[];
}) {
  return (
    <Card className="flex flex-col gap-4 p-5 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-medium leading-tight">{title}</p>
          {subtitle && (
            <p className="mt-0.5 truncate text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {status && (
          <div className="shrink-0">
            <StatusBadge status={status} />
          </div>
        )}
      </div>

      {value && (
        <p
          className={cn(
            'font-display text-2xl font-semibold tracking-tightest tabular-nums',
            valueTone === 'danger' && 'text-red-600 dark:text-red-400',
          )}
        >
          {value}
        </p>
      )}

      {meta && meta.length > 0 && (
        <dl className="mt-auto grid grid-cols-2 gap-x-4 gap-y-2 border-t border-border/60 pt-4 text-sm">
          {meta.map((m) => (
            <div key={m.label} className="min-w-0">
              <dt className="text-xs text-muted-foreground">{m.label}</dt>
              <dd className="truncate font-medium tabular-nums">{m.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </Card>
  );
}
