import { PageHeader, StatCard } from '@/components/portal/widgets';
import { RecordCard } from '@/components/portal/record-card';
import { demoCustomers } from '@/lib/portal';

const customerStats = [
  { label: 'Total customers', value: '6', delta: '3 active' },
  { label: 'Active projects', value: '11', delta: 'Across 3 clients' },
  { label: 'Lifetime value', value: '₱4.42M', delta: 'All-time billed' },
  { label: 'New this quarter', value: '2', delta: 'Harbor · Monarch' },
];

export default function CustomersPage() {
  return (
    <>
      <PageHeader
        title="Customers"
        description="Clients, their projects, and lifetime value."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {customerStats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demoCustomers.map((c) => (
          <RecordCard
            key={c.id}
            title={c.name}
            subtitle={c.contact}
            value={c.lifetime}
            status={c.status}
            meta={[{ label: 'Projects', value: c.projects }]}
          />
        ))}
      </div>
    </>
  );
}
