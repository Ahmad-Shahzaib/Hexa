import type { Metadata } from 'next';
import DistributorContent from '@/components/DistributorContent';

export const metadata: Metadata = {
  title: 'كن موزعاً معتمداً | Become an Authorized Distributor | HEX Saudi Arabia',
  description:
    'انضم إلى شبكة موزعي HEX المعتمدين في المملكة العربية السعودية: أنظمة السوائل، مراوح وشفاطات التهوية، ومواد التشطيبات. هوامش ربح مجزية وضمان 5 سنوات استبدال فوري.',
  openGraph: {
    title: 'كن موزعاً معتمداً | Become an Authorized Distributor | HEX Saudi Arabia',
    description:
      'شراكة تجارية استثنائية لمعارض الأدوات الصحية ومواد البناء: هوامش ربحية عالية، أجنحة عرض مجانية، وضمان استبدال فوري 5 سنوات.',
    images: ['/assets/about-warehouse.webp'],
  },
};

export default function DistributorPage() {
  return <DistributorContent />;
}
