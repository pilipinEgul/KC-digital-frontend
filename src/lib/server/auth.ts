import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

/**
 * Server-only auth for the Next.js BFF.
 *
 * The browser never sees the token: login/logout run in Server Actions, the
 * Sanctum token is stored in an httpOnly cookie, and every call to the Laravel
 * API happens server-side with a Bearer header. CORS is a non-issue because the
 * browser only ever talks to this Next server.
 */

const API_BASE = process.env.KC_API_URL ?? 'http://localhost:8080';
const COOKIE = 'kc_token';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  is_active: boolean;
  roles: string[];
  permissions: string[];
}

/** Authenticate against Laravel and store the token in an httpOnly cookie. */
export async function login(
  email: string,
  password: string,
): Promise<{ ok: true; user: AuthUser } | { ok: false; error: string }> {
  let res: Response;
  try {
    res = await fetch(`${API_BASE}/api/v1/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ email, password }),
      cache: 'no-store',
    });
  } catch {
    return { ok: false, error: 'Cannot reach the server. Is the API running?' };
  }

  if (res.status === 422 || res.status === 401) {
    return { ok: false, error: 'These credentials do not match our records.' };
  }
  if (!res.ok) {
    return { ok: false, error: `Sign-in failed (${res.status}).` };
  }

  const data = (await res.json()) as { token: string; user: AuthUser };
  (await cookies()).set(COOKIE, data.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
  return { ok: true, user: data.user };
}

/** Resolve the current user from the token cookie (null if unauthenticated). */
export async function getCurrentUser(): Promise<AuthUser | null> {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;

  try {
    const res = await fetch(`${API_BASE}/api/v1/auth/me`, {
      headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { data: AuthUser };
    return json.data;
  } catch {
    return null;
  }
}

/** Revoke the token server-side and clear the cookie. */
export async function logout(): Promise<void> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (token) {
    try {
      await fetch(`${API_BASE}/api/v1/auth/logout`, {
        method: 'POST',
        headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
    } catch {
      // best-effort; clear the cookie regardless
    }
  }
  jar.delete(COOKIE);
}

/**
 * Gate a server component/layout to the given roles. Redirects unauthenticated
 * users to /login and unauthorized users to /login?denied=1. Returns the user
 * so the caller can render their name, etc.
 */
export async function requireRole(roles: string[], loginPath = '/login'): Promise<AuthUser> {
  const user = await getCurrentUser();
  if (!user) redirect(loginPath);
  if (!user.roles.some((r) => roles.includes(r))) redirect(`${loginPath}?denied=1`);
  return user;
}

/** The home portal for a user's highest role (used after login). */
export function portalForRoles(roles: string[]): string {
  if (roles.includes('superadmin')) return '/portal/super-admin';
  if (roles.includes('admin')) return '/portal/admin';
  if (roles.includes('employee')) return '/portal/employee';
  if (roles.includes('brand')) return '/portal/brand';
  if (roles.includes('creator')) return '/portal/creator';
  return '/';
}
