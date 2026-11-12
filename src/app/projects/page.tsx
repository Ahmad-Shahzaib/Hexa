import type { Metadata } from 'next';
import ProjectsContent from '@/components/ProjectsContent';
import { getProjects, getPageSections } from '@/lib/api';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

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

export default async function ProjectsPage() {
  const [projectsRes, sections] = await Promise.all([
    getProjects().catch(() => null),
    getPageSections('projects').catch(() => ({})),
  ]);

  const initialProjects = (projectsRes as any)?.data
    ? JSON.parse(JSON.stringify((projectsRes as any).data))
    : [];

  return (
    <ProjectsContent
      initialProjects={initialProjects}
      initialSections={sections || {}}
    />
  );
}
