import type { Metadata } from 'next';
import { PortalShell } from '@/components/portal/portal-shell';
import { portals } from '@/lib/portal';
import { requireRole } from '@/lib/server/auth';

export const metadata: Metadata = { title: 'Employee Portal' };

export default async function EmployeeLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(['employee', 'admin', 'superadmin']);
  return (
    <PortalShell config={portals.employee} user={{ name: user.name, roles: user.roles }}>
      {children}
    </PortalShell>
  );
}
