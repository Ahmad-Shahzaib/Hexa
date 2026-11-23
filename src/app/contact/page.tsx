import type { Metadata } from 'next';
import ContactContent from '@/components/ContactContent';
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
  return generatePageMetadata('contact', props?.searchParams, {
    title_ar: 'اتصل بنا وحجز استشارة هندسية | فروع ومستودعات HEX بالمملكة',
    title_en: 'Contact Us & Engineering Consultation | HEX Industrial KSA',
    desc_ar: 'تواصل مع فريق المهندسين في HEX لحسابات CFM، جداول الكميات، والتوريد المباشر لكبرى المشاريع في الرياض وجدة والدمام وكافة مدن المملكة.',
    desc_en: 'Get in touch with the HEX engineering team for CFM calculations, BOQ schedule reviews, technical submittals, and wholesale supply hubs in Riyadh, Jeddah, and Dammam.',
    route_path: '/contact',
    og_image: '/assets/about-engineering.webp',
  });
}

export default async function ContactPage() {
  const [initialSections, seo] = await Promise.all([
    getPageSections('contact'),
    getPageSeo('contact').catch(() => null),
  ]);

  return (
    <>
      <DynamicPageSeo pageKey="contact" initialSeo={seo} />
      <ContactContent initialSections={initialSections} />
    </>
  );
}
