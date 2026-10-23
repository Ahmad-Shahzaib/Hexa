import type { Metadata } from 'next';
import BlogContent from '@/components/BlogContent';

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

export default function BlogPage() {
  return <BlogContent />;
}
