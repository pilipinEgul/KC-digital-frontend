import { PageHeader } from '@/components/portal/widgets';
import { HiringManager } from '@/components/portal/hiring-manager';
import { adminListVacancies } from '@/lib/server/vacancies';

export const dynamic = 'force-dynamic';

export default async function HiringPage() {
  const { vacancies, live } = await adminListVacancies();

  return (
    <>
      <PageHeader
        eyebrow="/control-center/(panel)/hiring"
        title="Hiring"
        description="Open a vacancy, share its generated link, review applicants, and close it when filled."
      />
      <HiringManager initial={vacancies} live={live} />
    </>
  );
}
