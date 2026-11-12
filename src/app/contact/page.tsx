import type { Metadata } from 'next';
import ContactContent from '@/components/ContactContent';
import { getPageSections } from '@/lib/api';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'اتصل بنا وحجز استشارة | Contact Us | HEX Industrial KSA',
  description:
    'تواصل مع فريق المهندسين في HEX لحسابات CFM، جداول الكميات، والتوريد المباشر لكبرى المشاريع في المملكة العربية السعودية.',
  openGraph: {
    title: 'اتصل بنا وحجز استشارة | Contact Us | HEX Industrial KSA',
    description:
      'تواصل مع فريق المهندسين في HEX لحسابات CFM، جداول الكميات، والتوريد المباشر لكبرى المشاريع.',
    images: ['/assets/about-engineering.webp'],
  },
};

export default async function ContactPage() {
  const initialSections = await getPageSections('contact');
  return <ContactContent initialSections={initialSections} />;
}
