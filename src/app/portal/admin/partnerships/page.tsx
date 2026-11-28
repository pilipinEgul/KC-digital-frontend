import { PageHeader, StatCard } from '@/components/portal/widgets';
import { RecordCard } from '@/components/portal/record-card';
import { demoPartnerships } from '@/lib/portal';

const partnershipStats = [
  { label: 'Total partners', value: '5', delta: '3 active' },
  { label: 'Active agreements', value: '3', delta: 'Vendor · media · payments' },
  { label: 'Pending', value: '1', delta: 'Northwind Hosting' },
  { label: 'Annual value', value: '₱960,000', delta: 'Committed spend' },
];

export default function PartnershipsPage() {
  return (
    <>
      <PageHeader
        title="Partnerships"
        description="Vendors, agencies, and platform partners."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {partnershipStats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demoPartnerships.map((p) => (
          <RecordCard
            key={p.id}
            title={p.partner}
            subtitle={p.type}
            value={p.value}
            status={p.status}
            meta={[{ label: 'Partner since', value: p.since }]}
          />
        ))}
      </div>
    </>
  );
}
