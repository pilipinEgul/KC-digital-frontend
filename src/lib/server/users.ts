import 'server-only';
import { cookies } from 'next/headers';

/**
 * Server-only data layer for admin User Management. Calls the Laravel admin API
 * with the Bearer token from the httpOnly cookie (same BFF pattern as auth).
 */

const API_BASE = process.env.KC_API_URL ?? 'http://127.0.0.1:8000';
const COOKIE = 'kc_token';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  is_active: boolean;
  role: string | null;
  roles: string[];
  created_at: string | null;
}

export const ASSIGNABLE_ROLES = ['superadmin', 'admin', 'employee', 'brand', 'creator'] as const;

async function authHeaders(): Promise<Record<string, string>> {
  const token = (await cookies()).get(COOKIE)?.value ?? '';
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

export async function listUsers(search?: string): Promise<{ users: AdminUser[]; error?: string }> {
  try {
    const qs = search ? `?search=${encodeURIComponent(search)}` : '';
    const res = await fetch(`${API_BASE}/api/v1/admin/users${qs}`, {
      headers: await authHeaders(),
      cache: 'no-store',
    });
    if (!res.ok) return { users: [], error: `Failed to load users (${res.status}).` };
    const json = (await res.json()) as { data: AdminUser[] };
    return { users: json.data };
  } catch {
    return { users: [], error: 'Cannot reach the server.' };
  }
}

export interface MutationResult {
  ok: boolean;
  error?: string;
  /** field → messages, from Laravel 422 responses */
  errors?: Record<string, string[]>;
}

async function mutate(path: string, method: string, body?: unknown): Promise<MutationResult> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/admin/${path}`, {
      method,
      headers: await authHeaders(),
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: 'no-store',
    });
    if (res.ok) return { ok: true };
    if (res.status === 422) {
      const json = (await res.json()) as { message?: string; errors?: Record<string, string[]> };
      return { ok: false, error: json.message, errors: json.errors };
    }
    if (res.status === 403) return { ok: false, error: 'You are not allowed to do that.' };
    return { ok: false, error: `Request failed (${res.status}).` };
  } catch {
    return { ok: false, error: 'Cannot reach the server.' };
  }
}

export function createUser(input: {
  name: string;
  email: string;
  password: string;
  role: string;
}): Promise<MutationResult> {
  return mutate('users', 'POST', input);
}

export function updateUser(
  id: string,
  input: Partial<{ name: string; email: string; role: string; is_active: boolean }>,
): Promise<MutationResult> {
  return mutate(`users/${id}`, 'PATCH', input);
}

export function deleteUser(id: string): Promise<MutationResult> {
  return mutate(`users/${id}`, 'DELETE');
}
