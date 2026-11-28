'use client';

import * as React from 'react';
import { useActionState } from 'react';
import { loginAction, type LoginState } from '@/lib/actions/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field } from '@/components/ui/field';

const demoAccounts = [
  { label: 'Super Admin', email: 'superadmin@kc.example' },
  { label: 'Admin', email: 'admin@kc.example' },
  { label: 'Employee', email: 'employee@kc.example' },
  { label: 'Brand', email: 'brand@kc.example' },
  { label: 'Creator', email: 'creator@kc.example' },
];

export function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(loginAction, {});
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  return (
    <form action={formAction} className="space-y-5">
      {state.error && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-sm text-red-600 dark:text-red-400">
          {state.error}
        </p>
      )}

      <Field label="Email" htmlFor="email">
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </Field>
      <Field label="Password" htmlFor="password">
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </Field>

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? 'Signing in…' : 'Sign in'}
      </Button>

      {/* Quick-fill for the seeded demo accounts (password: "password"). */}
      <div>
        <div className="relative text-center">
          <span className="relative z-10 bg-card px-3 text-xs uppercase tracking-wider text-muted-foreground">
            Quick sign-in
          </span>
          <span className="absolute inset-x-0 top-1/2 -z-0 h-px bg-border" aria-hidden />
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {demoAccounts.map((a) => (
            <Button
              key={a.email}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setEmail(a.email);
                setPassword('password');
              }}
            >
              {a.label}
            </Button>
          ))}
        </div>
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Picks the account; press <span className="font-medium">Sign in</span> to continue.
        </p>
      </div>
    </form>
  );
}
