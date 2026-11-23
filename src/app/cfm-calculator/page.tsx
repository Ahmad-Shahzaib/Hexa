import type { Metadata } from 'next';
import CfmCalculatorContent from '@/components/CfmCalculatorContent';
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
  return generatePageMetadata('cfm-calculator', props?.searchParams, {
    title_ar: 'حاسبة تدفق الهواء CFM الهندسية | مطابقة كود البناء السعودي SBC 501 | HEX',
    title_en: 'CFM Airflow Sizing Calculator | SBC 501 Compliance Tool | HEX',
    desc_ar: 'احسب سعة تدفق الهواء المطلوبة (CFM) بدقة لمشروعك السكني أو التجاري وفق كود البناء السعودي (SBC 501) وتعرف على الموديل الهندسي الأنسب فورياً.',
    desc_en: 'Interactive MEP calculator to compute exact required CFM ventilation capacity for residential and commercial spaces according to Saudi Building Code SBC 501 equations.',
    route_path: '/cfm-calculator',
    og_image: '/assets/about-lab.webp',
  });
}

export default async function CfmCalculatorPage() {
  const [initialSections, seo] = await Promise.all([
    getPageSections('cfm-calculator'),
    getPageSeo('cfm-calculator').catch(() => null),
  ]);

  return (
    <>
      <DynamicPageSeo pageKey="cfm-calculator" initialSeo={seo} />
      <CfmCalculatorContent initialSections={initialSections} />
    </>
  );
}
