import type { Metadata } from 'next';
import './flows.css';
import { PublicHeader } from '@/components/sections/public-header';
import { Footer } from '@/components/footer';
import { flowMarkup } from './markup';

export const metadata: Metadata = {
  title: 'Main Flows',
  description: 'User (SAP Fiori) and Admin (SAP S/4HANA) process flows for the KC Digital platform.',
};

export default function FlowsPage() {
  return (
    <>
      <PublicHeader />
      <main className="pt-20">
        {/* Static, trusted diagram markup; styles scoped under .flowmap (flows.css). */}
        <div className="flowmap" dangerouslySetInnerHTML={{ __html: flowMarkup }} />
      </main>
      <Footer />
    </>
  );
}
