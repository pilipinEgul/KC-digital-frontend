'use server';

import { revalidatePath } from 'next/cache';
import {
  adminListBookings,
  createDiscoveryCall,
  setBooking,
  type BookingPayload,
  type BookingStatus,
} from '@/lib/server/bookings';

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

/** Admin: refresh the bookings list. */
export async function listBookingsAction() {
  return adminListBookings();
}

/** Admin: confirm/complete/cancel a booking and/or set its meeting link. */
export async function updateBookingAction(
  id: number,
  payload: { status?: BookingStatus; meeting_link?: string | null },
) {
  const res = await setBooking(id, payload);
  if (res.ok) revalidatePath('/portal/admin/bookings');
  return res;
}
