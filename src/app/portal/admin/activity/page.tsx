import { PageHeader, StatCard, type StatAccent } from '@/components/portal/widgets';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const telemetry: { label: string; value: string; delta: string; accent: StatAccent }[] = [
  { label: 'Total users', value: '184,920', delta: '+412 / 24h', accent: 'sky' },
  { label: 'Verified brands', value: '2,840', delta: '14 pending KYB', accent: 'violet' },
  { label: 'Active creators', value: '64,110', delta: '99.1% compliant', accent: 'emerald' },
  { label: 'Flagged campaigns', value: '3', delta: 'Queue SLA: 4m', accent: 'amber' },
];

const logs = [
  { id: 'g1', actor: 'admin@kc', event: 'user.role.updated', target: 'jordan@creator', tone: 'brand', when: '2026-08-06 09:12' },
  { id: 'g2', actor: 'system', event: 'signature.rejected', target: 'nonce replay (kc_web)', tone: 'danger', when: '2026-08-06 08:40' },
  { id: 'g3', actor: 'brand:Cleah', event: 'campaign.created', target: 'Summer Launch', tone: 'success', when: '2026-08-06 08:05' },
  { id: 'g4', actor: 'admin@kc', event: 'login.success', target: '203.0.113.24', tone: 'neutral', when: '2026-08-06 07:58' },
  { id: 'g5', actor: 'trust-bot', event: 'deliverable.flagged', target: 'deliv_4402 (audio check)', tone: 'warning', when: '2026-08-06 07:31' },
] as const;

export default function AdminActivityPage() {
  return (
    <>
      <PageHeader
        eyebrow="/portal/admin/activity"
        title="Platform Activity"
        description="Real-time platform telemetry and the security & audit trail."
      />

      {/* Telemetry strip */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {telemetry.map((m, i) => (
          <StatCard key={m.label} label={m.label} value={m.value} delta={m.delta} accent={m.accent} index={i} />
        ))}
      </div>

      {/* Audit trail */}
      <Card className="mt-6 p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="p-4 font-medium">Actor</th>
                <th className="p-4 font-medium">Event</th>
                <th className="p-4 font-medium">Target</th>
                <th className="p-4 font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((l) => (
                <tr key={l.id} className="border-b border-border/60 last:border-0 hover:bg-muted/40">
                  <td className="p-4 font-medium">{l.actor}</td>
                  <td className="p-4">
                    <Badge tone={l.tone}>{l.event}</Badge>
                  </td>
                  <td className="p-4 text-muted-foreground">{l.target}</td>
                  <td className="p-4 font-mono text-xs text-muted-foreground">{l.when}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
