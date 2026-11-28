import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader, StatCard, StatusBadge } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  demoCeoStats,
  demoCashflow,
  demoSales,
  demoPayrollRuns,
} from '@/lib/portal';

const activity = [
  { id: 'l1', who: 'Angela Caido', what: 'closed deal — Harbor Cafe (₱95,000)', when: '2h ago' },
  { id: 'l2', who: 'Finance', what: 'payroll run Oct 1–15 submitted for approval', when: '5h ago' },
  { id: 'l3', who: 'Maria Santos', what: 'renewed retainer — Cleah Shop', when: '1d ago' },
  { id: 'l4', who: 'System', what: 'invoice #INV-2041 marked paid (₱340,000)', when: '1d ago' },
];

export default function CeoOverview() {
  const recentDeals = demoSales.slice(0, 5);
  const latestPayroll = demoPayrollRuns[0];

  return (
    <>
      <PageHeader
        eyebrow="/portal/admin"
        title="KC Executive Overview"
        description="Company health at a glance — sales, losses, cash flow, and payroll."
        action={
          <Link
            href="/portal/admin/journal"
            className="inline-flex items-center rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Inspect General Journal
          </Link>
        }
      />

      {/* Top-line KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {demoCeoStats.map((s, i) => (
          <StatCard key={s.label} {...s} index={i} />
        ))}
      </div>

      {/* Cash in / out */}
      <h2 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Cash flow — this month
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {demoCashflow.map((s, i) => (
          <StatCard key={s.label} {...s} index={i} />
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Recent deals */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent deals</CardTitle>
            <Link href="/portal/admin/sales">
              <Button variant="ghost" size="sm">
                Sales &amp; loss <ArrowRight />
              </Button>
            </Link>
          </CardHeader>
          <ul className="divide-y divide-border/60 text-sm">
            {recentDeals.map((d) => (
              <li key={d.id} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="font-medium">{d.client}</p>
                  <p className="truncate text-xs text-muted-foreground">{d.service}</p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="font-medium tabular-nums">{d.amount}</span>
                  <StatusBadge status={d.status} />
                </div>
              </li>
            ))}
          </ul>
        </Card>

        {/* Payroll snapshot + activity */}
        <div className="space-y-6">
          {latestPayroll && (
            <Card>
              <CardHeader>
                <CardTitle>Latest payroll</CardTitle>
                <Link href="/portal/admin/payroll">
                  <Button variant="ghost" size="sm">
                    Open <ArrowRight />
                  </Button>
                </Link>
              </CardHeader>
              <p className="text-sm text-muted-foreground">{latestPayroll.period}</p>
              <p className="mt-2 font-display text-2xl font-semibold tracking-tightest">
                {latestPayroll.net}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Net for {latestPayroll.employees} employees · gross {latestPayroll.gross}
              </p>
              <div className="mt-3">
                <StatusBadge status={latestPayroll.status} />
              </div>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Recent activity</CardTitle>
            </CardHeader>
            <ul className="space-y-3 text-sm">
              {activity.map((a) => (
                <li key={a.id}>
                  <span className="font-medium">{a.who}</span>{' '}
                  <span className="text-muted-foreground">{a.what}</span>
                  <div className="text-xs text-muted-foreground">{a.when}</div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </>
  );
}
