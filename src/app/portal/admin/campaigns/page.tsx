import { PageHeader, EmptySection } from '@/components/portal/widgets';

export default function AdminCampaignsPage() {
  return (
    <>
      <PageHeader
        eyebrow="/portal/admin/campaigns"
        title="Campaigns"
        description="Oversee every campaign across all brands and creators."
      />
      <EmptySection
        title="Campaign management"
        hint="Global campaign pipeline — match creators, track status, and manage deliverables across all brands."
      />
    </>
  );
}
