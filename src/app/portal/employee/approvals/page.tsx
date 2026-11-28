import { PageHeader, StatusBadge } from '@/components/portal/widgets';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { demoEmployeeApprovals } from '@/lib/portal';

export default function ApprovalsPage() {
  return (
    <>
      <PageHeader
        title="Approvals"
        description="Items routed to you — Step 1 (Manager) then Step 2 (Finance)."
      />

      <Card className="p-0">
        <ul>
          {demoEmployeeApprovals.map((a) => (
            <li
              key={a.id}
              className="flex flex-col gap-3 border-b border-border/60 p-5 last:border-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium">{a.item}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <StatusBadge status={a.status} />
                  <span>· {a.type}</span>
                  <span>· {a.step}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">Reject</Button>
                <Button size="sm">Approve</Button>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
