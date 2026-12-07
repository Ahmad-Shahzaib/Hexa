import type { Metadata } from 'next';
import DistributorPortal from '@/components/DistributorPortal';

export const metadata: Metadata = {
  title: 'بوابة الموزعين | Distributor Portal',
  robots: { index: false, follow: false },
};

export default function DistributorPortalPage() {
  return <DistributorPortal />;
}
