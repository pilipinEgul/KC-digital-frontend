import { PageHeader } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const controls = [
  { title: 'Multi-factor authentication', state: 'Enforced', tone: 'success' as const },
  { title: 'Password policy (Argon2id)', state: 'Strong', tone: 'success' as const },
  { title: 'Signed API requests (HMAC)', state: 'Active', tone: 'success' as const },
  { title: 'Session timeout', state: '120 min', tone: 'neutral' as const },
];

const events = [
  { id: 's1', msg: 'Rejected signed request — nonce replay (client kc_web)', when: '08:40', tone: 'danger' as const },
  { id: 's2', msg: 'New device session — maria@kc (Manila)', when: '07:58', tone: 'neutral' as const },
  { id: 's3', msg: 'MFA enrolled — rey@kc', when: 'Yesterday', tone: 'success' as const },
];

export default function SecurityPage() {
  return (
    <>
      <PageHeader title="Security" description="Policies, sessions, and the audit trail." />

      <div className="grid gap-4 sm:grid-cols-2">
        {controls.map((c) => (
          <Card key={c.title} className="flex items-center justify-between">
            <span className="font-medium">{c.title}</span>
            <Badge tone={c.tone}>{c.state}</Badge>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent security events</CardTitle>
          <Button size="sm" variant="outline">Export audit log</Button>
        </CardHeader>
        <ul className="divide-y divide-border/60 text-sm">
          {events.map((e) => (
            <li key={e.id} className="flex items-center justify-between gap-4 py-3">
              <span className="flex items-center gap-2">
                <span className={`size-2 rounded-full ${e.tone === 'danger' ? 'bg-red-500' : e.tone === 'success' ? 'bg-emerald-500' : 'bg-border'}`} />
                {e.msg}
              </span>
              <span className="shrink-0 text-xs text-muted-foreground">{e.when}</span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
