'use client';

import { useState, useMemo, useTransition, useEffect } from 'react';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { mainCategories, products, type MainCategory, type SubCategory, type Product } from '@/data/products';
import ProductCard from '@/components/ProductCard';
import { asText } from '@/lib/text';
import { useLanguage } from '@/context/LanguageContext';
import { CardSkeleton } from '@/components/ui/skeleton';
import { Loader2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  fetchCategories,
  fetchProductsList,
  setListSelectedCategory,
  setListSelectedSubCategory,
  setListSearchQuery,
} from '@/redux/pages/products';

export default function Catalogue({
  initialCategories = [],
  initialProducts = [],
  initialCategorySlug,
}: {
  initialCategories?: any[];
  initialProducts?: any[];
  initialCategorySlug?: string;
}) {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Redux state
  const reduxCategories = useAppSelector((state) => state.productsCategories.items);
  const reduxProducts = useAppSelector((state) => state.productsList.items);

  // Read initial category from prop, path (/products/category/[slug]), or search params
  const categoryFromPath = pathname?.startsWith('/products/category/')
    ? decodeURIComponent(pathname.replace('/products/category/', '').split('/')[0].split('?')[0])
    : null;
  const initialCat = initialCategorySlug || categoryFromPath || searchParams.get('category') || 'all';
  const initialSub = searchParams.get('subcategory') || searchParams.get('sub') || 'all';

  const [activeMainCat, setActiveMainCat] = useState<string>(initialCat);
  const [activeSubCat, setActiveSubCat] = useState<string>(initialSub);
  const [query, setQuery] = useState('');

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProductsList(initialCat !== 'all' ? { category: initialCat } : undefined));
  }, [dispatch, initialCat]);

  // Sync state if pathname or searchParams change externally (e.g. browser back/forward or route change)
  useEffect(() => {
    const fromPath = pathname?.startsWith('/products/category/')
      ? decodeURIComponent(pathname.replace('/products/category/', '').split('/')[0].split('?')[0])
      : null;
    const cat = fromPath || searchParams.get('category') || (pathname === '/products' ? 'all' : initialCategorySlug || 'all');
    const sub = searchParams.get('subcategory') || searchParams.get('sub') || 'all';
    setActiveMainCat(cat);
    setActiveSubCat(sub);
  }, [pathname, searchParams, initialCategorySlug]);

  const handleSelectMainCat = (catId: string) => {
    dispatch(setListSelectedCategory(catId));
    dispatch(fetchProductsList(catId !== 'all' ? { category: catId } : undefined));
    startTransition(() => {
      setActiveMainCat(catId);
      setActiveSubCat('all');
      if (catId === 'all') {
        router.push('/products');
      } else {
        router.push(`/products/category/${encodeURIComponent(catId)}`);
      }
    });
  };

  const handleSelectSubCat = (subId: string) => {
    dispatch(setListSelectedSubCategory(subId));
    startTransition(() => {
      setActiveSubCat(subId);
      const params = new URLSearchParams(searchParams.toString());
      if (subId === 'all') {
        params.delete('subcategory');
        params.delete('sub');
      } else {
        params.set('sub', subId);
      }
      const newQuery = params.toString();
      const basePath = activeMainCat === 'all'
        ? '/products'
        : `/products/category/${encodeURIComponent(activeMainCat)}`;
      const newUrl = newQuery ? `${basePath}?${newQuery}` : basePath;
      window.history.replaceState(null, '', newUrl);
    });
  };

  const handleResetFilters = () => {
    dispatch(setListSelectedCategory('all'));
    dispatch(setListSelectedSubCategory('all'));
    dispatch(fetchProductsList());
    startTransition(() => {
      setActiveMainCat('all');
      setActiveSubCat('all');
      setQuery('');
      router.push('/products');
    });
  };

  // 1. Static products lookup map for enriching specs/models
  const staticMap = useMemo(() => {
    const map = new Map<string, Product>();
    products.forEach((p) => map.set(p.slug, p));
    return map;
  }, []);

  // 2. Combined products from Redux API + Server Initial + static fallback
  const rawProducts = reduxProducts && reduxProducts.length > 0 ? reduxProducts : initialProducts;

  const allProducts: Product[] = useMemo(() => {
    if (rawProducts && rawProducts.length > 0) {
      return rawProducts.map((p: any) => {
        const staticP = staticMap.get(p.slug);
        const categorySlug = p.category_slug || (p.mainCategory ? String(p.mainCategory) : 'all');
        const categoryName = p.category_name || (staticP ? (isArabic ? staticP.mainCategoryNameAr : staticP.mainCategoryNameEn) : '');

        const features = Array.isArray(p.features)
          ? p.features.map((f: any) => (typeof f === 'string' ? f : f?.item || String(f)))
          : (staticP?.features || []);
        const featuresAr = Array.isArray(p.features_ar)
          ? p.features_ar.map((f: any) => (typeof f === 'string' ? f : f?.item || String(f)))
          : (staticP?.featuresAr || features);

        return {
          ...staticP,
          ...p,
          id: p.id,
          slug: p.slug,
          name: asText(p.name_en) || asText(p.name) || staticP?.name || '',
          nameAr: asText(p.name_ar) || asText(p.name) || staticP?.nameAr || '',
          mainCategory: categorySlug as any,
          category: categoryName,
          category_slug: categorySlug,
          category_id: p.category_id,
          category_name: categoryName,
          mainCategoryNameAr: p.category_name_ar || p.category_name || staticP?.mainCategoryNameAr || '',
          mainCategoryNameEn: p.category_name_en || p.category_name || staticP?.mainCategoryNameEn || '',
          subcategory: p.subcategory || categorySlug,
          subcategoryNameAr: p.subcategoryNameAr || staticP?.subcategoryNameAr || p.category_name_ar || p.category_name || '',
          subcategoryNameEn: p.subcategoryNameEn || staticP?.subcategoryNameEn || p.category_name_en || p.category_name || '',
          tag: p.tag || staticP?.tag || 'HEX-CERTIFIED',
          image: p.image || staticP?.image || '/assets/hero.webp',
          gallery: Array.isArray(p.gallery) && p.gallery.length > 0 ? p.gallery : (staticP?.gallery || []),
          intro: asText(p.intro_en) || asText(p.intro) || staticP?.intro || '',
          introAr: asText(p.intro_ar) || asText(p.intro) || staticP?.introAr || '',
          description: asText(p.description_en) || asText(p.description) || staticP?.description || '',
          descriptionAr: asText(p.description_ar) || asText(p.description) || staticP?.descriptionAr || '',
          features,
          featuresAr,
          models: (Array.isArray(p.models) && p.models.length > 0)
            ? p.models
            : (Array.isArray(staticP?.models) ? staticP.models : []),
          specs: Array.isArray(p.specs)
            ? p.specs
            : (p.specs && typeof p.specs === 'object'
                ? Object.entries(p.specs).map(([label, value]) => ({
                    label,
                    labelAr: label,
                    value: String(value),
                    valueAr: String(value),
                  }))
                : (Array.isArray(staticP?.specs) ? staticP.specs : [])),
        };
      });
    }
    return products;
  }, [rawProducts, staticMap, isArabic]);

  // 3. Dynamic categories list from Redux API + Server Initial + fallback
  const rawCategories = reduxCategories && reduxCategories.length > 0 ? reduxCategories : initialCategories;

  const allCategories = useMemo(() => {
    if (rawCategories && rawCategories.length > 0) {
      return rawCategories.map((c: any) => {
        const catId = c.slug || String(c.id);
        const matchingStatic = mainCategories.find(
          (mc) => mc.id === catId || mc.id === c.slug || mc.nameAr === c.name || mc.nameEn === c.name
        );
        return {
          id: catId,
          slug: c.slug || String(c.id),
          nameAr: c.name_ar || c.name || '',
          nameEn: c.name_en || c.name || '',
          taglineAr: matchingStatic?.taglineAr || 'أنظمة وحلول هندسية متطورة معتمدة',
          taglineEn: matchingStatic?.taglineEn || 'Certified Industrial Equipment',
          icon: c.icon && !c.icon.includes(' ') && c.icon.length < 25 ? c.icon : (matchingStatic?.icon || 'category'),
          // Sub-categories come from the CMS; the built-in list is only a fallback
          subcategories: (Array.isArray(c.subcategories) && c.subcategories.length > 0) ? c.subcategories : (matchingStatic?.subcategories || []),
          products_count: c.products_count,
        };
      });
    }
    return mainCategories.map((mc) => ({
      id: mc.id,
      slug: mc.id,
      nameAr: mc.nameAr,
      nameEn: mc.nameEn,
      taglineAr: mc.taglineAr,
      taglineEn: mc.taglineEn,
      icon: mc.icon,
      subcategories: mc.subcategories,
      products_count: undefined,
    }));
  }, [rawCategories]);

  // Get active main category object if selected
  const currentMainCatObj = useMemo(() => {
    return allCategories.find((c) => c.id === activeMainCat || c.slug === activeMainCat);
  }, [allCategories, activeMainCat]);

  // Available subcategories for the active selection
  const availableSubcategories: SubCategory[] = useMemo(() => {
    if (currentMainCatObj && currentMainCatObj.subcategories?.length > 0) {
      return currentMainCatObj.subcategories;
    }
    if (activeMainCat === 'all') {
      return allCategories.flatMap((c) => c.subcategories || []);
    }
    return [];
  }, [currentMainCatObj, activeMainCat, allCategories]);

  // Product counts per main category
  const mainCatCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allProducts.length };
    allCategories.forEach((mc) => {
      const cId = mc.id;
      counts[cId] = allProducts.filter((p: any) => {
        return (
          p.category_slug === cId ||
          p.mainCategory === cId ||
          String(p.category_id) === cId ||
          String(p.category_slug) === String(mc.slug)
        );
      }).length;
    });
    return counts;
  }, [allCategories, allProducts]);

  // Product counts per subcategory
  const subCatCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    allProducts.forEach((p: any) => {
      if (p.subcategory) {
        counts[p.subcategory] = (counts[p.subcategory] || 0) + 1;
      }
    });
    return counts;
  }, [allProducts]);

  // Filtered products calculation
  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();

    return allProducts.filter((p: any) => {
      // Main Category Match
      if (activeMainCat !== 'all') {
        const matchCat =
          p.category_slug === activeMainCat ||
          p.mainCategory === activeMainCat ||
          String(p.category_id) === activeMainCat ||
          String(p.category_slug) === activeMainCat;
        if (!matchCat) return false;
      }

      // Subcategory Match
      if (activeSubCat !== 'all') {
        const matchSub =
          p.subcategory === activeSubCat ||
          p.category_slug === activeSubCat;
        if (!matchSub) return false;
      }

      // Query Search Match
      if (!q) return true;

      // Check models if present
      const modelKeywords = Array.isArray(p.models)
        ? p.models
            .map((m: any) => `${m?.modelCode || ''} ${m?.name || ''} ${m?.nameAr || ''} ${m?.capacity || ''}`)
            .join(' ')
        : (p.models && typeof p.models === 'object'
            ? Object.values(p.models)
                .map((m: any) => typeof m === 'object' ? `${m?.modelCode || ''} ${m?.name || ''} ${m?.capacity || ''}` : String(m))
                .join(' ')
            : '');

      // Check specs if present
      const specsKeywords = Array.isArray(p.specs)
        ? p.specs
            .map((s: any) => `${s?.label || ''} ${s?.value || ''} ${s?.labelAr || ''} ${s?.valueAr || ''}`)
            .join(' ')
        : (p.specs && typeof p.specs === 'object'
            ? Object.entries(p.specs).map(([k, v]) => `${k} ${String(v)}`).join(' ')
            : '');

      const haystack = [
        p.name,
        p.nameAr,
        p.intro,
        p.introAr,
        p.tag,
        p.category,
        p.category_name,
        p.category_slug,
        p.mainCategoryNameAr,
        p.mainCategoryNameEn,
        p.subcategoryNameAr,
        p.subcategoryNameEn,
        ...(Array.isArray(p.features) ? p.features : []),
        ...(Array.isArray(p.featuresAr) ? p.featuresAr : []),
        modelKeywords,
        specsKeywords,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [allProducts, activeMainCat, activeSubCat, query]);

  return (
    <div className="space-y-8">
      {/* 1. LEVEL 1: Exactly 3 Main Categories + "All Products" */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-label-technical text-xs uppercase tracking-wider text-primary font-bold">
              {isArabic ? 'المستوى 1 — الفئات الرئيسية' : 'Level 1 — Main Categories'}
            </span>
            <h2 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface mt-0.5">
              {isArabic ? 'اختر تصنيف الأنظمة' : 'Select Systems Category'}
            </h2>
          </div>

          {/* Quick Search on Top Desktop */}
          <div className="relative w-72 sm:w-80 hidden md:block">
            <input
              type="text"
              className="w-full ps-10 pe-9 py-2.5 rounded-xl bg-surface-container-low text-on-surface font-body-sm text-xs sm:text-sm placeholder:text-tertiary border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all shadow-sm"
              placeholder={
                isArabic
                  ? 'ابحث بالموديل (AHS90, KH9074)، الاسم...'
                  : 'Search by model (AHS90, KH9074), name...'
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

        {/* 3 Main Categories Large Interactive Cards/Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* 'All Products' Card */}
          <button
            type="button"
            onClick={() => handleSelectMainCat('all')}
            className={`p-4 rounded-2xl text-start transition-all cursor-pointer relative overflow-hidden border flex flex-col justify-between ${
              activeMainCat === 'all'
                ? 'bg-primary-container text-white border-primary shadow-[0_8px_24px_rgba(229,25,36,0.28)] ring-2 ring-primary/30'
                : 'bg-surface-container-low hover:bg-surface-container border-surface-container-high/80 text-on-surface'
            }`}
          >
            <div className="flex items-center justify-between w-full mb-3">
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  activeMainCat === 'all'
                    ? 'bg-white/20 text-white'
                    : 'bg-surface-container text-primary'
                }`}
              >
                <span className="material-symbols-outlined text-2xl">grid_view</span>
              </span>
              <span
                className={`font-label-metric text-xs px-2.5 py-0.5 rounded-full font-bold ${
                  activeMainCat === 'all'
                    ? 'bg-white/25 text-white'
                    : 'bg-surface-container-highest text-tertiary'
                }`}
              >
                {mainCatCounts.all} {isArabic ? 'نظام' : 'Systems'}
              </span>
            </div>
            <div>
              <span className="block font-headline-sm text-base font-bold">
                {isArabic ? 'جميع المنتجات والأنظمة' : 'All Products & Systems'}
              </span>
              <span
                className={`block font-body-sm text-xs mt-1 line-clamp-1 ${
                  activeMainCat === 'all' ? 'text-white/80' : 'text-tertiary'
                }`}
              >
                {isArabic ? 'تصفح الكتالوج الشامل لجميع حلول HEX' : 'Explore all certified HEX solutions'}
              </span>
            </div>
          </button>

          {/* Main Categories Dynamic Cards */}
          {allCategories.map((mc) => {
            const isActive = activeMainCat === mc.id || activeMainCat === mc.slug;
            const count = mainCatCounts[mc.id] || 0;

            return (
              <button
                key={mc.id}
                type="button"
                onClick={() => handleSelectMainCat(mc.id)}
                className={`p-4 rounded-2xl text-start transition-all cursor-pointer relative overflow-hidden border flex flex-col justify-between ${
                  isActive
                    ? 'bg-primary-container text-white border-primary shadow-[0_8px_24px_rgba(229,25,36,0.28)] ring-2 ring-primary/30'
                    : 'bg-surface-container-low hover:bg-surface-container border-surface-container-high/80 text-on-surface'
                }`}
              >
                <div className="flex items-center justify-between w-full mb-3">
                  <span
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-surface-container text-primary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-2xl">{mc.icon}</span>
                  </span>
                  <span
                    className={`font-label-metric text-xs px-2.5 py-0.5 rounded-full font-bold ${
                      isActive
                        ? 'bg-white/25 text-white'
                        : 'bg-surface-container-highest text-tertiary'
                    }`}
                  >
                    {count} {isArabic ? 'منتجات' : 'Products'}
                  </span>
                </div>
                <div>
                  <span className="block font-headline-sm text-base font-bold">
                    {isArabic ? mc.nameAr : mc.nameEn}
                  </span>
                  <span
                    className={`block font-body-sm text-xs mt-1 line-clamp-1 ${
                      isActive ? 'text-white/80' : 'text-tertiary'
                    }`}
                  >
                    {isArabic ? mc.taglineAr : mc.taglineEn}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Mobile Search Input (Visible only on small screens) */}
      <div className="relative w-full block md:hidden">
        <input
          type="text"
          className="w-full ps-11 pe-10 py-3 min-h-[46px] rounded-xl bg-surface-container-low text-on-surface font-body-sm text-sm placeholder:text-tertiary border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all shadow-sm"
          placeholder={
            isArabic
              ? 'ابحث بالموديل (AHS90, KH9074)، الاسم...'
              : 'Search by model (AHS90, KH9074), name...'
          }
          value={query}
          onChange={(e) => {
            const val = e.target.value;
            startTransition(() => setQuery(val));
          }}
          aria-label={isArabic ? 'البحث في المنتجات' : 'Search products'}
        />
        <span className="material-symbols-outlined absolute top-1/2 -translate-y-1/2 start-3.5 text-tertiary text-[20px] pointer-events-none">
          search
        </span>
        {query && (
          <button
            type="button"
            onClick={() => startTransition(() => setQuery(''))}
            aria-label="Clear search"
            className="absolute top-1/2 -translate-y-1/2 end-2.5 w-7 h-7 rounded-full bg-surface-container-highest text-tertiary hover:text-on-surface flex items-center justify-center text-xs cursor-pointer active:scale-95"
          >
            ✕
          </button>
        )}
      </div>

      {/* 3. LEVEL 2: Subcategories Bar (Only rendered when subcategories exist) */}
      {availableSubcategories.length > 0 && (
        <div className="p-3 sm:p-4 rounded-2xl bg-surface-container-low/90 backdrop-blur-md border border-surface-container-high/80 space-y-3 shadow-sm">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <span className="font-label-technical text-xs font-bold text-secondary uppercase tracking-wider">
                {isArabic ? 'المستوى 2 — الفئات الفرعية التخصصية' : 'Level 2 — Specialized Subcategories'}
              </span>
              {currentMainCatObj && (
                <span className="hidden sm:inline-block font-label-technical text-xs text-tertiary">
                  ({isArabic ? currentMainCatObj.nameAr : currentMainCatObj.nameEn})
                </span>
              )}
            </div>
            {activeSubCat !== 'all' && (
              <button
                type="button"
                onClick={() => handleSelectSubCat('all')}
                className="text-primary hover:underline text-xs font-bold cursor-pointer flex items-center gap-1 min-h-[36px]"
              >
                <span>{isArabic ? 'عرض كل الفئات الفرعية' : 'Show All Subcategories'}</span>
              </button>
            )}
          </div>

          {/* Scrollable Subcategory Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 touch-pan-x">
            {/* 'All in category' Pill */}
            <button
              type="button"
              onClick={() => handleSelectSubCat('all')}
              className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-body-sm transition-all cursor-pointer whitespace-nowrap border ${
                activeSubCat === 'all'
                  ? 'bg-secondary text-white font-bold border-secondary shadow-md scale-[1.02]'
                  : 'bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high border-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">apps</span>
              <span>
                {isArabic
                  ? currentMainCatObj
                    ? `كل أنظمة ${currentMainCatObj.nameAr}`
                    : 'كل الفئات الفرعية'
                  : currentMainCatObj
                  ? `All ${currentMainCatObj.nameEn}`
                  : 'All Subcategories'}
              </span>
              <span
                className={`text-[10px] font-label-metric px-1.5 py-0.5 rounded-full font-bold ${
                  activeSubCat === 'all'
                    ? 'bg-white/25 text-white'
                    : 'bg-surface-container-highest text-tertiary'
                }`}
              >
                {currentMainCatObj ? mainCatCounts[currentMainCatObj.id] : allProducts.length}
              </span>
            </button>

            {/* Subcategory Pills */}
            {availableSubcategories.map((sc) => {
              const isSubActive = activeSubCat === sc.id;
              const count = subCatCounts[sc.id] || 0;

              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => handleSelectSubCat(sc.id)}
                  className={`shrink-0 inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-body-sm transition-all cursor-pointer whitespace-nowrap border ${
                    isSubActive
                      ? 'bg-secondary text-white font-bold border-secondary shadow-md scale-[1.02]'
                      : 'bg-surface-container text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high border-surface-container-high'
                  }`}
                >
                  <span className="material-symbols-outlined text-[16px]">{sc.icon}</span>
                  <span>{isArabic ? sc.nameAr : sc.nameEn}</span>
                  <span
                    className={`text-[10px] font-label-metric px-1.5 py-0.5 rounded-full font-bold ${
                      isSubActive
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
        </div>
      )}

      {/* 4. Active Filters Indicator & Counter */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-xs sm:text-sm text-tertiary font-label-technical">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span>
            {isArabic
              ? `عرض ${filtered.length} من أصل ${allProducts.length} نظام وموديل هندسي معتمد`
              : `Showing ${filtered.length} of ${allProducts.length} certified systems & variants`}
          </span>
        </div>

        {(activeMainCat !== 'all' || activeSubCat !== 'all' || query) && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-primary hover:underline cursor-pointer flex items-center gap-1.5 font-bold"
          >
            <span>{isArabic ? 'إعادة ضبط كل الفلاتر' : 'Reset all filters'}</span>
            <span className="material-symbols-outlined text-sm">restart_alt</span>
          </button>
        )}
      </div>

      {/* 5. Products Grid or Skeletons */}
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
              {isArabic ? 'لم يتم العثور على أنظمة مطابقة' : 'No matching systems found'}
            </h3>
            <p className="font-body-sm text-tertiary text-sm mt-1 max-w-md mx-auto">
              {isArabic
                ? 'جرّب البحث بكلمات أخرى أو اختر فئة مختلفة من شريط الفئات الرئيسية أعلاه.'
                : 'Try searching with different keywords or select another category from the filters above.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetFilters}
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
