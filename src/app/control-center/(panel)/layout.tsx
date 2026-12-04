import { PortalShell } from '@/components/portal/portal-shell';
import { portals } from '@/lib/portal';
import { requireRole } from '@/lib/server/auth';

/** Authenticated ops panel — admins/superadmins only; everyone else is
 *  bounced to the single /login page. */
export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(['admin', 'superadmin']);
  return (
    <PortalShell config={portals.admin} user={{ name: user.name, roles: user.roles }}>
      {children}
    </PortalShell>
  );
}
