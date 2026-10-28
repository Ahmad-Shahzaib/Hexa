import ArabicHome from '@/components/ArabicHome';
import EnglishHome from '@/components/EnglishHome';
import { getPageSections } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const sections = await getPageSections('home');

  return (
    <>
      <div className="ar-layout-only">
        <ArabicHome initialSections={sections} />
      </div>
      <div className="en-layout-only">
        <EnglishHome initialSections={sections} />
      </div>
    </>
  );
}
