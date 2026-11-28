import { PageHeader, StatCard } from '@/components/portal/widgets';
import { RecordCard } from '@/components/portal/record-card';
import { demoSales, demoLosses } from '@/lib/portal';

const salesStats = [
  { label: 'Pipeline value', value: '₱2.99M', delta: '6 open + won deals' },
  { label: 'Won (YTD)', value: '₱8.74M', delta: '+12.4% vs last year' },
  { label: 'Lost / written off', value: '₱1.62M', delta: 'This year' },
  { label: 'Win rate', value: '62%', delta: 'Last 12 months' },
];

export default function SalesPage() {
  return (
    <>
      <PageHeader
        title="Sales & loss"
        description="Deals won and lost across branding and website projects."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {salesStats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <h2 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Deals
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demoSales.map((d) => (
          <RecordCard
            key={d.id}
            title={d.client}
            subtitle={d.service}
            value={d.amount}
            status={d.status}
            meta={[{ label: 'Closed', value: d.closedAt }]}
          />
        ))}
      </div>

      <h2 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Losses &amp; write-offs
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demoLosses.map((l) => (
          <RecordCard
            key={l.id}
            title={l.source}
            subtitle={l.reason}
            value={`-${l.amount}`}
            valueTone="danger"
            meta={[{ label: 'Date', value: l.date }]}
          />
        ))}
      </div>
    </>
  );
}
