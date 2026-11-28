'use client';

import * as React from 'react';
import { Plus, Trash2, Check, X, Calculator } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { createJournalEntryAction } from '@/lib/actions/journal';
import {
  peso,
  type JournalEntry,
  type JournalCategory,
  type JournalLine,
} from '@/lib/portal';

const CATEGORIES: JournalCategory[] = ['Payroll', 'Revenue', 'Expense', 'Loss', 'Other'];

const fieldClass =
  'h-9 w-full rounded-lg border border-input bg-background px-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-ring';

/**
 * Unified executive ledger — every line of every entry in one double-entry
 * table with an obsidian header, gold account codes, and color-coded
 * debit/credit columns (reference CeoAdminPortalPreview).
 */
function LedgerTable({ entries }: { entries: JournalEntry[] }) {
  const rows = entries.flatMap((e) =>
    e.lines.map((l) => ({ entry: e, line: l })),
  );
  const totalDebit = rows.reduce((s, r) => s + (r.line.debit ?? 0), 0);
  const totalCredit = rows.reduce((s, r) => s + (r.line.credit ?? 0), 0);

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
      {/* Obsidian header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-4 py-3 text-white">
        <div className="flex items-center gap-2">
          <Calculator className="size-4 text-amber-400" />
          <span className="text-xs font-bold">
            KC Ecosystem General Journal — Double-Entry Bookkeeping
          </span>
        </div>
        <div className="flex items-center gap-4 font-mono text-xs">
          <span className="text-sky-300">Total Debits: {peso(totalDebit)}</span>
          <span className="text-emerald-300">Total Credits: {peso(totalCredit)}</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border bg-muted/60 font-mono text-[11px] text-muted-foreground">
            <tr>
              <th className="px-3 py-2.5 font-medium">Journal ID</th>
              <th className="px-3 py-2.5 font-medium">Date</th>
              <th className="px-3 py-2.5 font-medium">Acct</th>
              <th className="px-3 py-2.5 font-medium">Account Title &amp; Memo</th>
              <th className="px-3 py-2.5 text-right font-medium text-sky-700 dark:text-sky-400">
                Debit (DR)
              </th>
              <th className="px-3 py-2.5 text-right font-medium text-emerald-700 dark:text-emerald-400">
                Credit (CR)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {rows.map(({ entry, line }, i) => {
              const isCredit = (line.credit ?? 0) > 0;
              return (
                <tr key={`${entry.id}-${i}`} className={cn(isCredit && 'bg-muted/40')}>
                  <td className="px-3 py-2.5 font-mono font-semibold text-foreground/80">
                    {entry.ref}
                  </td>
                  <td className="px-3 py-2.5 font-mono text-muted-foreground">{entry.date}</td>
                  <td className="px-3 py-2.5 font-mono font-semibold text-amber-700 dark:text-amber-500">
                    {line.code ?? '—'}
                  </td>
                  <td className={cn('px-3 py-2.5', isCredit && 'pl-8')}>
                    <div className="font-semibold">{line.account}</div>
                    <div className="text-[11px] text-muted-foreground">{entry.memo}</div>
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono font-semibold text-sky-700 dark:text-sky-400">
                    {line.debit ? peso(line.debit) : '—'}
                  </td>
                  <td className="px-3 py-2.5 text-right font-mono font-semibold text-emerald-700 dark:text-emerald-400">
                    {line.credit ? peso(line.credit) : '—'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

interface DraftLine {
  account: string;
  debit: string;
  credit: string;
}

const blankLine = (): DraftLine => ({ account: '', debit: '', credit: '' });

export function GeneralJournal({
  initialEntries,
  live = false,
}: {
  initialEntries: JournalEntry[];
  live?: boolean;
}) {
  const [entries, setEntries] = React.useState<JournalEntry[]>(initialEntries);
  const [open, setOpen] = React.useState(false);
  const [nextNum, setNextNum] = React.useState(15);
  const [postError, setPostError] = React.useState<string | null>(null);
  const [pending, startTransition] = React.useTransition();

  const [date, setDate] = React.useState('');
  const [memo, setMemo] = React.useState('');
  const [category, setCategory] = React.useState<JournalCategory>('Payroll');
  const [lines, setLines] = React.useState<DraftLine[]>([blankLine(), blankLine()]);

  const totalDebit = lines.reduce((s, l) => s + (parseFloat(l.debit) || 0), 0);
  const totalCredit = lines.reduce((s, l) => s + (parseFloat(l.credit) || 0), 0);
  const balanced = totalDebit === totalCredit && totalDebit > 0;
  const linesValid = lines.every(
    (l) => l.account.trim() !== '' && ((parseFloat(l.debit) || 0) > 0 || (parseFloat(l.credit) || 0) > 0),
  );
  const canSave = balanced && linesValid && memo.trim() !== '' && date.trim() !== '';

  const updateLine = (i: number, key: keyof DraftLine, value: string) => {
    setLines((prev) => prev.map((l, idx) => (idx === i ? { ...l, [key]: value } : l)));
  };
  const addLine = () => setLines((prev) => [...prev, blankLine()]);
  const removeLine = (i: number) =>
    setLines((prev) => (prev.length > 2 ? prev.filter((_, idx) => idx !== i) : prev));

  const resetForm = () => {
    setDate('');
    setMemo('');
    setCategory('Payroll');
    setLines([blankLine(), blankLine()]);
  };

  const save = () => {
    if (!canSave) return;
    setPostError(null);

    const entryLines: JournalLine[] = lines.map((l) => {
      const d = parseFloat(l.debit) || 0;
      const c = parseFloat(l.credit) || 0;
      return c > 0 ? { account: l.account.trim(), credit: c } : { account: l.account.trim(), debit: d };
    });
    const ref = `JE-2025-${String(nextNum).padStart(3, '0')}`;
    const optimistic: JournalEntry = {
      id: ref,
      date: date.trim(),
      ref,
      memo: memo.trim(),
      category,
      lines: entryLines,
    };

    // Optimistically show the entry immediately.
    setEntries((prev) => [optimistic, ...prev]);
    setNextNum((n) => n + 1);
    resetForm();
    setOpen(false);

    // Persist to the API. If it fails, roll the optimistic entry back.
    if (live) {
      startTransition(async () => {
        const res = await createJournalEntryAction({
          date: optimistic.date,
          memo: optimistic.memo,
          category: optimistic.category,
          lines: entryLines.map((l) => ({
            account: l.account,
            debit: l.debit ?? null,
            credit: l.credit ?? null,
          })),
        });
        if (!res.ok) {
          setEntries((prev) => prev.filter((e) => e !== optimistic));
          setPostError(res.error ?? 'Could not post the entry.');
        }
      });
    }
  };

  return (
    <>
      {!live && (
        <div className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/5 px-4 py-3 text-sm text-amber-700 dark:text-amber-400">
          Showing sample data — the accounting API is offline. Posting an entry works in this
          session only (it won&apos;t be saved).
        </div>
      )}
      {postError && (
        <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/5 px-4 py-3 text-sm text-red-600 dark:text-red-400">
          {postError}
        </div>
      )}

      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
          {entries.length} entries
        </h2>
        <Button onClick={() => setOpen((v) => !v)} size="sm">
          {open ? (
            <>
              <X /> Cancel
            </>
          ) : (
            <>
              <Plus /> New entry
            </>
          )}
        </Button>
      </div>

      {open && (
        <Card className="mb-8 border-brand/30">
          <CardHeader>
            <CardTitle>New journal entry</CardTitle>
          </CardHeader>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs text-muted-foreground">Date</label>
              <input
                className={fieldClass}
                placeholder="Oct 16, 2025"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs text-muted-foreground">Memo / description</label>
              <input
                className={fieldClass}
                placeholder="To record…"
                value={memo}
                onChange={(e) => setMemo(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-muted-foreground">Category</label>
              <select
                className={cn(fieldClass, 'capitalize')}
                value={category}
                onChange={(e) => setCategory(e.target.value as JournalCategory)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Debit / credit lines */}
          <div className="mt-5 space-y-2">
            <div className="grid grid-cols-[1fr_7rem_7rem_2rem] gap-2 px-1 text-xs uppercase tracking-wider text-muted-foreground">
              <span>Account</span>
              <span className="text-right">Debit</span>
              <span className="text-right">Credit</span>
              <span />
            </div>
            {lines.map((l, i) => (
              <div key={i} className="grid grid-cols-[1fr_7rem_7rem_2rem] items-center gap-2">
                <input
                  className={fieldClass}
                  placeholder="e.g. Salaries & Wages Expense"
                  value={l.account}
                  onChange={(e) => updateLine(i, 'account', e.target.value)}
                />
                <input
                  className={cn(fieldClass, 'text-right')}
                  inputMode="numeric"
                  placeholder="0"
                  value={l.debit}
                  onChange={(e) => updateLine(i, 'debit', e.target.value)}
                />
                <input
                  className={cn(fieldClass, 'text-right')}
                  inputMode="numeric"
                  placeholder="0"
                  value={l.credit}
                  onChange={(e) => updateLine(i, 'credit', e.target.value)}
                />
                <button
                  type="button"
                  aria-label="Remove line"
                  onClick={() => removeLine(i)}
                  className="grid size-8 place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-red-600 disabled:opacity-30"
                  disabled={lines.length <= 2}
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))}
            <Button variant="ghost" size="sm" onClick={addLine}>
              <Plus /> Add line
            </Button>
          </div>

          {/* Live balance check */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4 text-sm">
            <div className="flex gap-6 tabular-nums">
              <span>
                Debits <span className="font-semibold">{peso(totalDebit)}</span>
              </span>
              <span>
                Credits <span className="font-semibold">{peso(totalCredit)}</span>
              </span>
            </div>
            {balanced ? (
              <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                <Check className="size-3.5" /> Balanced
              </span>
            ) : (
              <span className="text-xs font-medium text-red-600 dark:text-red-400">
                Debits must equal credits
              </span>
            )}
          </div>

          <div className="mt-4 flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button size="sm" onClick={save} disabled={!canSave || pending}>
              <Check /> {pending ? 'Posting…' : 'Post entry'}
            </Button>
          </div>
        </Card>
      )}

      <LedgerTable entries={entries} />
    </>
  );
}
