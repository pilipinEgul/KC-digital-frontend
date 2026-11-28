import { Plus } from 'lucide-react';
import { PageHeader } from '@/components/portal/widgets';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { demoAdministrators } from '@/lib/portal';

export default function AdministratorsPage() {
  return (
    <>
      <div className="mb-8 flex items-end justify-between gap-4">
        <PageHeader
          title="Administrators"
          description="Grant or revoke admin access and manage super-admin privileges."
        />
        <Button className="mb-1">
          <Plus /> Add administrator
        </Button>
      </div>

      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Email</th>
                <th className="p-4 font-medium">Level</th>
                <th className="p-4 font-medium">Last active</th>
                <th className="p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {demoAdministrators.map((a) => (
                <tr key={a.id} className="border-b border-border/60 transition-colors last:border-0 hover:bg-muted/40">
                  <td className="p-4 font-medium">{a.name}</td>
                  <td className="p-4 text-muted-foreground">{a.email}</td>
                  <td className="p-4">
                    <Badge tone={a.level === 'Super Admin' ? 'brand' : 'neutral'}>{a.level}</Badge>
                  </td>
                  <td className="p-4 text-muted-foreground">{a.lastActive}</td>
                  <td className="p-4">
                    <Button size="sm" variant="ghost">Manage</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
