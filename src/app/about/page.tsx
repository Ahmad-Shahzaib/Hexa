import type { Metadata } from 'next';
import AboutContent from '@/components/AboutContent';

export const metadata: Metadata = {
  title: 'حول HEX للصناعات الدولية | About HEX Industrial KSA',
  description:
    'تعرف على شركة HEX للصناعات الدولية، رائدة الحلول الهندسية في أنظمة التهوية الميكانيكية وتدفق المياه بالمملكة العربية السعودية وفق كود البناء السعودي SBC 501 واشتراطات SASO.',
  openGraph: {
    title: 'حول HEX للصناعات الدولية | About HEX Industrial KSA',
    description:
      'أكثر من 20 عاماً من الريادة الصناعية في أنظمة التهوية وتدفق المياه المعتمدة في المملكة العربية السعودية.',
    images: ['/assets/about-factory.webp'],
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
