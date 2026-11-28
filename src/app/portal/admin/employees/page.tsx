import { PageHeader, StatCard } from '@/components/portal/widgets';
import { RecordCard } from '@/components/portal/record-card';
import { demoEmployees } from '@/lib/portal';

const employeeStats = [
  { label: 'Headcount', value: '18', delta: '4 active departments' },
  { label: 'Monthly payroll', value: '₱980,000', delta: 'Gross' },
  { label: 'Open positions', value: '2', delta: 'Design · Sales' },
  { label: 'On leave', value: '1', delta: 'This week' },
];

export default function EmployeesPage() {
  return (
    <>
      <PageHeader
        title="Employees"
        description="Your team — roles, departments, and compensation."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {employeeStats.map((s) => (
          <StatCard key={s.label} {...s} />
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demoEmployees.map((e) => (
          <RecordCard
            key={e.id}
            title={e.name}
            subtitle={e.role}
            value={e.salary}
            status={e.status}
            meta={[{ label: 'Department', value: e.department }]}
          />
        ))}
      </div>
    </>
  );
}
