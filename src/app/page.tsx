import ArabicHome from '@/components/ArabicHome';
import EnglishHome from '@/components/EnglishHome';

export default function Home() {
  return (
    <>
      <div className="ar-layout-only">
        <ArabicHome />
      </div>
      <div className="en-layout-only">
        <EnglishHome />
      </div>
    </>
  );
}
