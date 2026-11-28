'use client';

import * as React from 'react';
import { demoSapTimesheet } from '@/lib/portal';

type Day = 'mon' | 'tue' | 'wed' | 'thu' | 'fri';
const DAYS: Day[] = ['mon', 'tue', 'wed', 'thu', 'fri'];

const statusPill: Record<string, string> = {
  Approved: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400',
  Submitted: 'bg-sky-100 text-sky-800 dark:bg-sky-500/15 dark:text-sky-400',
  Draft: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-400',
};

/**
 * Interactive SAP CATS time-recording matrix (WBS elements × weekdays) with
 * editable hour cells, live per-row totals, a 40-hour target, and the Fiori
 * Save Draft / Release actions. Mirrors the reference EmployeeSapPreview.
 */
export function SapTimesheet() {
  const [rows, setRows] = React.useState(demoSapTimesheet);

  const updateHour = (idx: number, day: Day, val: string) => {
    const num = Math.max(0, Math.min(24, parseFloat(val) || 0));
    setRows((prev) => prev.map((r, i) => (i === idx ? { ...r, [day]: num } : r)));
  };

  const grandTotal = rows.reduce(
    (s, r) => s + r.mon + r.tue + r.wed + r.thu + r.fri,
    0,
  );

  return (
    <div className="space-y-5">
      {/* Context + Fiori actions */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-card p-4">
        <div>
          <div className="font-mono text-[11px] text-[#0070F2]">/portal/employee/timesheet</div>
          <h2 className="text-lg font-bold">Timesheet — Week 48 (Nov 23 – Nov 29, 2026)</h2>
        </div>
        <div className="flex items-center gap-2">
          <button className="rounded border border-border bg-background px-3 py-1.5 text-xs font-semibold hover:bg-muted">
            Save Draft
          </button>
          <button className="rounded bg-[#0070F2] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0058C4]">
            Release Time Sheet
          </button>
        </div>
      </div>

      {/* CATS matrix */}
      <div className="overflow-hidden rounded-md border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border bg-muted/60 px-4 py-2.5">
          <span className="text-xs font-bold">CATS Time Recording Matrix (WBS Elements)</span>
          <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[11px] text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
            Target: 40.00 HRS
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-border bg-muted/40 font-mono text-[11px] text-muted-foreground">
              <tr>
                <th className="px-3 py-2">WBS Element</th>
                <th className="px-3 py-2">Receiver Order / Description</th>
                {DAYS.map((d) => (
                  <th key={d} className="px-2 py-2 text-center uppercase">
                    {d}
                  </th>
                ))}
                <th className="px-3 py-2 text-right">TOTAL</th>
                <th className="px-3 py-2">SAP Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {rows.map((row, idx) => {
                const rowSum = row.mon + row.tue + row.wed + row.thu + row.fri;
                return (
                  <tr key={row.wbs} className="hover:bg-[#0070F2]/5">
                    <td className="px-3 py-2.5 font-mono font-semibold text-[#0070F2]">{row.wbs}</td>
                    <td className="px-3 py-2.5 font-medium">{row.project}</td>
                    {DAYS.map((day) => (
                      <td key={day} className="px-1.5 py-2 text-center">
                        <input
                          type="number"
                          step="0.5"
                          value={row[day]}
                          onChange={(e) => updateHour(idx, day, e.target.value)}
                          className="w-12 rounded border border-border bg-background py-1 text-center font-mono outline-none focus:border-[#0070F2]"
                        />
                      </td>
                    ))}
                    <td className="px-3 py-2.5 text-right font-mono font-bold">{rowSum.toFixed(1)}</td>
                    <td className="px-3 py-2.5">
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-semibold ${statusPill[row.status]}`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="border-t border-border font-mono text-xs font-bold">
                <td className="px-3 py-2.5" colSpan={7}>
                  Week total
                </td>
                <td className="px-3 py-2.5 text-right">{grandTotal.toFixed(1)}</td>
                <td className="px-3 py-2.5" />
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
