import { Plus } from 'lucide-react';
import { PageHeader, StatusBadge } from '@/components/portal/widgets';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { demoRequisitions } from '@/lib/portal';

export default function RequisitionsPage() {
  return (
    <>
      <div className="mb-8 flex items-end justify-between gap-4">
        <PageHeader
          title="Requisitions"
          description="Add line items, select a vendor, and submit for approval."
        />
        <Button className="mb-1">
          <Plus /> New requisition
        </Button>
      </div>

      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="p-4 font-medium">Item</th>
                <th className="p-4 font-medium">Vendor</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {demoRequisitions.map((r) => (
                <tr key={r.id} className="border-b border-border/60 transition-colors last:border-0 hover:bg-muted/40">
                  <td className="p-4 font-medium">{r.title}</td>
                  <td className="p-4 text-muted-foreground">{r.vendor}</td>
                  <td className="p-4 tabular-nums">{r.amount}</td>
                  <td className="p-4"><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
