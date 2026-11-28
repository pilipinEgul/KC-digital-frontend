import { PageHeader } from '@/components/portal/widgets';
import { SapTimesheet } from '@/components/portal/sap-timesheet';

export default function TimesheetPage() {
  return (
    <>
      <PageHeader
        eyebrow="CATS · Cross-Application Time Sheet"
        title="Time Recording"
        description="Record hours against WBS elements and release your weekly time sheet for approval."
      />
      <SapTimesheet />
    </>
  );
}
