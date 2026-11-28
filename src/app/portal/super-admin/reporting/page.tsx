import { PageHeader, StatCard, EmptySection } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';

const stats = [
  { label: 'Platform MRR', value: '₱1.4M', delta: '+6% MoM' },
  { label: 'Active tenants', value: '5', delta: 'KC ecosystem' },
  { label: 'Total users', value: '1,284', delta: 'across all roles' },
  { label: 'API calls (30d)', value: '2.9M', delta: '+12% MoM' },
];

export default function SuperReportingPage() {
  return (
    <>
      <PageHeader title="Reporting &amp; Analytics" description="Platform-wide business intelligence." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Executive dashboard</CardTitle>
        </CardHeader>
        <EmptySection
          title="BI dashboards connect in Phase 2"
          hint="Revenue, usage, and adoption charts across every KC company render here from the analytics pipeline."
        />
      </Card>
    </>
  );
}
