import { PageHeader } from '@/components/portal/widgets';
import { DeliverableCard } from '@/components/portal/record-card';
import { demoCreatorDeliverables } from '@/lib/portal';

export default function CreatorDeliverablesPage() {
  return (
    <>
      <PageHeader
        eyebrow="/portal/creator/deliverables"
        title="Deliverables"
        description="Upload and track your campaign deliverables."
      />
      <div className="grid gap-4 md:grid-cols-3">
        {demoCreatorDeliverables.map((d) => (
          <DeliverableCard key={d.id} {...d} />
        ))}
      </div>
    </>
  );
}
