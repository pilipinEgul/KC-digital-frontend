'use client';

import * as React from 'react';
import { FileText, FileSpreadsheet, FileSignature, Download, UploadCloud } from 'lucide-react';
import { PageHeader } from '@/components/portal/widgets';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Modal } from '@/components/ui/modal';
import { UploadSlot } from '@/components/ui/upload';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';

const docs = [
  { id: 'd1', name: 'Master Services Agreement.pdf', kind: 'Contract', size: '248 KB', date: 'Nov 12, 2026', icon: FileSignature, tone: 'bg-amber-500/10 text-amber-600' },
  { id: 'd2', name: 'Summer Launch — Campaign Brief.pdf', kind: 'Brief', size: '1.2 MB', date: 'Nov 20, 2026', icon: FileText, tone: 'bg-blue-500/10 text-blue-600' },
  { id: 'd3', name: 'October Performance Report.xlsx', kind: 'Report', size: '86 KB', date: 'Nov 2, 2026', icon: FileSpreadsheet, tone: 'bg-emerald-500/10 text-emerald-600' },
  { id: 'd4', name: 'Creator Shortlist — Q1.pdf', kind: 'Brief', size: '540 KB', date: 'Oct 28, 2026', icon: FileText, tone: 'bg-blue-500/10 text-blue-600' },
  { id: 'd5', name: 'Retainer Invoice — November.pdf', kind: 'Billing', size: '112 KB', date: 'Nov 1, 2026', icon: FileSignature, tone: 'bg-rose-500/10 text-rose-600' },
];

export default function BrandDocumentsPage() {
  const [uploading, setUploading] = React.useState(false);

  return (
    <>
      <PageHeader
        eyebrow="/portal/brand/documents"
        title="Document Center"
        description="Contracts, briefs, reports, and billing shared between your brand and KC Digital."
        action={
          <Button onClick={() => setUploading(true)}>
            <UploadCloud /> Upload
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {docs.map((d) => {
          const Icon = d.icon;
          return (
            <Card
              key={d.id}
              className="group flex flex-col justify-between gap-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <span className={`grid size-11 shrink-0 place-items-center rounded-xl ${d.tone}`}>
                  <Icon className="size-5" />
                </span>
                <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                  {d.kind}
                </span>
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold" title={d.name}>
                  {d.name}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {d.size} · {d.date}
                </p>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                <Download /> Download
              </Button>
            </Card>
          );
        })}
      </div>

      <Modal open={uploading} onClose={() => setUploading(false)} title="Upload a document">
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            // Phase 2: upload to storage + POST /api/v1/brand/documents
            setUploading(false);
          }}
        >
          <Field label="Document name" htmlFor="doc-name">
            <Input id="doc-name" placeholder="e.g. Signed MSA — countersigned" />
          </Field>
          <UploadSlot label="File" hint="PDF, DOCX, or XLSX · max 25 MB" accept=".pdf,.doc,.docx,.xls,.xlsx" />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setUploading(false)}>
              Cancel
            </Button>
            <Button type="submit">
              <UploadCloud /> Upload
            </Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
