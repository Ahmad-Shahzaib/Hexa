'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { getApiBaseUrl, resolveMediaUrl } from '@/lib/api';
import { asText } from '@/lib/text';
import { clearCompare, toggleCompare, useCompareList } from '@/lib/compareList';
import AddToQuoteButton from '@/components/AddToQuoteButton';

type Spec = { label: string; value: string; labelAr?: string; valueAr?: string };

export default function CompareContent() {
  const { isArabic } = useLanguage();
  const t = (ar: string, en: string) => (isArabic ? ar : en);
  const picked = useCompareList();
  // slug -> product from the CMS; null = no longer available
  const [loaded, setLoaded] = useState<Record<string, any>>({});
  const [models, setModels] = useState<Record<string, number>>({});

  useEffect(() => {
    picked
      .filter((i) => !(i.slug in loaded))
      .forEach(async (i) => {
        let product: any = null;
        try {
          const res = await fetch(`${getApiBaseUrl()}/products/${encodeURIComponent(i.slug)}`, { headers: { Accept: 'application/json' } });
          if (res.ok) product = (await res.json()).data || null;
        } catch {
          // shown as unavailable below
        }
        setLoaded((all) => ({ ...all, [i.slug]: product }));
      });
  }, [picked, loaded]);

  const columns = picked.map((i) => {
    const p = loaded[i.slug];
    const list: any[] = Array.isArray(p?.models) ? p.models : [];
    const model = list[models[i.slug] ?? 0] || null;
    const specs: Spec[] = [...(Array.isArray(p?.specs) ? p.specs : []), ...(Array.isArray(model?.specs) ? model.specs : [])];
    return {
      item: i,
      p,
      list,
      model,
      specs,
      name: (isArabic ? asText(p?.name_ar) || asText(i.nameAr) : asText(p?.name_en)) || asText(i.name),
      features: ((isArabic ? p?.features_ar : p?.features_en) || p?.features || []).map((f: any) => asText(f?.item ?? f)).filter(Boolean) as string[],
    };
  });

  // One row per specification name found on any of the products
  const labels = new Map<string, string>();
  columns.forEach((c) => c.specs.forEach((s) => s.label && labels.set(s.label.trim().toLowerCase(), (isArabic ? s.labelAr : s.label) || s.label)));

  const specValue = (specs: Spec[], key: string) => {
    const found = specs.find((s) => s.label.trim().toLowerCase() === key);
    return found ? (isArabic ? found.valueAr : found.value) || found.value : '—';
  };

  const cell = 'p-3 align-top border-b border-surface-container-high min-w-[200px] text-sm text-on-surface';
  const head = 'p-3 align-top border-b border-surface-container-high text-start text-xs font-bold text-secondary w-[160px] min-w-[120px]';

  const row = (title: string, render: (c: (typeof columns)[number]) => React.ReactNode) => (
    <tr key={title}>
      <th scope="row" className={head}>{title}</th>
      {columns.map((c) => (
        <td key={c.item.slug} className={cell}>{render(c)}</td>
      ))}
    </tr>
  );

  return (
    <main className="w-full bg-surface min-h-[60vh]" dir={isArabic ? 'rtl' : 'ltr'}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">{t('مقارنة المنتجات', 'Compare products')}</h1>
          {picked.length > 0 && (
            <button type="button" onClick={clearCompare} className="text-sm font-semibold text-primary hover:underline cursor-pointer">
              {t('مسح القائمة', 'Clear list')}
            </button>
          )}
        </div>

        {picked.length < 2 && (
          <p className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high text-sm text-on-surface">
            {t('اختر منتجين على الأقل بزر "قارن" لعرضهما جنباً إلى جنب.', 'Choose at least two products with the "Compare" button to see them side by side.')}{' '}
            <Link href="/products" className="text-primary font-bold hover:underline">{t('تصفح المنتجات', 'Browse products')}</Link>
          </p>
        )}

        {picked.length > 0 && (
          <div className="overflow-x-auto rounded-2xl bg-surface-container-low border border-surface-container-high">
            <table className="w-full border-collapse" data-compare-table>
              <thead>
                <tr>
                  <th className={head} />
                  {columns.map((c) => (
                    <th key={c.item.slug} className={`${cell} text-start font-normal`}>
                      <div className="space-y-2">
                        <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high">
                          {c.p?.image && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={resolveMediaUrl(c.p.image)} alt={c.name} className="w-full h-full object-cover" />
                          )}
                        </div>
                        <Link href={`/products/${c.item.slug}`} className="block font-bold hover:text-primary">{c.name}</Link>
                        <button type="button" onClick={() => toggleCompare(c.item)} className="text-xs text-primary hover:underline cursor-pointer">
                          {t('إزالة', 'Remove')}
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {row(t('الحالة', 'Status'), (c) =>
                  c.item.slug in loaded ? (c.p ? t('متوفر', 'Available') : t('لم يعد متوفراً', 'No longer available')) : t('جاري التحميل...', 'Loading...'),
                )}
                {row(t('الفئة', 'Category'), (c) => (isArabic ? c.p?.category_name_ar : c.p?.category_name_en) || '—')}
                {row(t('نبذة', 'Summary'), (c) => asText(isArabic ? c.p?.intro_ar : c.p?.intro_en) || asText(c.p?.intro) || '—')}
                {row(t('الموديل', 'Model'), (c) =>
                  c.list.length === 0 ? '—' : (
                    <select
                      aria-label={t('اختر الموديل', 'Choose model')}
                      value={models[c.item.slug] ?? 0}
                      onChange={(e) => setModels((all) => ({ ...all, [c.item.slug]: Number(e.target.value) }))}
                      className="w-full px-2 py-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-sm"
                    >
                      {c.list.map((m, index) => (
                        <option key={index} value={index}>{m.modelCode || asText(m.name)}</option>
                      ))}
                    </select>
                  ),
                )}
                {columns.some((c) => c.model?.capacity) && row(t('السعة', 'Capacity'), (c) => c.model?.capacity || '—')}
                {[...labels.entries()].map(([key, title]) => row(title, (c) => specValue(c.specs, key)))}
                {columns.some((c) => c.features.length > 0) &&
                  row(t('المزايا', 'Features'), (c) =>
                    c.features.length === 0 ? '—' : (
                      <ul className="list-disc ps-4 space-y-1">
                        {c.features.map((f, index) => <li key={index}>{f}</li>)}
                      </ul>
                    ),
                  )}
                {row(t('طلب السعر', 'Quote'), (c) =>
                  c.p ? (
                    <AddToQuoteButton item={{ slug: c.item.slug, name: c.p.name_en || c.item.name, nameAr: c.p.name_ar || c.item.nameAr, model: c.model?.modelCode, image: c.p.image }} />
                  ) : '—',
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  );
}
