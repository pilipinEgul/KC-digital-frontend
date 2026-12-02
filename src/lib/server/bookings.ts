import 'server-only';

const API_BASE = process.env.KC_API_URL ?? 'http://127.0.0.1:8000';

export interface BookingPayload {
  contact_name: string;
  contact_email: string;
  company?: string;
  /** ISO-8601 instant for the chosen slot. */
  scheduled_for: string;
  timezone?: string;
  notes?: string;
}

/**
 * POST the booking to the Laravel API (Postgres-backed `discovery_calls`).
 * Mirrors the journal/users pattern: when the API is unreachable the caller
 * still gets `{ ok: true, live: false }` so the UX never dead-ends — the
 * booking simply isn't persisted until the backend is up.
 */
export async function createDiscoveryCall(
  payload: BookingPayload,
): Promise<{ ok: boolean; live: boolean; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/discovery-calls`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 201) return { ok: true, live: true };
    if (res.status === 422) {
      const body = (await res.json().catch(() => null)) as { message?: string } | null;
      return { ok: false, live: true, error: body?.message ?? 'Invalid booking details.' };
    }
    return { ok: false, live: true, error: `Booking failed (${res.status}).` };
  } catch {
    // API offline — accept optimistically (demo mode).
    return { ok: true, live: false };
  }
}
