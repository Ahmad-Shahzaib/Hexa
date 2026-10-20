'use client';

import { useState, useMemo, useTransition } from 'react';
import { useSearchParams } from 'next/navigation';
import { categories, products } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { useLanguage } from '@/context/LanguageContext';
import { CardSkeleton } from '@/components/ui/skeleton';
import { Loader2 } from 'lucide-react';

export default function Catalogue() {
  const { isArabic } = useLanguage();
  const [isPending, startTransition] = useTransition();
  const params = useSearchParams();
  const initial = params.get('category');
  const [category, setCategory] = useState(
    initial && categories.includes(initial) ? initial : 'All products'
  );
  const [query, setQuery] = useState('');

  const catMeta: Record<
    string,
    { ar: string; en: string; icon: string }
  > = {
    'All products': { ar: 'جميع المنتجات', en: 'All Products', icon: 'view_quilt' },
    'Water systems': { ar: 'أنظمة المياه', en: 'Water Systems', icon: 'water_drop' },
    'Internal ventilation': { ar: 'التهوية الداخلية', en: 'Internal Ventilation', icon: 'air' },
    'Kitchen ventilation': { ar: 'شفاطات المطابخ', en: 'Kitchen Ventilation', icon: 'skillet' },
    'Roof fans': { ar: 'مراوح الأسطح الصناعية', en: 'Roof Exhaust Fans', icon: 'cyclone' },
  };

  // Pre-calculate count for each category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { 'All products': products.length };
    categories.forEach((cat) => {
      if (cat !== 'All products') {
        counts[cat] = products.filter((p) => p.category === cat).length;
      }
    });
    return counts;
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return products.filter((p) => {
      const matchCat = category === 'All products' || p.category === category;
      if (!matchCat) return false;
      if (!q) return true;

      const haystack = [
        p.name,
        p.nameAr,
        p.intro,
        p.introAr,
        p.tag,
        p.category,
        ...(p.features || []),
        ...(p.featuresAr || []),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [category, query]);

  return (
    <div className="space-y-8">
      {/* Controls: Category Filter Pills + Search Box */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 p-2 sm:p-3 rounded-2xl bg-surface-container-low border border-surface-container-high/80 shadow-sm">
        {/* Horizontal Scrollable Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 px-1">
          {categories.map((c) => {
            const isActive = c === category;
            const meta = catMeta[c] || { ar: c, en: c, icon: 'category' };
            const count = categoryCounts[c] ?? 0;

            return (
              <button
                key={c}
                type="button"
                onClick={() => startTransition(() => setCategory(c))}
                aria-pressed={isActive}
                className={`shrink-0 inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-body-sm transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'bg-primary-container text-white font-bold shadow-[0_4px_16px_rgba(229,25,36,0.35)] scale-[1.02]'
                    : 'bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {isPending && isActive ? (
                  <Loader2 className="w-[17px] h-[17px] animate-spin text-white shrink-0" />
                ) : (
                  <span className="material-symbols-outlined text-[17px]">
                    {meta.icon}
                  </span>
                )}
                <span>{isArabic ? meta.ar : meta.en}</span>
                <span
                  className={`text-[10px] font-label-metric px-1.5 py-0.5 rounded-full font-bold ${
                    isActive
                      ? 'bg-white/25 text-white'
                      : 'bg-surface-container-highest text-tertiary'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input Box */}
        <div className="relative w-full lg:w-80 shrink-0">
          <input
            type="text"
            className="w-full ps-10 pe-9 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-xs sm:text-sm placeholder:text-tertiary border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
            placeholder={
              isArabic
                ? 'ابحث بالاسم، الموديل، المواصفات...'
                : 'Search by model, specs, keywords...'
            }
            value={query}
            onChange={(e) => {
              const val = e.target.value;
              startTransition(() => setQuery(val));
            }}
            aria-label={isArabic ? 'البحث في المنتجات' : 'Search products'}
          />
          <span className="material-symbols-outlined absolute top-1/2 -translate-y-1/2 start-3 text-tertiary text-[19px] pointer-events-none">
            search
          </span>
          {query && (
            <button
              type="button"
              onClick={() => startTransition(() => setQuery(''))}
              aria-label="Clear search"
              className="absolute top-1/2 -translate-y-1/2 end-2.5 w-5 h-5 rounded-full bg-surface-container-highest text-tertiary hover:text-on-surface flex items-center justify-center text-xs cursor-pointer"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* Results Header / Counter */}
      <div className="flex items-center justify-between px-1 text-xs sm:text-sm text-tertiary font-label-technical">
        <span>
          {isArabic
            ? `عرض ${filtered.length} من أصل ${products.length} نظام هندسي معتمد`
            : `Showing ${filtered.length} of ${products.length} certified engineering systems`}
        </span>
        {query && (
          <button
            type="button"
            onClick={() => {
              startTransition(() => {
                setQuery('');
                setCategory('All products');
              });
            }}
            className="text-primary hover:underline cursor-pointer flex items-center gap-1"
          >
            <span>{isArabic ? 'إعادة ضبط الفلاتر' : 'Reset filters'}</span>
            <span className="material-symbols-outlined text-sm">restart_alt</span>
          </button>
        )}
      </div>

      {/* Products Grid or Shadcn Card Skeletons */}
      {isPending ? (
        <CardSkeleton count={6} />
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-surface-container-low p-12 text-center border border-surface-container-high space-y-4">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-surface-container flex items-center justify-center text-tertiary">
            <span className="material-symbols-outlined text-4xl">search_off</span>
          </div>
          <div>
            <h3 className="font-headline-sm text-lg font-bold text-on-surface">
              {isArabic ? 'لم يتم العثور على نتائج' : 'No matching systems found'}
            </h3>
            <p className="font-body-sm text-tertiary text-sm mt-1 max-w-md mx-auto">
              {isArabic
                ? 'جرّب البحث بكلمات أخرى أو اختر فئة مختلفة من شريط التصنيفات أعلاه.'
                : 'Try searching with different keywords or select another category from the filter bar.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All products');
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary-container text-white font-body-sm text-sm font-bold shadow-md hover:bg-inverse-primary transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">view_quilt</span>
            <span>{isArabic ? 'عرض جميع المنتجات' : 'Show all products'}</span>
          </button>
        </div>
      )}
    </div>
  );
}
