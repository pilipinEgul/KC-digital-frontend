import { Rocket } from 'lucide-react';
import { PageHeader } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { demoDeployments } from '@/lib/portal';

const stages = ['configure', 'test', 'deploy', 'review', 'complete'] as const;
const label: Record<(typeof stages)[number], string> = {
  configure: 'Configure',
  test: 'Test & Validate',
  deploy: 'Deploy',
  review: 'Post-Deploy Review',
  complete: 'Complete',
};

export default function DeploymentsPage() {
  return (
    <>
      <div className="mb-8 flex items-end justify-between gap-4">
        <PageHeader
          title="Deployments"
          description="Configure Process → Test & Validate → Deploy → Post-Deployment Review."
        />
        <Button className="mb-1">
          <Rocket /> New deployment
        </Button>
      </div>

      <div className="grid gap-4">
        {demoDeployments.map((d) => {
          const current = stages.indexOf(d.stage);
          return (
            <Card key={d.id}>
              <CardHeader>
                <CardTitle>{d.change}</CardTitle>
                <Badge tone="neutral">{d.env}</Badge>
              </CardHeader>
              <ol className="flex flex-wrap items-center gap-2">
                {stages.map((s, i) => (
                  <li key={s} className="flex items-center gap-2">
                    <span
                      className={cn(
                        'rounded-full border px-3 py-1 text-xs font-medium',
                        i < current && 'border-brand/30 bg-brand/10 text-brand',
                        i === current && 'border-transparent bg-brand-gradient text-white shadow-glow',
                        i > current && 'border-border text-muted-foreground',
                      )}
                    >
                      {label[s]}
                    </span>
                    {i < stages.length - 1 && <span className="text-muted-foreground">›</span>}
                  </li>
                ))}
              </ol>
            </Card>
          );
        })}
      </div>
    </>
  );
}
