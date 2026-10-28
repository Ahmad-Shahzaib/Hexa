import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="w-full min-h-[65vh] flex flex-col items-center justify-center text-center px-4 py-16">
      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-primary/10 text-primary mb-6">
        <span className="material-symbols-outlined text-4xl">search_off</span>
      </div>
      <h1 className="font-headline-lg text-2xl sm:text-3xl font-bold text-on-surface mb-3">
        الصفحة غير موجودة | Page Not Found
      </h1>
      <p className="font-body-md text-tertiary max-w-md mb-8">
        عذراً، لم يتم العثور على المنتج أو الصفحة المطلوبة. يمكنك تصفح كتالوج المنتجات أو العودة للصفحة الرئيسية.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/products"
          className="px-6 py-3 rounded-full bg-primary text-white font-body-sm text-sm font-bold shadow-md hover:shadow-lg transition-all"
        >
          تصفح كتالوج المنتجات
        </Link>
        <Link
          href="/"
          className="px-6 py-3 rounded-full bg-surface-container-high hover:bg-surface-bright text-on-surface font-body-sm text-sm font-semibold transition-all"
        >
          العودة للرئيسية
        </Link>
      </div>
    </section>
  );
}
