'use client';

import * as React from 'react';
import { useActionState } from 'react';
import { Check } from 'lucide-react';
import { createUserAction, type CreateUserState } from '@/lib/actions/users';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';

export function CreateUserForm({ roles }: { roles: readonly string[] }) {
  const [state, formAction, pending] = useActionState<CreateUserState, FormData>(
    createUserAction,
    {},
  );
  const formRef = React.useRef<HTMLFormElement>(null);

  // Clear the inputs after a successful create.
  React.useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state.ok]);

  return (
    <form ref={formRef} action={formAction} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      <Field label="Name" htmlFor="cu-name" className="lg:col-span-1">
        <Input id="cu-name" name="name" placeholder="Full name" />
      </Field>
      <Field label="Email" htmlFor="cu-email" className="lg:col-span-1">
        <Input id="cu-email" name="email" type="email" placeholder="name@kc.example" />
      </Field>
      <Field label="Password" htmlFor="cu-pass" className="lg:col-span-1">
        <Input id="cu-pass" name="password" type="password" placeholder="Min 8 characters" />
      </Field>
      <Field label="Role" htmlFor="cu-role" className="lg:col-span-1">
        <select
          id="cu-role"
          name="role"
          defaultValue="employee"
          className="h-11 w-full rounded-xl border border-input bg-background px-3 text-sm capitalize outline-none focus:border-brand focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background"
        >
          {roles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </Field>
      <div className="flex items-end lg:col-span-1">
        <Button type="submit" className="w-full" disabled={pending}>
          {pending ? 'Creating…' : 'Create user'}
        </Button>
      </div>

      {state.error && (
        <p className="text-sm text-red-500 sm:col-span-2 lg:col-span-5">{state.error}</p>
      )}
      {state.ok && (
        <p className="inline-flex items-center gap-1.5 text-sm text-emerald-600 dark:text-emerald-400 sm:col-span-2 lg:col-span-5">
          <Check className="size-4" /> User created.
        </p>
      )}
    </form>
  );
}
