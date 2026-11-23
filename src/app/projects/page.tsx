import type { Metadata } from 'next';
import ProjectsContent from '@/components/ProjectsContent';
import { getProjects, getPageSections, getPageSeo } from '@/lib/api';
import { generatePageMetadata } from '@/lib/seo';
import DynamicPageSeo from '@/components/DynamicPageSeo';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

type Props = {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  return generatePageMetadata('projects', props?.searchParams, {
    title_ar: 'المشاريع والاعتمادات الهندسية الكبرى | HEX للصناعات الدولية بالمملكة',
    title_en: 'Major Engineering Projects & Accreditations | HEX Industrial KSA',
    desc_ar: 'مشاريع HEX الكبرى في المملكة العربية السعودية: قطاعات سكنية فاخرة، مجمعات تجارية، منشآت صحية وصناعية وبنية تحتية معتمدة وفق كود البناء السعودي SBC 501.',
    desc_en: 'Explore HEX flagship landmarks across Saudi Arabia: luxury residential towers, commercial complexes, healthcare facilities, and mega developments certified under SBC 501 and consultant approvals.',
    route_path: '/projects',
    og_image: '/assets/about-robotics.webp',
  });
}

export default async function ProjectsPage() {
  const [projectsRes, sections, seo] = await Promise.all([
    getProjects().catch(() => null),
    getPageSections('projects').catch(() => ({})),
    getPageSeo('projects').catch(() => null),
  ]);

  const initialProjects = (projectsRes as any)?.data
    ? JSON.parse(JSON.stringify((projectsRes as any).data))
    : [];

  return (
    <>
      <DynamicPageSeo pageKey="projects" initialSeo={seo} />
      <ProjectsContent
        initialProjects={initialProjects}
        initialSections={sections || {}}
      />
    </>
  );
}
