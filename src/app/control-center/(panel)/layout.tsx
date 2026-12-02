import { PortalShell } from '@/components/portal/portal-shell';
import { portals } from '@/lib/portal';
import { requireRole } from '@/lib/server/auth';

/** Authenticated ops panel — admins/superadmins only; everyone else is
 *  bounced to the hidden terminal gate. */
export default async function AdminPanelLayout({ children }: { children: React.ReactNode }) {
  const user = await requireRole(['admin', 'superadmin'], '/control-center/login');
  return (
    <PortalShell config={portals.admin} user={{ name: user.name, roles: user.roles }}>
      {children}
    </PortalShell>
  );
}
