import type { Metadata } from 'next';
import ProjectsContent from '@/components/ProjectsContent';

export const metadata: Metadata = {
  title: 'المشاريع والاعتمادات الهندسية | Projects & Accreditations',
  description:
    'مشاريع HEX الكبرى في المملكة العربية السعودية: قطاعات سكنية فاخرة، مجمعات تجارية، منشآت صناعية، وبنية تحتية معتمدة وفق كود البناء السعودي SBC 501.',
  openGraph: {
    title: 'المشاريع والاعتمادات الهندسية | Projects & Accreditations',
    description:
      'مشاريع HEX الكبرى في المملكة العربية السعودية وفق كود البناء السعودي SBC 501 واشتراطات SASO.',
    images: ['/assets/about-robotics.webp'],
  },
};

export default function ProjectsPage() {
  return <ProjectsContent />;
}
