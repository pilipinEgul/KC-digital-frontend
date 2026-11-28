import { Star } from 'lucide-react';
import { PageHeader, StatCard } from '@/components/portal/widgets';
import { DeliverableCard } from '@/components/portal/record-card';
import { demoCreatorStats, demoCreatorDeliverables } from '@/lib/portal';

export default function CreatorDashboard() {
  return (
    <>
      <PageHeader
        eyebrow="/portal/creator/dashboard"
        title="Creator Dashboard"
        description="Track applications, deliverables, and how brands are discovering you."
        action={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700">
            <Star className="size-3.5 fill-amber-400 text-amber-400" /> 4.98 Rating • 1.8M Reach
          </span>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {demoCreatorStats.map((s, i) => (
          <StatCard key={s.label} {...s} index={i} />
        ))}
      </div>

      <h2 className="mb-4 mt-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Active Deliverables
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        {demoCreatorDeliverables.map((d) => (
          <DeliverableCard key={d.id} {...d} />
        ))}
      </div>
    </>
  );
}
