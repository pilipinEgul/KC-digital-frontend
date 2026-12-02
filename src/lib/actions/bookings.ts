'use server';

import { createDiscoveryCall, type BookingPayload } from '@/lib/server/bookings';

/** Server action: book a discovery call (persisted to Postgres via the API). */
export async function bookDiscoveryCallAction(payload: BookingPayload) {
  if (!payload.contact_name?.trim() || !payload.contact_email?.includes('@')) {
    return { ok: false as const, live: true, error: 'Please provide your name and a valid email.' };
  }
  return createDiscoveryCall({
    ...payload,
    contact_name: payload.contact_name.trim(),
    contact_email: payload.contact_email.trim(),
  });
}
