import type { Metadata } from 'next';
import BlogContent from '@/components/BlogContent';
import { getPageSections, getArticles, getPageSeo } from '@/lib/api';
import { generatePageMetadata } from '@/lib/seo';
import DynamicPageSeo from '@/components/DynamicPageSeo';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

type Props = {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  return generatePageMetadata('blog', props?.searchParams, {
    title_ar: 'النشرة الهندسية والأوراق الفنية | مقالات تدفق الهواء والتهوية | HEX',
    title_en: 'Engineering Bulletin & Technical Papers | HEX Industrial KSA',
    desc_ar: 'مقالات وأبحاث هندسية متخصصة في تدفق الهواء، ضوابط المياه، محاكاة CFD، والعزل الصوتي لأنظمة التهوية للمهندسين والمقاولين في المملكة العربية السعودية.',
    desc_en: 'Specialized engineering papers, CFD airflow simulation studies, acoustic attenuation guidelines, and SBC 501 compliance insights for Saudi consulting engineers and MEP practitioners.',
    route_path: '/blog',
    og_image: '/assets/blog-hero.webp',
  });
}

export default async function BlogPage() {
  const [sections, articlesRes, seo] = await Promise.all([
    getPageSections('blog').catch(() => ({})),
    getArticles().catch(() => null),
    getPageSeo('blog').catch(() => null),
  ]);

  const initialArticles = (articlesRes as any)?.data
    ? JSON.parse(JSON.stringify((articlesRes as any).data))
    : [];

  return (
    <>
      <DynamicPageSeo pageKey="blog" initialSeo={seo} />
      <BlogContent
        initialSections={sections || {}}
        initialArticles={initialArticles}
      />
    </>
  );
}
