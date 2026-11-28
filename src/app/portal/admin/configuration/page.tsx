import { Database, Workflow, SlidersHorizontal, Building2 } from 'lucide-react';
import { PageHeader } from '@/components/portal/widgets';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const groups = [
  { icon: Database, title: 'Master Data Set-up', desc: 'Vendors, cost centers, projects, and chart of accounts.' },
  { icon: Workflow, title: 'Process Flows', desc: 'Define approval chains and routing rules per document type.' },
  { icon: SlidersHorizontal, title: 'System Parameters', desc: 'Currencies, fiscal calendar, number ranges, and locales.' },
  { icon: Building2, title: 'Organization Units', desc: 'Company codes, departments, and reporting hierarchy.' },
];

export default function AdminConfigurationPage() {
  return (
    <>
      <PageHeader title="System Configuration" description="Master data and process set-up for the platform." />
      <div className="grid gap-4 sm:grid-cols-2">
        {groups.map((g) => (
          <Card key={g.title} className="flex flex-col">
            <div className="grid size-11 place-items-center rounded-2xl bg-brand-gradient text-white shadow-glow">
              <g.icon className="size-5" />
            </div>
            <h3 className="mt-4 font-semibold">{g.title}</h3>
            <p className="mt-1 flex-1 text-sm text-muted-foreground">{g.desc}</p>
            <div className="mt-4">
              <Button size="sm" variant="outline">Configure</Button>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}
