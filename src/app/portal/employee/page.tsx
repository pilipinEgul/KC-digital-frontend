import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PageHeader, StatCard, StatusBadge } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { demoEmployeeStats, demoTimesheet, demoEmployeeApprovals } from '@/lib/portal';

export default function EmployeeDashboard() {
  return (
    <>
      <PageHeader
        title="Welcome back 👋"
        description="Your onboarding is complete. Here's your workday at a glance."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {demoEmployeeStats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent timesheet entries</CardTitle>
            <Link href="/portal/employee/timesheet">
              <Button variant="ghost" size="sm">
                Open timesheet <ArrowRight />
              </Button>
            </Link>
          </CardHeader>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-muted-foreground">
                  <th className="pb-3 font-medium">Date</th>
                  <th className="pb-3 font-medium">Project</th>
                  <th className="pb-3 font-medium">Hours</th>
                  <th className="pb-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {demoTimesheet.map((t) => (
                  <tr key={t.id} className="border-b border-border/60 last:border-0">
                    <td className="py-3 pr-4 font-medium">{t.date}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{t.project}</td>
                    <td className="py-3 pr-4 tabular-nums">{t.hours}</td>
                    <td className="py-3">
                      <StatusBadge status={t.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pending approvals</CardTitle>
          </CardHeader>
          <ul className="space-y-4">
            {demoEmployeeApprovals.map((a) => (
              <li key={a.id} className="border-b border-border/60 pb-4 last:border-0 last:pb-0">
                <p className="text-sm font-medium">{a.item}</p>
                <div className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
                  <StatusBadge status={a.status} />
                  <span>· {a.step}</span>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
