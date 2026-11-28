import { Plus } from 'lucide-react';
import { PageHeader } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { demoWorkflows } from '@/lib/portal';

const stages = ['configure', 'test', 'deploy', 'review', 'live'] as const;
const stageLabel: Record<(typeof stages)[number], string> = {
  configure: 'Configure',
  test: 'Test & Validate',
  deploy: 'Deploy',
  review: 'Review',
  live: 'Live',
};

export default function AdminWorkflowsPage() {
  return (
    <>
      <div className="mb-8 flex items-end justify-between gap-4">
        <PageHeader
          title="Workflows"
          description="Design a process, then move it through Configure → Test → Deploy → Review."
        />
        <Button className="mb-1">
          <Plus /> New workflow
        </Button>
      </div>

      <div className="grid gap-4">
        {demoWorkflows.map((w) => {
          const current = stages.indexOf(w.stage);
          return (
            <Card key={w.id}>
              <CardHeader>
                <CardTitle>{w.name}</CardTitle>
                <span className="text-xs font-medium text-brand">{stageLabel[w.stage]}</span>
              </CardHeader>
              <ol className="flex flex-wrap items-center gap-2">
                {stages.map((s, i) => (
                  <li key={s} className="flex items-center gap-2">
                    <span
                      className={cn(
                        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium',
                        i < current && 'border-brand/30 bg-brand/10 text-brand',
                        i === current && 'border-transparent bg-brand-gradient text-white shadow-glow',
                        i > current && 'border-border text-muted-foreground',
                      )}
                    >
                      {stageLabel[s]}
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
