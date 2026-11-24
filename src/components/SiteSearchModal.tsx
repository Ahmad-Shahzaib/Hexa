'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { isDirectImage } from '@/lib/imageHosts';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import {
  SearchResultType,
  SiteSearchResponse,
  SiteSearchResultItem,
  searchSiteContent,
} from '@/lib/api';

interface SiteSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TYPE_META: Record<
  SearchResultType,
  { icon: string; ar: string; en: string }
> = {
  product: { icon: 'inventory_2', ar: 'المنتجات', en: 'Products' },
  category: { icon: 'category', ar: 'التصنيفات', en: 'Categories' },
  article: { icon: 'article', ar: 'النشرة الهندسية', en: 'Bulletin' },
  project: { icon: 'apartment', ar: 'المشاريع', en: 'Projects' },
  page: { icon: 'web', ar: 'صفحات الموقع', en: 'Pages' },
};

const QUICK_TERMS = [
  { ar: 'شفاطات المطابخ', en: 'Kitchen Hoods' },
  { ar: 'مراوح الأسطح', en: 'Roof Fans' },
  { ar: 'حاسبة CFM', en: 'CFM' },
  { ar: 'SBC 501', en: 'SBC 501' },
  { ar: 'موزع معتمد', en: 'Distributor' },
];

