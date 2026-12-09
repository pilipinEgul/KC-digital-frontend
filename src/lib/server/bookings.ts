import 'server-only';

const API_BASE = process.env.KC_API_URL ?? 'http://127.0.0.1:8000';
const ADMIN_TOKEN = process.env.ADMIN_API_TOKEN ?? '';

export interface BookingPayload {
  contact_name: string;
  contact_email: string;
  company?: string;
  /** ISO-8601 instant for the chosen slot. */
  scheduled_for: string;
  timezone?: string;
  notes?: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Booking {
  id: number;
  contact_name: string;
  contact_email: string;
  company: string | null;
  scheduled_for: string;
  timezone: string;
  notes: string | null;
  meeting_link: string | null;
  status: BookingStatus;
  source: string;
  created_at: string;
}

/**
 * POST the booking to the Laravel API (Postgres-backed `discovery_calls`).
 * Unlike the read-only demo fallbacks elsewhere, a booking must never
 * pretend to succeed: if the API is unreachable the caller gets an honest
 * failure so the customer isn't told "booked" when nothing was stored.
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
    // API offline — fail honestly instead of faking a confirmation.
    return {
      ok: false,
      live: false,
      error:
        'Booking is temporarily unavailable. Please try again in a moment, or email kcdigitalmarketingservices@gmail.com.',
    };
  }
}

const json = { 'Content-Type': 'application/json', Accept: 'application/json' };

/** Admin: list discovery-call bookings. */
export async function adminListBookings(): Promise<{ bookings: Booking[]; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/admin/discovery-calls`, {
      headers: { ...json, 'X-Admin-Token': ADMIN_TOKEN },
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(String(res.status));
    const body = (await res.json()) as { data: Booking[] };
    return { bookings: body.data };
  } catch {
    return { bookings: [], error: 'Could not load bookings (is the API running?).' };
  }
}

/** Admin: confirm/complete/cancel a booking and/or set its meeting link. */
export async function setBooking(
  id: number,
  payload: { status?: BookingStatus; meeting_link?: string | null },
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}/api/v1/admin/discovery-calls/${id}`, {
      method: 'PATCH',
      headers: { ...json, 'X-Admin-Token': ADMIN_TOKEN },
      body: JSON.stringify(payload),
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) return { ok: true };
    const body = (await res.json().catch(() => null)) as { message?: string } | null;
    return { ok: false, error: body?.message ?? `Update failed (${res.status}).` };
  } catch {
    return { ok: false, error: 'The booking API is unreachable right now.' };
  }
}
