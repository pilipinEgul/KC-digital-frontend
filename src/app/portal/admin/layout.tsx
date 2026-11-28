import type { Metadata } from 'next';
import { PortalShell } from '@/components/portal/portal-shell';
import { portals } from '@/lib/portal';
import { requireRole } from '@/lib/server/auth';

export const metadata: Metadata = { title: 'Admin Portal' };

export default async function AdminPortalLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(['admin', 'superadmin']);
  return (
    <PortalShell config={portals.opsadmin} user={{ name: user.name, roles: user.roles }}>
      {children}
    </PortalShell>
  );
}
