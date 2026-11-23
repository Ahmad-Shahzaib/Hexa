import type { Metadata } from 'next';
import DistributorContent from '@/components/DistributorContent';
import { getPageSections, getPageSeo } from '@/lib/api';
import { generatePageMetadata } from '@/lib/seo';
import DynamicPageSeo from '@/components/DynamicPageSeo';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

type Props = {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  return generatePageMetadata('distributor', props?.searchParams, {
    title_ar: 'برنامج الموزعين المعتمدين | شبكة شركاء HEX في المملكة العربية السعودية',
    title_en: 'Become an Authorized Distributor | HEX Commercial Partner Network',
    desc_ar: 'انضم إلى شبكة موزعي HEX المعتمدين في المملكة العربية السعودية: أنظمة السوائل، مراوح وشفاطات التهوية، ومواد التشطيبات. هوامش ربح مجزية وضمان 5 سنوات استبدال فوري.',
    desc_en: 'Join the HEX authorized dealer network across Saudi Arabia: competitive commercial distributor margins, dedicated showroom display units, priority factory supply, and 5-year instant replacement warranty.',
    route_path: '/distributor',
    og_image: '/assets/about-warehouse.webp',
  });
}

export default async function DistributorPage() {
  const [initialSections, seo] = await Promise.all([
    getPageSections('distributor'),
    getPageSeo('distributor').catch(() => null),
  ]);

  return (
    <>
      <DynamicPageSeo pageKey="distributor" initialSeo={seo} />
      <DistributorContent initialSections={initialSections} />
    </>
  );
}
