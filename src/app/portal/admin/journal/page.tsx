import { PageHeader } from '@/components/portal/widgets';
import { GeneralJournal } from '@/components/portal/general-journal';
import { demoJournal } from '@/lib/portal';
import { listJournal } from '@/lib/server/journal';

export default async function JournalPage() {
  const { entries, live } = await listJournal();

  return (
    <>
      <PageHeader
        eyebrow="/portal/admin/general-journal"
        title="KC Executive General Journal"
        description="Every transaction recorded as a double-entry — total debits must equal total credits."
      />
      <GeneralJournal initialEntries={live ? entries : demoJournal} live={live} />
    </>
  );
}
