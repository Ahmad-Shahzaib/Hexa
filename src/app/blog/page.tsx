import type { Metadata } from 'next';
import BlogContent from '@/components/BlogContent';
import { getPageSections, getArticles } from '@/lib/api';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'النشرة الهندسية والمقالات | Engineering Bulletin | HEX Industrial KSA',
  description:
    'مقالات وأبحاث هندسية متخصصة في تدفق الهواء، ضوابط المياه، وأنظمة التهوية للمهندسين والمقاولين في المملكة العربية السعودية.',
  openGraph: {
    title: 'النشرة الهندسية والمقالات | Engineering Bulletin | HEX Industrial KSA',
    description:
      'مقالات وأبحاث هندسية متخصصة في تدفق الهواء، ضوابط المياه، وأنظمة التهوية للمهندسين والمقاولين.',
    images: ['/assets/blog-hero.webp'],
  },
};

export default async function BlogPage() {
  const [sections, articlesRes] = await Promise.all([
    getPageSections('blog').catch(() => ({})),
    getArticles().catch(() => null),
  ]);

  const initialArticles = (articlesRes as any)?.data
    ? JSON.parse(JSON.stringify((articlesRes as any).data))
    : [];

  return (
    <BlogContent
      initialSections={sections || {}}
      initialArticles={initialArticles}
    />
  );
}