export default function SiteSearchModal({ isOpen, onClose }: SiteSearchModalProps) {
  const { isArabic } = useLanguage();
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const [query, setQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'all' | SearchResultType>('all');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData] = useState<SiteSearchResponse | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 60);
    return () => clearTimeout(t);
  }, [isOpen]);

  const filteredItems: SiteSearchResultItem[] = useMemo(() => {
    if (!data) return [];
    if (activeFilter === 'all') return data.results;
    return data.results.filter((item) => item.type === activeFilter);
  }, [data, activeFilter]);

  const visibleItems = useMemo(() => filteredItems.slice(0, 12), [filteredItems]);

  useEffect(() => {
    setSelectedIndex(-1);
  }, [query, activeFilter, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setData(null);
      setIsLoading(false);
      return;
    }

    const controller = new AbortController();
    setIsLoading(true);
    const timer = setTimeout(async () => {
      try {
        const res = await searchSiteContent(trimmed, 16, controller.signal);
        if (!controller.signal.aborted) {
          setData(res);
        }
      } catch {
        // searchSiteContent falls back cleanly; only ensure loading state ends cleanly
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, 160);

    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [query, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }
      if (e.key === 'ArrowDown' && visibleItems.length > 0) {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % visibleItems.length);
      } else if (e.key === 'ArrowUp' && visibleItems.length > 0) {
        e.preventDefault();
        setSelectedIndex((prev) => (prev <= 0 ? visibleItems.length - 1 : prev - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, visibleItems.length]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedIndex >= 0 && visibleItems[selectedIndex]) {
      const selected = visibleItems[selectedIndex];
      onClose();
      router.push(selected.url);
      return;
    }
    const trimmed = query.trim();
    if (!trimmed) return;
    onClose();
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={isArabic ? 'البحث في موقع HEX' : 'Search HEX Site'}
      className="fixed inset-0 z-[100] flex items-start justify-center px-3 sm:px-6 pt-12 sm:pt-20 pb-6"
    >
      {/* Frosted Backdrop */}
      <div
        className="fixed inset-0 bg-slate-950/65 dark:bg-black/75 backdrop-blur-md transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Command Palette Container */}
      <div className="relative z-10 w-full max-w-3xl rounded-2xl sm:rounded-3xl bg-surface-container-lowest border border-outline/40 shadow-[0_28px_80px_-14px_rgba(15,23,42,0.45)] dark:shadow-[0_28px_80px_-14px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col max-h-[84vh]">
        {/* Search Input Header */}
        <form
          onSubmit={handleSubmit}
          className="p-3 sm:p-4 border-b border-outline/30 bg-surface-container/70"
        >
          <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl bg-surface-container-lowest border border-outline/50 shadow-sm transition-all focus-within:border-primary/70 focus-within:ring-2 focus-within:ring-primary/20">
            <span className={`material-symbols-outlined text-primary text-[21px] shrink-0 ${isLoading ? 'animate-spin' : ''}`}>
              {isLoading ? 'progress_activity' : 'search'}
            </span>
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveFilter('all');
              }}
              placeholder={
                isArabic
                  ? 'ابحث عن منتج، موديل، مقال هندسي، أو حاسبة CFM...'
                  : 'Search products, model codes, articles, or CFM calculator...'
              }
              className="flex-1 bg-transparent border-0 text-on-surface placeholder:text-on-surface-variant/65 text-sm sm:text-base font-medium focus:outline-none focus-visible:outline-none focus:ring-0 appearance-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden min-w-0"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label={isArabic ? 'مسح البحث' : 'Clear search'}
                className="w-7 h-7 rounded-full bg-surface-container hover:bg-surface-container-high flex items-center justify-center text-tertiary hover:text-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-[16px]">close</span>
              </button>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg sm:rounded-xl bg-primary-container text-on-primary-container hover:bg-inverse-primary hover:text-white text-xs font-bold shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0 cursor-pointer"
            >
              <span>{isArabic ? 'بحث' : 'Search'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label={isArabic ? 'إغلاق' : 'Close'}
              className="hidden sm:inline-flex items-center justify-center px-2 py-1 rounded-lg bg-surface-container hover:bg-surface-container-high border border-outline-variant/40 text-[10px] font-mono font-bold text-tertiary hover:text-on-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer shrink-0"
            >
              ESC
            </button>
          </div>
        </form>

        {/* Filter Tabs (when results exist) */}
        {data && data.total > 0 && (
          <div className="flex items-center gap-1.5 px-3.5 sm:px-5 py-2.5 border-b border-surface-container-high/70 overflow-x-auto bg-surface-container-lowest/90">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {isArabic ? `الكل (${data.total})` : `All (${data.total})`}
            </button>
            {(Object.keys(TYPE_META) as SearchResultType[]).map((type) => {
              const count =
                type === 'product'
                  ? data.counts.products
                  : type === 'category'
                    ? data.counts.categories
                    : type === 'article'
                      ? data.counts.articles
                      : type === 'project'
                        ? data.counts.projects
                        : data.counts.pages;
              if (!count) return null;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setActiveFilter(type)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                    activeFilter === type
                      ? 'bg-primary text-white shadow-sm'
                      : 'bg-surface-container hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  <span className="material-symbols-outlined text-[14px]">
                    {TYPE_META[type].icon}
                  </span>
                  <span>
                    {isArabic ? TYPE_META[type].ar : TYPE_META[type].en} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-4">
          {!query.trim() ? (
            <div className="space-y-5 py-1">
              <div className="space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-tertiary flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[15px] text-primary">bolt</span>
                  <span>{isArabic ? 'عمليات بحث مقترحة' : 'Popular Searches'}</span>
                </p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_TERMS.map((term, i) => {
                    const label = isArabic ? term.ar : term.en;
                    return (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setQuery(label)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container hover:bg-primary/10 hover:text-primary border border-outline-variant/40 hover:border-primary/40 text-xs font-semibold text-on-surface transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[14px] text-secondary">
                          trending_up
                        </span>
                        <span>{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2.5 pt-3 border-t border-surface-container-high/60">
                <p className="text-[11px] font-bold uppercase tracking-wider text-tertiary">
                  {isArabic ? 'وصول سريع لأقسام الموقع' : 'Quick Destinations'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <Link
                    href="/products"
                    onClick={onClose}
                    className="p-3 rounded-2xl bg-surface-container/65 hover:bg-surface-container border border-outline/40 hover:border-primary/45 flex items-center gap-3 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">inventory_2</span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-on-surface group-hover:text-primary transition-colors">
                        {isArabic ? 'كتالوج المنتجات' : 'Products Catalogue'}
                      </div>
                      <div className="text-[11px] text-on-surface-variant truncate">
                        {isArabic ? 'المراوح، الشفاطات، وأنظمة المياه' : 'Ventilation fans, hoods & water systems'}
                      </div>
                    </div>
                  </Link>
                  <Link
                    href="/cfm-calculator"
                    onClick={onClose}
                    className="p-3 rounded-2xl bg-surface-container/65 hover:bg-surface-container border border-outline/40 hover:border-primary/45 flex items-center gap-3 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">calculate</span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-on-surface group-hover:text-primary transition-colors">
                        {isArabic ? 'حاسبة تدفق الهواء CFM' : 'CFM Airflow Calculator'}
                      </div>
                      <div className="text-[11px] text-on-surface-variant truncate">
                        {isArabic ? 'حساب السعة وترشيح الموديل SBC 501' : 'SBC 501 sizing & PDF submittal report'}
                      </div>
                    </div>
                  </Link>
                  <Link
                    href="/blog"
                    onClick={onClose}
                    className="p-3 rounded-2xl bg-surface-container/65 hover:bg-surface-container border border-outline/40 hover:border-primary/45 flex items-center gap-3 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">article</span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-on-surface group-hover:text-primary transition-colors">
                        {isArabic ? 'النشرة الهندسية' : 'Engineering Bulletin'}
                      </div>
                      <div className="text-[11px] text-on-surface-variant truncate">
                        {isArabic ? 'دراسات وأدلة هندسية معتمدة' : 'CFD studies, acoustic & MEP articles'}
                      </div>
                    </div>
                  </Link>
                  <Link
                    href="/projects"
                    onClick={onClose}
                    className="p-3 rounded-2xl bg-surface-container/65 hover:bg-surface-container border border-outline/40 hover:border-primary/45 flex items-center gap-3 transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span className="w-10 h-10 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]">apartment</span>
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-on-surface group-hover:text-primary transition-colors">
                        {isArabic ? 'المشاريع والاعتمادات' : 'Projects & Accreditations'}
                      </div>
                      <div className="text-[11px] text-on-surface-variant truncate">
                        {isArabic ? 'القطاعات والمشاريع المنفذة' : 'Residential, commercial & industrial'}
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          ) : isLoading && (!data || data.query !== query.trim()) ? (
            <div className="space-y-3 py-1" aria-busy="true" aria-live="polite">
              <div className="flex items-center justify-between text-xs text-tertiary px-1">
                <span className="inline-flex items-center gap-2 font-medium">
                  <span className="material-symbols-outlined animate-spin text-primary text-[16px]">
                    progress_activity
                  </span>
                  <span>
                    {isArabic ? 'جاري البحث في الموقع والكتالوج...' : 'Searching products, articles & site content...'}
                  </span>
                </span>
              </div>
              {[1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-surface-container-low/70 border border-outline-variant/25 animate-pulse"
                >
                  <div className="w-12 h-12 rounded-xl bg-surface-container-high/80 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-24 rounded-full bg-surface-container-high/80" />
                    <div className="h-4 w-3/4 rounded-md bg-surface-container-high/80" />
                    <div className="h-3 w-1/2 rounded-md bg-surface-container-high/60" />
                  </div>
                </div>
              ))}
            </div>
          ) : visibleItems.length === 0 ? (
            <div className="py-10 px-4 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-surface-container flex items-center justify-center text-tertiary">
                <span className="material-symbols-outlined text-3xl">search_off</span>
              </div>
              <div className="space-y-1">
                <p className="text-sm sm:text-base font-bold text-on-surface">
                  {isArabic
                    ? `لم يتم العثور على نتائج لـ "${query}"`
                    : `No results found for "${query}"`}
                </p>
                <p className="text-xs text-on-surface-variant">
                  {isArabic
                    ? 'اختر أحد المصطلحات المقترحة أو جرب كلمة أبسط:'
                    : 'Try one of these quick terms or search with a shorter keyword:'}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 pt-1">
                {QUICK_TERMS.map((term, i) => {
                  const label = isArabic ? term.ar : term.en;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setQuery(label)}
                      className="px-3 py-1.5 rounded-full bg-surface-container hover:bg-primary hover:text-white border border-outline-variant/40 text-xs font-semibold text-on-surface transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              {visibleItems.map((item, idx) => {
                const meta = TYPE_META[item.type];
                const title = isArabic ? item.title_ar || item.title_en : item.title_en || item.title_ar;
                const subtitle = isArabic
                  ? item.subtitle_ar || item.subtitle_en
                  : item.subtitle_en || item.subtitle_ar;
                const badge = isArabic ? item.badge_ar || meta.ar : item.badge_en || meta.en;
                const isHighlighted = idx === selectedIndex;

                return (
                  <Link
                    key={item.id}
                    href={item.url}
                    onClick={onClose}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`flex items-center gap-3 p-3 rounded-2xl border transition-all group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isHighlighted
                        ? 'bg-surface-container border-primary/55 shadow-sm'
                        : 'bg-surface-container/60 hover:bg-surface-container border-outline/35 hover:border-primary/40'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-surface-container-high/60 border border-outline-variant/35 flex items-center justify-center overflow-hidden shrink-0">
                      {item.image ? (
                        <Image
                          src={item.image}
                          unoptimized={isDirectImage(item.image)}
                          alt={title}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="material-symbols-outlined text-primary text-[22px]">
                          {meta.icon}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold shrink-0">
                          {badge}
                        </span>
                        <span className="text-[10px] font-mono text-tertiary truncate" dir="ltr">
                          {item.url}
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-on-surface group-hover:text-primary transition-colors truncate">
                        {title}
                      </h4>
                      {subtitle && (
                        <p className="text-xs text-on-surface-variant line-clamp-1">
                          {subtitle}
                        </p>
                      )}
                    </div>
                    <span
                      className={`material-symbols-outlined text-[18px] rtl:rotate-180 shrink-0 transition-transform ${
                        isHighlighted
                          ? 'text-primary translate-x-0.5 rtl:-translate-x-0.5'
                          : 'text-tertiary group-hover:text-primary'
                      }`}
                    >
                      arrow_forward
                    </span>
                  </Link>
                );
              })}

              {filteredItems.length > 0 && (
                <div className="pt-2">
                  <Link
                    href={`/search?q=${encodeURIComponent(query.trim())}`}
                    onClick={onClose}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-2xl bg-primary/10 hover:bg-primary hover:text-white text-primary font-bold text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <span>
                      {isArabic
                        ? `عرض جميع النتائج (${data?.total || filteredItems.length})`
                        : `View All Search Results (${data?.total || filteredItems.length})`}
                    </span>
                    <span className="material-symbols-outlined text-[16px] rtl:rotate-180">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer Command Hint Bar */}
        <div className="hidden sm:flex items-center justify-between px-5 py-2.5 border-t border-outline/30 bg-surface-container/70 text-[11px] text-on-surface-variant">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 rounded bg-surface-container-lowest border border-outline-variant/40 font-mono text-[10px]">
                ↑↓
              </kbd>
              <span>{isArabic ? 'تنقل' : 'Navigate'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 rounded bg-surface-container-lowest border border-outline-variant/40 font-mono text-[10px]">
                ↵
              </kbd>
              <span>{isArabic ? 'فتح' : 'Open'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="px-1.5 py-0.5 rounded bg-surface-container-lowest border border-outline-variant/40 font-mono text-[10px]">
                ESC
              </kbd>
              <span>{isArabic ? 'إغلاق' : 'Close'}</span>
            </span>
          </div>
          <span className="font-mono text-[10px] text-tertiary/80">
            HEX Command Search
          </span>
        </div>
      </div>
    </div>
  );
}
