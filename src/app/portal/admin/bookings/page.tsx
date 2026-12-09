import { PageHeader } from '@/components/portal/widgets';
import { BookingsManager } from '@/components/portal/bookings-manager';
import { adminListBookings } from '@/lib/server/bookings';

export const dynamic = 'force-dynamic';

export default async function BookingsPage() {
  const { bookings, error } = await adminListBookings();

  return (
    <>
      <PageHeader
        eyebrow="/portal/admin/bookings"
        title="Discovery Calls"
        description="Confirm bookings, attach the web-conferencing link, and track them through to completion."
      />
      <BookingsManager initial={bookings} error={error} />
    </>
  );
}
