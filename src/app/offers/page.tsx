import type { Metadata } from 'next';
import OffersContent from '@/components/OffersContent';
import { getOffers } from '@/lib/marketing';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'العروض والحملات | Offers & Campaigns',
};

export default async function OffersPage() {
  return <OffersContent offers={await getOffers()} />;
}
