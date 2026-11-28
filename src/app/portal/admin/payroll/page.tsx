import { PageHeader, StatCard } from '@/components/portal/widgets';
import { RecordCard } from '@/components/portal/record-card';
import { RecordInJournalButton } from '@/components/portal/record-in-journal-button';
import { demoPayrollSummary, demoPayrollRuns } from '@/lib/portal';

export default function PayrollPage() {
  return (
    <>
      <PageHeader
        title="Payroll"
        description="Money in and out each cycle — gross, deductions, and net disbursed."
      />

      {/* Payroll in / out summary */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {demoPayrollSummary.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      {/* Post the latest payroll run to the general journal as a balanced entry */}
      <div className="mt-6">
        <RecordInJournalButton
          period="Oct 1–15, 2025"
          date="2025-10-15"
          gross={980000}
          net={803600}
        />
      </div>

      {/* Payroll run history */}
      <h2 className="mb-3 mt-8 text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        Payroll runs
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demoPayrollRuns.map((r) => (
          <RecordCard
            key={r.id}
            title={r.period}
            subtitle={`${r.employees} employees`}
            value={r.net}
            status={r.status}
            meta={[
              { label: 'Gross (out)', value: r.gross },
              { label: 'Net disbursed', value: r.net },
            ]}
          />
        ))}
      </div>
    </>
  );
}
