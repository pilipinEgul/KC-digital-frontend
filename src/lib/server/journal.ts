import 'server-only';
import { cookies } from 'next/headers';
import type { JournalEntry } from '@/lib/portal';

/**
 * Server-only data layer for the General Journal. Same BFF pattern as users.ts:
 * calls the Laravel admin API with the Bearer token from the httpOnly cookie.
 */

const API_BASE = process.env.KC_API_URL ?? 'http://127.0.0.1:8000';
const COOKIE = 'kc_token';

export interface NewJournalInput {
  date: string;
  memo: string;
  category: string;
  lines: { account: string; debit: number | null; credit: number | null }[];
}

export interface MutationResult {
  ok: boolean;
  error?: string;
  errors?: Record<string, string[]>;
}

async function authHeaders(): Promise<Record<string, string>> {
  const token = (await cookies()).get(COOKIE)?.value ?? '';
  return {
    Accept: 'application/json',
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`,
  };
}

/** List journal entries from the API. `live` is false when the API is unreachable. */
export async function listJournal(): Promise<{ entries: JournalEntry[]; live: boolean }> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/admin/journal`, {
      headers: await authHeaders(),
      cache: 'no-store',
    });
    if (!res.ok) return { entries: [], live: false };
    const json = (await res.json()) as { data: JournalEntry[] };
    return { entries: json.data, live: true };
  } catch {
    return { entries: [], live: false };
  }
}

/** Create (post) a journal entry. The server enforces debits = credits. */
export async function createJournalEntry(input: NewJournalInput): Promise<MutationResult> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/admin/journal`, {
      method: 'POST',
      headers: await authHeaders(),
      body: JSON.stringify(input),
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
