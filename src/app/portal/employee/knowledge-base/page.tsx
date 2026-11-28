import { Search } from 'lucide-react';
import { PageHeader } from '@/components/portal/widgets';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { demoKnowledgeBase } from '@/lib/portal';

export default function KnowledgeBasePage() {
  return (
    <>
      <PageHeader title="Knowledge Base" description="Search articles, guides, and policies." />

      <div className="relative mb-6 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input placeholder="Search the knowledge base…" className="pl-9" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {demoKnowledgeBase.map((a) => (
          <Card key={a.id} className="transition-colors hover:border-brand/40">
            <div className="flex items-start justify-between gap-3">
              <Badge tone="brand">{a.category}</Badge>
              <span className="text-xs text-muted-foreground">{a.reads} reads</span>
            </div>
            <h3 className="mt-3 font-semibold">{a.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Open the article to view the full guide and related resources.
            </p>
          </Card>
        ))}
      </div>
    </>
  );
}
