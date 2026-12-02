import { Check, Clock, X } from 'lucide-react';
import { PageHeader, StatusBadge } from '@/components/portal/widgets';
import { Card } from '@/components/ui/card';
import { demoCreatorApplications } from '@/lib/portal';
import { cn } from '@/lib/utils';

const STEPS = ['submitted', 'shortlisted', 'accepted'] as const;

/** How far along the pipeline each status is (declined exits after review). */
const progress: Record<string, number> = {
  submitted: 0,
  shortlisted: 1,
  accepted: 2,
  declined: 1,
};

function Stepper({ status }: { status: string }) {
  const reached = progress[status] ?? 0;
  const declined = status === 'declined';
  return (
    <ol className="flex items-center gap-0" aria-label={`Application status: ${status}`}>
      {STEPS.map((step, i) => {
        const done = i < reached || (i === reached && !declined);
        const failedHere = declined && i === 1;
        const upcoming = i > reached;
        return (
          <li key={step} className="flex items-center">
            {i > 0 && (
              <span
                className={cn(
                  'h-px w-8 sm:w-14',
                  i <= reached ? (declined && i > 1 ? 'bg-border' : 'bg-brand/60') : 'bg-border',
                )}
              />
            )}
            <span className="flex flex-col items-center gap-1.5">
              <span
                className={cn(
                  'grid size-7 place-items-center rounded-full border text-[10px] font-bold',
                  failedHere
                    ? 'border-red-500/40 bg-red-500/10 text-red-500'
                    : done
                      ? 'border-brand bg-brand text-brand-foreground'
                      : upcoming
                        ? 'border-border text-muted-foreground'
                        : 'border-brand/50 bg-brand/10 text-brand',
                )}
              >
                {failedHere ? (
                  <X className="size-3.5" />
                ) : done ? (
                  <Check className="size-3.5" />
                ) : (
                  <Clock className="size-3.5" />
                )}
              </span>
              <span
                className={cn(
                  'text-[10px] font-medium capitalize',
                  done ? 'text-foreground' : 'text-muted-foreground',
                )}
              >
                {failedHere ? 'declined' : step}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default function CreatorApplicationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="/portal/creator/applications"
        title="Applications"
        description="Every campaign you've applied to, and where it sits in the review pipeline."
      />

      <div className="space-y-4">
        {demoCreatorApplications.map((a) => (
          <Card
            key={a.id}
            className="flex flex-col gap-5 transition-all duration-300 hover:border-brand/40 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="font-semibold">{a.campaign}</p>
                <StatusBadge status={a.status} />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {a.brand} · applied {a.appliedAt}
              </p>
            </div>
            <Stepper status={a.status} />
          </Card>
        ))}
      </div>
    </>
  );
}
