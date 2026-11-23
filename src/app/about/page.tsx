import type { Metadata } from 'next';
import AboutContent from '@/components/AboutContent';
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
  return generatePageMetadata('about', props?.searchParams, {
    title_ar: 'حول HEX للصناعات الدولية | ريادة أنظمة التهوية والحلول الهندسية في السعودية',
    title_en: 'About HEX Industrial KSA | Leadership in Ventilation & MEP Engineering',
    desc_ar: 'تعرف على شركة HEX للصناعات الدولية، رائدة الحلول الهندسية في أنظمة التهوية الميكانيكية وتدفق المياه بالمملكة العربية السعودية وفق كود البناء السعودي SBC 501 واشتراطات SASO.',
    desc_en: 'Discover HEX Industrial KSA, an industry leader in high-performance mechanical ventilation and hydraulic fluid systems across Saudi Arabia with over 20 years of precision engineering.',
    route_path: '/about',
    og_image: '/assets/about-factory.webp',
  });
}

export default async function AboutPage() {
  const [sections, seo] = await Promise.all([
    getPageSections('about'),
    getPageSeo('about').catch(() => null),
  ]);

  return (
    <>
      <DynamicPageSeo pageKey="about" initialSeo={seo} />
      <AboutContent initialSections={sections} />
    </>
  );
}
