import type { Metadata } from 'next';
import { getRequestLang } from '@/lib/serverLang';

export async function generateMetadata(): Promise<Metadata> {
  const isEn = (await getRequestLang()) === 'en';

  return {
    title: isEn ? 'Customer Login' : 'تسجيل دخول العملاء',
    robots: { index: false, follow: true },
  };
}

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
