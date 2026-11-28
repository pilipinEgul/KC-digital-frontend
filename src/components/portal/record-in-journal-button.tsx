'use client';

import * as React from 'react';
import Link from 'next/link';
import { BookOpen, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createJournalEntryAction } from '@/lib/actions/journal';

/**
 * One-click: turn a payroll run into a balanced journal entry.
 *   Dr Salaries & Wages Expense          (gross)
 *     Cr Cash in Bank                     (net)
 *     Cr Taxes & Contributions Payable    (gross − net)
 */
export function RecordInJournalButton({
  period,
  date,
  gross,
  net,
}: {
  period: string;
  date: string; // ISO yyyy-mm-dd
  gross: number;
  net: number;
}) {
  const [state, setState] = React.useState<'idle' | 'posting' | 'done' | 'error'>('idle');
  const [error, setError] = React.useState<string | null>(null);

  const record = () => {
    setState('posting');
    setError(null);
    const deductions = gross - net;
    createJournalEntryAction({
      date,
      memo: `To record payroll for ${period}.`,
      category: 'Payroll',
      lines: [
        { account: 'Salaries & Wages Expense', debit: gross, credit: null },
        { account: 'Cash in Bank', debit: null, credit: net },
        { account: 'Taxes & Contributions Payable', debit: null, credit: deductions },
      ],
    })
      .then((res) => {
        if (res.ok) {
          setState('done');
        } else {
          setState('error');
          setError(res.error ?? 'Could not record the entry.');
        }
      })
      .catch(() => {
        setState('error');
        setError('Could not record the entry.');
      });
  };

  if (state === 'done') {
    return (
      <div className="flex items-center gap-3 text-sm">
        <span className="flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
          <Check className="size-4" /> Recorded in journal
        </span>
        <Link href="/portal/admin/journal" className="text-brand hover:underline">
          View entry
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm" onClick={record} disabled={state === 'posting'}>
        <BookOpen /> {state === 'posting' ? 'Recording…' : 'Record latest payroll in journal'}
      </Button>
      {error && <span className="text-sm text-red-600 dark:text-red-400">{error}</span>}
    </div>
  );
}
