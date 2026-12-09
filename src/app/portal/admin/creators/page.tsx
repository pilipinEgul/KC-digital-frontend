import { PageHeader, EmptySection } from '@/components/portal/widgets';

export default function AdminCreatorsPage() {
  return (
    <>
      <PageHeader
        eyebrow="/portal/admin/creators"
        title="Creators"
        description="Approve and manage creators in the KC network."
      />
      <EmptySection
        title="Creator approvals"
        hint="Pending creator registrations queue here for review and approval before they appear to brands."
      />
    </>
  );
}
