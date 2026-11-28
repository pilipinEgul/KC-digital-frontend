import { PageHeader } from '@/components/portal/widgets';
import { Card, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CreateUserForm } from '@/components/forms/create-user-form';
import { listUsers, ASSIGNABLE_ROLES } from '@/lib/server/users';
import { updateUserAction, deleteUserAction } from '@/lib/actions/users';

const selectClass =
  'h-9 rounded-lg border border-input bg-background px-2 text-sm capitalize outline-none focus:border-brand focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background';

export default async function AdminUsersPage() {
  const { users, error } = await listUsers();

  return (
    <>
      <PageHeader
        title="User Management"
        description="Create users, assign roles, and manage access — live from the API."
      />

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Create a user</CardTitle>
        </CardHeader>
        <CreateUserForm roles={ASSIGNABLE_ROLES} />
      </Card>

      {error && (
        <Card className="mb-6 border-red-500/30 bg-red-500/5 text-sm text-red-600 dark:text-red-400">
          {error} — make sure the API is running and you&apos;re signed in as an admin.
        </Card>
      )}

      <Card className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="p-4 font-medium">Name</th>
                <th className="p-4 font-medium">Email</th>
                <th className="p-4 font-medium">Role</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length === 0 && !error && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-muted-foreground">
                    No users yet. Create one above.
                  </td>
                </tr>
              )}
              {users.map((u) => (
                <tr key={u.id} className="border-b border-border/60 last:border-0">
                  <td className="p-4 font-medium">{u.name}</td>
                  <td className="p-4 text-muted-foreground">{u.email}</td>
                  <td className="p-4">
                    <form action={updateUserAction} className="flex items-center gap-2">
                      <input type="hidden" name="id" value={u.id} />
                      <select name="role" defaultValue={u.role ?? ''} className={selectClass}>
                        {ASSIGNABLE_ROLES.map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                      </select>
                      <Button type="submit" size="sm" variant="ghost">
                        Save
                      </Button>
                    </form>
                  </td>
                  <td className="p-4">
                    <Badge tone={u.is_active ? 'success' : 'danger'}>
                      {u.is_active ? 'active' : 'inactive'}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-2">
                      <form action={updateUserAction}>
                        <input type="hidden" name="id" value={u.id} />
                        <input type="hidden" name="is_active" value={u.is_active ? '0' : '1'} />
                        <Button type="submit" size="sm" variant="outline">
                          {u.is_active ? 'Deactivate' : 'Activate'}
                        </Button>
                      </form>
                      <form action={deleteUserAction}>
                        <input type="hidden" name="id" value={u.id} />
                        <Button type="submit" size="sm" variant="ghost" className="text-red-500 hover:bg-red-500/10">
                          Delete
                        </Button>
                      </form>
                    </div>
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
