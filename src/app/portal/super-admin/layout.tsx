import type { Metadata } from 'next';
import { PortalShell } from '@/components/portal/portal-shell';
import { portals } from '@/lib/portal';
import { requireRole } from '@/lib/server/auth';

export const metadata: Metadata = { title: 'Super Admin', robots: { index: false, follow: false } };

export default async function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(['superadmin']);
  return (
    <PortalShell config={portals.superadmin} user={{ name: user.name, roles: user.roles }}>
      {children}
    </PortalShell>
  );
}
