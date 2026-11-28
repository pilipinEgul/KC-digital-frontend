import type { Metadata } from 'next';
import { ControlCenterGate } from '@/components/forms/control-center-gate';

// Hidden admin login. Not linked anywhere in the public site and never indexed.
export const metadata: Metadata = {
  title: 'Restricted Access',
  robots: { index: false, follow: false },
};

export default function AdminLoginPage() {
  return <ControlCenterGate />;
}
