'use server';

import { redirect } from 'next/navigation';
import { login, logout, portalForRoles } from '@/lib/server/auth';

export interface LoginState {
  error?: string;
}

/** Server action used by the login form (useActionState). */
export async function loginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  if (!email || !password) {
    return { error: 'Enter your email and password.' };
  }

  const result = await login(email, password);
  if (!result.ok) {
    return { error: result.error };
  }

  // Success — send the user to the portal matching their highest role.
  redirect(portalForRoles(result.user.roles));
}

/** Server action for the "Sign out" button in the portal shell. */
export async function logoutAction(): Promise<void> {
  await logout();
  redirect('/login');
}

/**
 * Control Center gate: same login, but only operator roles may enter —
 * any other account is signed straight back out.
 */
export async function adminLoginAction(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  if (!email || !password) {
    return { error: 'Enter your operator email and password.' };
  }

  const result = await login(email, password);
  if (!result.ok) {
    return { error: result.error };
  }

  if (!result.user.roles.some((r) => r === 'admin' || r === 'superadmin')) {
    await logout();
    return { error: 'This account has no operator access.' };
  }

  redirect('/control-center');
}
