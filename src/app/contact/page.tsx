import type { Metadata } from 'next';
import ContactContent from '@/components/ContactContent';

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

export default function ContactPage() {
  return <ContactContent />;
}
