import { PageHeader } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const logs = [
  { id: 'g1', sev: 'info', msg: 'Nightly data extraction completed', src: 'scheduler', when: '06:00' },
  { id: 'g2', sev: 'warning', msg: 'Approval SLA breached on requisition #r3', src: 'workflow', when: '09:14' },
  { id: 'g3', sev: 'critical', msg: 'Failed login threshold reached (IP 203.0.113.9)', src: 'security', when: '09:41' },
  { id: 'g4', sev: 'info', msg: 'User "Jordan Cruz" set to pending', src: 'user-mgmt', when: '10:02' },
] as const;

const sevTone = { info: 'neutral', warning: 'warning', critical: 'danger' } as const;

export default function AdminMonitoringPage() {
  return (
    <>
      <PageHeader title="Monitoring" description="View system logs and manage alerts." />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card><p className="text-sm text-muted-foreground">Uptime (30d)</p><p className="mt-2 font-display text-3xl font-semibold">99.9%</p></Card>
        <Card><p className="text-sm text-muted-foreground">Open alerts</p><p className="mt-2 font-display text-3xl font-semibold">2</p></Card>
        <Card><p className="text-sm text-muted-foreground">Avg. response</p><p className="mt-2 font-display text-3xl font-semibold">142ms</p></Card>
      </div>

      <Card className="mt-6 p-0">
        <CardHeader className="p-5 pb-0">
          <CardTitle>System logs</CardTitle>
          <Button size="sm" variant="outline">Trigger alert rule</Button>
        </CardHeader>
        <div className="overflow-x-auto p-2">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="p-3 font-medium">Severity</th>
                <th className="p-3 font-medium">Message</th>
                <th className="p-3 font-medium">Source</th>
                <th className="p-3 font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((l) => (
                <tr key={l.id} className="border-b border-border/60 last:border-0">
                  <td className="p-3"><Badge tone={sevTone[l.sev]}>{l.sev}</Badge></td>
                  <td className="p-3">{l.msg}</td>
                  <td className="p-3 text-muted-foreground">{l.src}</td>
                  <td className="p-3 font-mono text-xs text-muted-foreground">{l.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
