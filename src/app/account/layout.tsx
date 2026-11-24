import type { Metadata } from 'next';
import { getRequestLang } from '@/lib/serverLang';

export async function generateMetadata(): Promise<Metadata> {
  const isEn = (await getRequestLang()) === 'en';

  return {
    title: isEn ? 'My Account' : 'حسابي',
    robots: { index: false, follow: false }, // a private page: keep it out of search engines
  };
}

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return children;
}
