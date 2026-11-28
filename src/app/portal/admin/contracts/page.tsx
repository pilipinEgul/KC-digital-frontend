import { PageHeader, StatCard } from '@/components/portal/widgets';
import { RecordCard } from '@/components/portal/record-card';
import { demoContracts } from '@/lib/portal';

const contractStats = [
  { label: 'Total contracts', value: '5', delta: '2 active' },
  { label: 'Active value', value: '₱1.37M', delta: 'Retainers + builds' },
  { label: 'Pending signature', value: '1', delta: 'Monarch Co.' },
  { label: 'Expiring soon', value: '1', delta: 'Review needed' },
];

export default function ContractsPage() {
  return (
    <>
      <PageHeader
        title="Contracts"
        description="Agreements with clients and partners — value, term, and status."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contractStats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demoContracts.map((c) => (
          <RecordCard
            key={c.id}
            title={c.title}
            subtitle={c.party}
            value={c.value}
            status={c.status}
            meta={[
              { label: 'Start', value: c.start },
              { label: 'End', value: c.end },
            ]}
          />
        ))}
      </div>
    </>
  );
}
