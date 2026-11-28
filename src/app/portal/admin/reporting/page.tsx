import { Download } from 'lucide-react';
import { PageHeader, StatCard, EmptySection } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const reportStats = [
  { label: 'Reports run (30d)', value: '412', delta: '+18% vs last month' },
  { label: 'Scheduled extracts', value: '9', delta: '3 daily · 6 weekly' },
  { label: 'Avg. query time', value: '1.2s', delta: 'Within SLA' },
];

export default function AdminReportingPage() {
  return (
    <>
      <div className="mb-8 flex items-end justify-between gap-4">
        <PageHeader title="Reporting &amp; Analytics" description="Extract data and view operational dashboards." />
        <Button className="mb-1">
          <Download /> Export data
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {reportStats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Operational dashboard</CardTitle>
        </CardHeader>
        <EmptySection
          title="Charts connect in Phase 2"
          hint="Live KPIs (utilization, spend, cycle time) render here from the reporting API / data extraction jobs."
        />
      </Card>
    </>
  );
}
