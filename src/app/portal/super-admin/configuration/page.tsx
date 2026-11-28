import { Server, ToggleRight, Plug, GitBranch } from 'lucide-react';
import { PageHeader } from '@/components/portal/widgets';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const groups = [
  { icon: Server, title: 'Environments', desc: 'Dev, Staging, and Production — connection strings and scaling.' },
  { icon: ToggleRight, title: 'Feature Flags', desc: 'Roll features out gradually across tenants and roles.' },
  { icon: Plug, title: 'Integrations', desc: 'Payment, storage (R2), email, and third-party APIs.' },
  { icon: GitBranch, title: 'Multi-company / Tenancy', desc: 'Company codes and tenant isolation for the KC ecosystem.' },
];

export default function SuperConfigurationPage() {
  return (
    <>
      <PageHeader title="System Configuration" description="Global, platform-wide settings." />
      <div className="grid gap-4 sm:grid-cols-2">
        {groups.map((g) => (
          <Card key={g.title} className="flex flex-col">
            <div className="grid size-11 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow">
              <g.icon className="size-5" />
            </div>
            <h3 className="mt-4 font-semibold">{g.title}</h3>
            <p className="mt-1 flex-1 text-sm text-muted-foreground">{g.desc}</p>
            <div className="mt-4"><Button size="sm" variant="outline">Manage</Button></div>
          </Card>
        ))}
      </div>
    </>
  );
}
