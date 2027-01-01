'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { isDirectImage } from '@/lib/imageHosts';
import type { Product, ProductModel, ProductVideo, DownloadableResource } from '@/data/products';
import { useLanguage } from '@/context/LanguageContext';
import { useSiteContact } from '@/hooks/useSiteContact';
import LazyImage from '@/components/LazyImage';
import ProductCard from '@/components/ProductCard';
import AddToQuoteButton from '@/components/AddToQuoteButton';
import CompareButton from '@/components/CompareButton';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

/**
 * Browsers ignore the "download" attribute for links to another website, so a file served from the CMS
 * domain just opens in the page. Uploaded files are also reachable through this website at /storage/...
 * (see the rewrite in next.config.mjs), which makes the link same-origin and the download real.
 */
function sameOriginDownloadUrl(url?: string): string {
  if (!url) return '';
  try {
    const parsed = new URL(url, 'http://placeholder.local');
    if (parsed.pathname.startsWith('/storage/')) return parsed.pathname + parsed.search;
  } catch {
    // keep the original link
  }
  return url;
}

/** The file's own name (decoded), used as the saved file name. */
function downloadFileName(url?: string): string {
  if (!url) return '';
  try {
    const name = new URL(url, 'http://placeholder.local').pathname.split('/').pop() || '';
    return decodeURIComponent(name);
  } catch {
    return '';
  }
}

function getEmbedDetails(url?: string): {
  type: 'youtube' | 'vimeo' | 'mp4' | 'other';
  src: string;
  thumbnail?: string;
} {
  if (!url) return { type: 'other', src: '' };

  const trimmed = url.trim();

  // YouTube match: youtu.be/ID, youtube.com/watch?v=ID, youtube.com/embed/ID, youtube.com/shorts/ID
  const ytRegex = /(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|shorts\/|live\/|watch\?.+&v=))([\w-]{11})/;
  const ytMatch = trimmed.match(ytRegex);
  if (ytMatch && ytMatch[1]) {
    const videoId = ytMatch[1];
    return {
      type: 'youtube',
      src: `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`,
      thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
    };
  }

  // Vimeo match
  const vimeoRegex = /vimeo\.com\/(?:channels\/(?:\w+\/)?|groups\/(?:[^\/]*)\/videos\/|album\/(?:\d+)\/video\/|)(\d+)/;
  const vimeoMatch = trimmed.match(vimeoRegex);
  if (vimeoMatch && vimeoMatch[1]) {
    return {
      type: 'vimeo',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`,
    };
  }

  // Direct MP4 / WebM video or storage video
  if (
    trimmed.endsWith('.mp4') ||
    trimmed.endsWith('.webm') ||
    trimmed.includes('/storage/products/videos/') ||
    trimmed.includes('/storage/')
  ) {
    return { type: 'mp4', src: trimmed };
  }

  return { type: 'youtube', src: trimmed };
}

// The card shows the product's own warranty period; a product with none shows NA.
function warrantyLabel(m: number, isArabic: boolean): string {
  const years = m % 12 === 0;
  const n = years ? m / 12 : m;
  if (!isArabic) return `${n}-${years ? 'Year' : 'Month'} Warranty`;
  if (n === 1) return `ضمان ${years ? 'سنة' : 'شهر'}`;
  if (n === 2) return `ضمان ${years ? 'سنتين' : 'شهرين'}`;
  if (n <= 10) return `ضمان ${n} ${years ? 'سنوات' : 'أشهر'}`;
  return `ضمان ${n} ${years ? 'سنة' : 'شهرًا'}`;
}

export default function ProductDetailView({ product, relatedProducts }: ProductDetailViewProps) {
  const { isArabic } = useLanguage();
  const contact = useSiteContact();

  // All available gallery images: main image + gallery items (deduplicated)
  const allImages = Array.from(new Set([product.image, ...(product.gallery || [])])).filter(Boolean);

  const [selectedModelIndex, setSelectedModelIndex] = useState<number>(0);

  const models = product.models || [];
  const activeModel: ProductModel | undefined = models[selectedModelIndex];

  const title = isArabic ? product.nameAr || product.name : product.name;
  const desc = isArabic ? product.introAr || product.intro : product.intro;
  const fullDesc = isArabic
    ? product.descriptionAr || product.description || desc
    : product.description || desc;

  const mainCatName = isArabic ? product.mainCategoryNameAr : product.mainCategoryNameEn;
  const subCatName = isArabic ? product.subcategoryNameAr : product.subcategoryNameEn;

  // Features list
  const featuresList = isArabic
    ? product.featuresAr && product.featuresAr.length > 0
      ? product.featuresAr
      : product.features
    : product.features;

  // Specs: combine product specs or model specs with graceful normalization
  const normalizedProductSpecs = useMemo(() => {
    if (!product.specs) return [];
    if (Array.isArray(product.specs)) {
      return product.specs.map((sp: any) => ({
        label: sp.label || sp.key || sp.labelEn || '',
        labelAr: sp.labelAr || sp.label_ar || sp.label || sp.key || '',
        value: sp.value || sp.valueEn || '',
        valueAr: sp.valueAr || sp.value_ar || sp.value || '',
      }));
    }
    if (typeof product.specs === 'object') {
      return Object.entries(product.specs).map(([k, v]) => ({
        label: k,
        labelAr: k,
        value: String(v),
        valueAr: String(v),
      }));
    }
    return [];
  }, [product.specs]);

  // The table lists the selected model's own rows first, then the product's general rows (each in the
  // CMS order). Showing only the model rows hid the general list, so editing or sorting it did nothing.
  const activeSpecs = useMemo(() => {
    const raw: any = activeModel?.specs;
    const modelSpecs = Array.isArray(raw)
      ? raw.map((sp: any) => ({
          label: sp.label || sp.key || '',
          labelAr: sp.labelAr || sp.label || sp.key || '',
          value: sp.value || '',
          valueAr: sp.valueAr || sp.value || '',
        }))
      : raw && typeof raw === 'object'
        ? Object.entries(raw).map(([k, v]) => ({ label: k, labelAr: k, value: String(v), valueAr: String(v) }))
        : [];

    if (modelSpecs.length === 0) return normalizedProductSpecs;

    // A general row the model already defines (same name) is not repeated: the model's value wins.
    const own = new Set(modelSpecs.map((sp) => sp.label.trim().toLowerCase()));
    return [...modelSpecs, ...normalizedProductSpecs.filter((sp) => !own.has(sp.label.trim().toLowerCase()))];
  }, [activeModel, normalizedProductSpecs]);

  // Videos list: only if videoUrl or videos exist
  const videoList: ProductVideo[] = (product.videos && product.videos.length > 0)
    ? product.videos
    : (product.videoUrl
        ? [{
            id: 'video-main',
            title: product.videoTitle || 'Certified Product Video & Demo',
            titleAr: product.videoTitleAr || 'فيديو توثيق واختبار المنتج المعتمد',
            url: product.videoUrl,
            duration: '2:45',
            description: 'Engineering performance and quality verification demonstration.',
            descriptionAr: 'اختبار وتوثيق الأداء الهندسي وجودة التشغيل المعتمدة وفق كود البناء السعودي.',
          }]
        : []);

  // Unified Interactive Media Gallery items: Images + Videos
  type MediaItem =
    | { type: 'image'; id: string; url: string; label: string }
    | {
        type: 'video';
        id: string;
        url: string;
        title: string;
        titleAr?: string;
        duration?: string;
        poster?: string;
        videoNumber: number;
      };

  const mediaItems: MediaItem[] = useMemo(() => {
    const items: MediaItem[] = allImages.map((imgUrl, idx) => ({
      type: 'image',
      id: `img-${idx}`,
      url: imgUrl,
      label: `${title} - Photo ${idx + 1}`,
    }));

    videoList.forEach((vid, vIdx) => {
      const embed = getEmbedDetails(vid.url);
      items.push({
        type: 'video',
        id: `vid-${vIdx}-${vid.id || vid.url || ''}`,
        url: vid.url,
        title: vid.title,
        titleAr: vid.titleAr,
        duration: vid.duration || '2:30',
        poster: embed.thumbnail || allImages[0] || product.image,
        videoNumber: vIdx + 1,
      });
    });

    return items;
  }, [allImages, videoList, title, product.image]);

  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0);
  const activeMedia = mediaItems[activeMediaIndex] || mediaItems[0];

  useEffect(() => {
    setActiveMediaIndex(0);
  }, [selectedModelIndex]);

  // Downloadable Resources list & filter
  const resourcesList: DownloadableResource[] = (product.downloadableResources && product.downloadableResources.length > 0)
    ? product.downloadableResources
    : [];

  // Dynamic categories available for this specific product
  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    resourcesList.forEach((r) => {
      if (r.category) set.add(r.category);
    });
    return set;
  }, [resourcesList]);

  const allCategoryTabConfigs = [
    { id: 'datasheet', labelAr: 'كتالوجات ومواصفات', labelEn: 'Datasheets & Specs', icon: 'description' },
    { id: 'certificate', labelAr: 'شهادات المطابقة SASO & SBC', labelEn: 'Certificates (SASO/SBC)', icon: 'workspace_premium' },
    { id: 'manual', labelAr: 'أدلة التركيب والتشغيل', labelEn: 'Installation Manuals', icon: 'menu_book' },
    { id: 'cad', labelAr: 'مخططات CAD & 3D BIM', labelEn: 'CAD & 3D BIM', icon: 'architecture' },
  ];

  const dynamicTabs = useMemo(() => {
    const available = allCategoryTabConfigs.filter((cfg) => availableCategories.has(cfg.id));
    if (available.length > 1) {
      return [
        { id: 'all', labelAr: 'كافة الوثائق', labelEn: 'All Documents', icon: 'grid_view' },
        ...available,
      ];
    }
    return [];
  }, [availableCategories]);

  const [activeResourceFilter, setActiveResourceFilter] = useState<string>('all');

  useEffect(() => {
    if (activeResourceFilter !== 'all' && !availableCategories.has(activeResourceFilter)) {
      setActiveResourceFilter('all');
    }
  }, [availableCategories, activeResourceFilter]);

  const filteredResources = activeResourceFilter === 'all'
    ? resourcesList
    : resourcesList.filter((r) => r.category === activeResourceFilter);

  // Quote link with prefilled product and active model
  const quoteUrl = `/contact?product=${encodeURIComponent(product.name)}${
    activeModel ? `&model=${encodeURIComponent(activeModel.modelCode)}` : ''
  }`;

  // WhatsApp link with inquiry message
  const whatsappText = encodeURIComponent(
    isArabic
      ? `السلام عليكم، أود الاستفسار عن منتج ${product.nameAr || product.name}${
          activeModel ? ` (موديل ${activeModel.modelCode})` : ''
        }`
      : `Hello, I would like to inquire about ${product.name}${
          activeModel ? ` (Model ${activeModel.modelCode})` : ''
        }`
  );
  const whatsappUrl = `https://wa.me/${contact.whatsappDigits}?text=${whatsappText}`;

  return (
    <div className="w-full">
      {/* 1. Engineering Header / Breadcrumbs */}
      <section className="relative w-full bg-surface-container-lowest py-6 sm:py-8 border-b border-surface-container-high/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          {/* Breadcrumb Hierarchy */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 sm:gap-2 font-label-technical text-xs text-tertiary"
          >
            <Link href="/" className="hover:text-primary transition-colors">
              {isArabic ? 'الرئيسية' : 'Home'}
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-primary transition-colors">
              {isArabic ? 'المنتجات' : 'Products'}
            </Link>
            <span>/</span>
            <Link
              href={`/products/category/${encodeURIComponent(product.mainCategory)}`}
              className="hover:text-primary transition-colors font-medium text-on-surface-variant"
            >
              {mainCatName}
            </Link>
            {subCatName && (
              <>
                <span>/</span>
                <Link
                  href={`/products/category/${encodeURIComponent(product.mainCategory)}?sub=${encodeURIComponent(product.subcategory)}`}
                  className="hover:text-primary transition-colors text-secondary font-medium"
                >
                  {subCatName}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-primary font-bold truncate max-w-[200px] sm:max-w-none">
              {product.tag}
            </span>
          </nav>

          {/* Title & Tagline & Jump Badges */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="font-label-technical text-xs px-2.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20 font-bold tracking-wider uppercase">
                  {product.tag}
                </span>
                <span className="font-label-metric text-xs px-2.5 py-0.5 rounded bg-secondary/10 text-secondary border border-secondary/20 font-semibold flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">verified</span>
                  <span>{isArabic ? 'معتمد SASO & SBC' : 'SASO & SBC Certified'}</span>
                </span>
                {models.length > 0 && (
                  <span className="font-label-metric text-xs px-2.5 py-0.5 rounded bg-surface-container-high text-on-surface font-semibold flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">tune</span>
                    <span>
                      {models.length} {isArabic ? 'موديلات متوفرة' : 'Available Models'}
                    </span>
                  </span>
                )}
                {/* Jump-to Anchors for Videos & Resources */}
                {videoList.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const vidIdx = mediaItems.findIndex((m) => m.type === 'video');
                      if (vidIdx !== -1) setActiveMediaIndex(vidIdx);
                    }}
                    className="font-label-technical text-xs px-2.5 py-0.5 rounded-full bg-primary/10 text-primary hover:bg-primary/20 border border-primary/25 font-semibold flex items-center gap-1 transition-all active:scale-95 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[14px]">smart_display</span>
                    <span>{isArabic ? 'فيديو توضيحي' : 'Watch Video'}</span>
                  </button>
                )}
                {resourcesList.length > 0 && (
                  <a
                    href="#downloads"
                    className="font-label-technical text-xs px-2.5 py-0.5 rounded-full bg-secondary/15 text-secondary hover:bg-secondary/25 border border-secondary/30 font-semibold flex items-center gap-1 transition-all active:scale-95"
                  >
                    <span className="material-symbols-outlined text-[14px]">download</span>
                    <span>
                      {resourcesList.length} {isArabic ? 'وثائق للتحميل' : 'Datasheets'}
                    </span>
                  </a>
                )}
              </div>
              <h1 className="font-display-hero text-2xl sm:text-3xl md:text-4xl text-on-surface font-bold tracking-tight">
                {title}
              </h1>
            </div>

            {/* Quick Consultation CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full md:w-auto shrink-0 pt-2 md:pt-0">
              <Link
                href={quoteUrl}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-3 min-h-[44px] rounded-full bg-primary-container text-white font-body-sm text-xs sm:text-sm font-bold shadow-[0_4px_18px_rgba(229,25,36,0.3)] hover:bg-inverse-primary active:scale-[0.98] transition-all"
              >
                <span className="material-symbols-outlined text-[18px]">request_quote</span>
                <span>{isArabic ? 'طلب تسعيرة هندسية' : 'Request Quote'}</span>
              </Link>
              {/* Collect several products (with the chosen model) into one quote request */}
              <AddToQuoteButton
                className="w-full sm:w-auto"
                item={{ slug: product.slug, name: product.name, nameAr: product.nameAr, model: activeModel?.modelCode, image: product.image }}
              />
              <CompareButton className="w-full sm:w-auto min-h-[44px]" item={{ slug: product.slug, name: product.name, nameAr: product.nameAr }} />
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 min-h-[44px] rounded-full bg-surface-container text-on-surface hover:text-primary font-body-sm text-xs sm:text-sm font-semibold border border-surface-container-high hover:border-primary/40 active:scale-[0.98] transition-all shadow-sm"
              >
                <span className="material-symbols-outlined text-[18px] text-[#25D366]">chat</span>
                <span>{isArabic ? 'استشارة واتساب' : 'WhatsApp Chat'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Product Showcase */}
      <section className="w-full bg-surface py-10 sm:py-14">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Interactive Media Gallery (Images + Integrated Video) */}
            <div className="lg:col-span-6 space-y-4">
              {/* Primary Active Media Card (Image or Video) */}
              <div className="relative w-full aspect-[4/3] rounded-2xl bg-surface-container-low border border-surface-container-high overflow-hidden shadow-lg p-2">
                <div className="relative w-full h-full rounded-xl overflow-hidden bg-surface-container-high">
                  {activeMedia?.type === 'video' ? (
                    <div
                      key={`video-container-${activeMediaIndex}-${activeMedia.url}`}
                      className="relative w-full h-full bg-black flex items-center justify-center"
                    >
                      {(() => {
                        const embed = getEmbedDetails(activeMedia.url);
                        if (embed.type === 'mp4') {
                          return (
                            <video
                              key={`video-player-${activeMediaIndex}-${embed.src}`}
                              src={embed.src}
                              controls
                              autoPlay
                              playsInline
                              className="w-full h-full object-cover"
                            />
                          );
                        }
                        return (
                          <iframe
                            key={`iframe-player-${activeMediaIndex}-${embed.src}`}
                            src={embed.src}
                            title={isArabic ? activeMedia.titleAr || activeMedia.title : activeMedia.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            className="w-full h-full border-0"
                          />
                        );
                      })()}

                      {/* Top Floating Badge */}
                      <div className="absolute top-3 start-3 font-label-technical text-xs px-3 py-1 rounded bg-black/70 text-white backdrop-blur-md border border-white/20 font-semibold uppercase tracking-wider flex items-center gap-1.5 z-10 pointer-events-none">
                        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                        <span>
                          {isArabic
                            ? `فيديو ${activeMedia.videoNumber || 1}: ${activeMedia.titleAr || activeMedia.title || 'توثيق واختبار'}`
                            : `Video ${activeMedia.videoNumber || 1}: ${activeMedia.title || 'Product Video'}`}
                        </span>
                      </div>

                      {/* Switch back to Photos button */}
                      <button
                        type="button"
                        onClick={() => setActiveMediaIndex(0)}
                        className="absolute top-3 end-3 font-label-technical text-xs px-3 py-1 rounded-full bg-black/70 hover:bg-black/90 text-white backdrop-blur-md border border-white/20 font-semibold flex items-center gap-1.5 transition-all cursor-pointer z-10"
                      >
                        <span className="material-symbols-outlined text-[15px]">photo_library</span>
                        <span>{isArabic ? 'عرض الصور' : 'View Photos'}</span>
                      </button>
                    </div>
                  ) : (
                    <>
                      <LazyImage
                        src={activeMedia?.url || product.image}
                        alt={title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-all duration-500"
                      />
                      {/* Floating Tag */}
                      <div className="absolute top-3 start-3 font-label-technical text-xs px-3 py-1 rounded bg-black/60 text-white backdrop-blur-md border border-white/20 font-semibold uppercase tracking-wider">
                        {activeModel ? activeModel.modelCode : product.tag}
                      </div>

                      {/* Floating Watch Video Button if video exists */}
                      {videoList.length > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            const vidIdx = mediaItems.findIndex((m) => m.type === 'video');
                            if (vidIdx !== -1) setActiveMediaIndex(vidIdx);
                          }}
                          className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 hover:bg-black/90 text-white font-label-technical text-xs font-semibold backdrop-blur-md border border-white/20 transition-all cursor-pointer shadow-md group"
                        >
                          <span className="material-symbols-outlined text-primary text-[18px] group-hover:scale-110 transition-transform">
                            play_circle
                          </span>
                          <span>{isArabic ? 'شاهد الفيديو' : 'Watch Video'}</span>
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>

              {/* Gallery Thumbnails (Images + Videos if given) */}
              {mediaItems.length > 1 && (
                <div className="flex items-center gap-3 overflow-x-auto no-scrollbar px-3.5 py-2.5" suppressHydrationWarning>
                  {mediaItems.map((item, idx) => {
                    const isCurrent = activeMediaIndex === idx;

                    if (item.type === 'image') {
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveMediaIndex(idx)}
                          aria-label={`View photo ${idx + 1}`}
                          className={`relative w-20 h-20 shrink-0 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-surface-container-high ${
                            isCurrent
                              ? 'border-primary ring-2 ring-primary/40 scale-105 shadow-md z-10'
                              : 'border-surface-container-high hover:border-tertiary opacity-70 hover:opacity-100'
                          }`}
                        >
                          <Image
                            src={item.url}
                            unoptimized={isDirectImage(item.url)}
                            alt={`${title} thumbnail ${idx + 1}`}
                            fill
                            sizes="80px"
                            className="object-cover rounded-[10px]"
                          />
                        </button>
                      );
                    }

                    // Video Thumbnail Item
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveMediaIndex(idx)}
                        aria-label={`Play video ${item.videoNumber}: ${item.title}`}
                        title={isArabic ? item.titleAr || item.title : item.title}
                        className={`relative w-20 h-20 shrink-0 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-surface-container-high group ${
                          isCurrent
                            ? 'border-primary ring-2 ring-primary/40 scale-105 shadow-md z-10'
                            : 'border-surface-container-high hover:border-primary/60 opacity-85 hover:opacity-100'
                        }`}
                      >
                        {/* Background Poster */}
                        <Image
                          src={item.poster || allImages[0] || product.image}
                          unoptimized={isDirectImage(item.poster || allImages[0] || product.image)}
                          alt={item.title}
                          fill
                          sizes="80px"
                          className="object-cover rounded-[10px] opacity-60 group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/25 transition-colors" />

                        {/* Video Index Badge */}
                        <div className="absolute top-1 start-1 z-10">
                          <span className="font-label-technical text-[9px] font-bold px-1.5 py-0.2 rounded bg-black/75 text-primary border border-primary/30">
                            #{item.videoNumber}
                          </span>
                        </div>

                        {/* Center Play Icon */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-8 h-8 rounded-full bg-primary-container text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                            <span className="material-symbols-outlined text-[18px] translate-x-0.5 rtl:-translate-x-0.5">
                              play_arrow
                            </span>
                          </div>
                        </div>

                        {/* Bottom Video Badge */}
                        <div className="absolute bottom-1 inset-x-1 flex justify-center">
                          <span className="font-label-technical text-[9px] font-bold px-1.5 py-0.5 rounded bg-black/80 text-white uppercase tracking-wider backdrop-blur-xs">
                            {isArabic ? `فيديو ${item.videoNumber}` : `Video ${item.videoNumber}`}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Verified Product Quality Guarantees */}
              <div className="grid grid-cols-3 gap-2 pt-2">
                <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-high text-center">
                  <span className="material-symbols-outlined text-primary text-xl mx-auto block mb-1">
                    verified_user
                  </span>
                  <span className="font-label-technical text-[11px] font-bold block text-on-surface">
                    SASO Certified
                  </span>
                  <span className="font-label-metric text-[10px] text-tertiary block">
                    {isArabic ? 'مطابق للكود السعودي' : 'SBC Compliant'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-high text-center">
                  <span className="material-symbols-outlined text-secondary text-xl mx-auto block mb-1">
                    workspace_premium
                  </span>
                  <span className="font-label-technical text-[11px] font-bold block text-on-surface">
                    {product.warrantyMonths
                      ? warrantyLabel(product.warrantyMonths, isArabic)
                      : isArabic ? 'الضمان' : 'Warranty'}
                  </span>
                  <span className="font-label-metric text-[10px] text-tertiary block">
                    {product.warrantyMonths
                      ? isArabic ? 'استبدال فوري' : 'Immediate Swap'
                      : 'N/A'}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-high text-center">
                  <span className="material-symbols-outlined text-primary text-xl mx-auto block mb-1">
                    local_shipping
                  </span>
                  <span className="font-label-technical text-[11px] font-bold block text-on-surface">
                    {isArabic ? 'توريد لجميع المناطق' : 'KSA Delivery'}
                  </span>
                  <span className="font-label-metric text-[10px] text-tertiary block">
                    {isArabic ? 'جاهز للشحن' : 'Ready Stock'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Specs, Models & Details */}
            <div className="lg:col-span-6 space-y-6">
              {/* Product Intro & Full Description */}
              <div className="space-y-3">
                <h2 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface">
                  {isArabic ? 'نظرة عامة على النظام الهندسي' : 'Engineering System Overview'}
                </h2>
                <p className="font-body-lg text-sm sm:text-base text-tertiary leading-relaxed">
                  {fullDesc}
                </p>
              </div>

              {/* 3. LEVEL 4: Product Models / Variants Selector (If available) */}
              {models.length > 0 && (
                <div className="p-4 sm:p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-4 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-label-technical text-xs font-bold text-secondary uppercase tracking-wider block">
                        {isArabic ? 'المستوى 4 — اختر الموديل والقدرة' : 'Level 4 — Select Model & Capacity'}
                      </span>
                      <h3 className="font-headline-sm text-base font-bold text-on-surface mt-0.5">
                        {isArabic ? 'الموديلات والمقاسات المتوفرة' : 'Available Models & Sizes'}
                      </h3>
                    </div>
                    <span className="font-label-metric text-xs px-2.5 py-1 rounded-full bg-secondary/10 text-secondary font-bold">
                      {models.length} {isArabic ? 'خيارات' : 'Options'}
                    </span>
                  </div>

                  {/* Model Selector Tabs / Pills */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {models.map((mod, idx) => {
                      const isSelected = selectedModelIndex === idx;
                      return (
                        <button
                          key={mod.id || idx}
                          type="button"
                          onClick={() => {
                            setSelectedModelIndex(idx);
                            if (mod.image) {
                              const foundIdx = mediaItems.findIndex((m) => m.url === mod.image);
                              if (foundIdx !== -1) setActiveMediaIndex(foundIdx);
                            } else {
                              setActiveMediaIndex(0);
                            }
                          }}
                          className={`p-3 rounded-xl text-start transition-all cursor-pointer border flex flex-col justify-between ${
                            isSelected
                              ? 'bg-primary-container text-white border-primary shadow-md ring-2 ring-primary/30 scale-[1.02]'
                              : 'bg-surface-container hover:bg-surface-container-high border-surface-container-highest/60 text-on-surface'
                          }`}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span className="font-label-technical text-xs font-bold uppercase tracking-wider">
                              {mod.modelCode}
                            </span>
                            {isSelected && (
                              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
                            )}
                          </div>
                          {mod.capacity && (
                            <span
                              className={`font-label-metric text-[11px] font-semibold mt-1 ${
                                isSelected ? 'text-white/90' : 'text-primary'
                              }`}
                            >
                              {mod.capacity}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Active Selected Model Spotlight */}
                  {activeModel && (
                    <div className="p-3.5 rounded-xl bg-surface-container border border-surface-container-high space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-label-technical text-xs text-primary font-bold">
                          {isArabic ? 'الموديل المختار:' : 'Selected Model:'}
                        </span>
                        <span className="font-label-metric text-xs font-bold text-on-surface">
                          {activeModel.modelCode}
                        </span>
                      </div>
                      <p className="font-body-sm text-xs text-on-surface-variant font-medium">
                        {isArabic ? activeModel.nameAr : activeModel.name}
                      </p>
                      <div className="flex items-center gap-1.5 pt-1 text-xs text-tertiary font-body-sm">
                        <span className="material-symbols-outlined text-secondary text-[15px]">
                          location_on
                        </span>
                        <span>
                          <strong>{isArabic ? 'مناسب لـ:' : 'Ideal for:'}</strong>{' '}
                          {isArabic ? activeModel.idealForAr : activeModel.idealForEn}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Key Features Bullet List */}
              {featuresList && featuresList.length > 0 && (
                <div className="space-y-3 p-4 sm:p-5 rounded-2xl bg-surface-container-low border border-surface-container-high">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px]">
                      verified
                    </span>
                    <h3 className="font-headline-sm text-base font-bold text-on-surface">
                      {isArabic ? 'المميزات والمواصفات الهندسية الأساسية' : 'Key Engineering Advantages'}
                    </h3>
                  </div>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-body-sm text-xs sm:text-sm text-tertiary">
                    {featuresList.map((feat: any, i: number) => {
                      const featText = typeof feat === 'string' ? feat : (feat?.item || feat?.text || feat?.name || String(feat));
                      return (
                        <li key={i} className="flex items-start gap-2">
                          <span className="material-symbols-outlined text-secondary text-[16px] shrink-0 mt-0.5">
                            check_circle
                          </span>
                          <span className="text-on-surface-variant">{featText}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              {/* Action Buttons Bar */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 w-full">
                <Link
                  href={quoteUrl}
                  className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[44px] rounded-full bg-primary-container text-white font-body-sm text-sm font-bold shadow-[0_4px_20px_rgba(229,25,36,0.35)] hover:bg-inverse-primary active:scale-[0.98] transition-all text-center"
                >
                  <span className="material-symbols-outlined text-lg">request_quote</span>
                  <span>
                    {isArabic
                      ? `طلب تسعيرة ${activeModel ? `(موديل ${activeModel.modelCode})` : 'للمنتج'}`
                      : `Request Quote ${activeModel ? `(${activeModel.modelCode})` : ''}`}
                  </span>
                </Link>

                {product.mainCategory === 'indoor-ventilation' && (
                  <Link
                    href="/cfm-calculator"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[44px] rounded-full bg-surface-container border border-surface-container-high/80 text-on-surface hover:text-primary font-body-sm text-sm font-semibold hover:bg-surface-container-high active:scale-[0.98] transition-all shadow-sm"
                  >
                    <span className="material-symbols-outlined text-secondary text-lg">calculate</span>
                    <span>{isArabic ? 'حاسبة CFM' : 'CFM Calculator'}</span>
                  </Link>
                )}

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[44px] rounded-full bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 font-body-sm text-sm font-bold border border-[#25D366]/30 active:scale-[0.98] transition-all"
                >
                  <span className="material-symbols-outlined text-lg">chat</span>
                  <span>{isArabic ? 'استشارة فورية' : 'Instant Chat'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. DOWNLOADABLE TECHNICAL RESOURCES, DATASHEETS & CERTIFICATES */}
      {/* ========================================================================= */}
      {resourcesList.length > 0 && (
        <section
          id="downloads"
          className="w-full bg-surface py-10 sm:py-16 border-b border-surface-container-high/80 relative"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            {/* Header & Subtitle */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/15 border border-secondary/30 text-secondary font-label-technical text-xs font-bold uppercase tracking-wider">
                  <span className="material-symbols-outlined text-base">download_for_offline</span>
                  <span>
                    {isArabic
                      ? 'المواصفات الفنية والمخططات • TECHNICAL RESOURCES'
                      : 'TECHNICAL DOCUMENTATION // ARCHITECTURAL SPECS'}
                  </span>
                </div>
                <h2 className="font-headline-lg text-2xl sm:text-3xl md:text-4xl font-bold text-on-surface">
                  {isArabic
                    ? 'الكتالوجات الفنية وشهادات الاعتماد المعتمدة'
                    : 'Downloadable Datasheets, Certificates & BIM Models'}
                </h2>
                <p className="font-body-md text-sm sm:text-base text-tertiary max-w-2xl leading-relaxed">
                  {isArabic
                    ? 'قم بتحميل المواصفات الهندسية الكاملة، وشهادات مطابقة الكود السعودي (SASO & SBC)، ومخططات CAD/BIM لمشروعك السكني أو التجاري.'
                    : 'Download complete technical datasheets, official SASO and Saudi Building Code certificates of conformity, and Revit BIM models for your project.'}
                </p>
              </div>

              {/* Quick Total Count Badge */}
              <div className="font-label-technical text-xs px-3.5 py-2 rounded-full bg-surface-container-low border border-surface-container-high text-on-surface font-semibold flex items-center gap-2 self-start md:self-end shadow-2xs">
                <span className="material-symbols-outlined text-primary text-[18px]">verified_user</span>
                <span>
                  {resourcesList.length} {isArabic ? 'وثائق رسمية للتحميل' : 'Official Documents'}
                </span>
              </div>
            </div>

            {/* Category Filter Tabs: dynamically show only existing resource categories */}
            {dynamicTabs.length > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
                {dynamicTabs.map((tab) => {
                  const isSelected = activeResourceFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveResourceFilter(tab.id)}
                      className={`inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-full text-xs font-label-technical font-bold transition-all whitespace-nowrap cursor-pointer shrink-0 border ${
                        isSelected
                          ? 'bg-primary-container text-white border-primary shadow-sm ring-2 ring-primary/30'
                          : 'bg-surface-container-low hover:bg-surface-container text-on-surface border-surface-container-high/80'
                      }`}
                    >
                      <span className="material-symbols-outlined text-[16px]">{tab.icon}</span>
                      <span>{isArabic ? tab.labelAr : tab.labelEn}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Resources Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredResources.map((res, idx) => {
                const isPdf = res.fileType === 'PDF';
                const isCad = res.fileType === 'CAD';
                const isCert = res.category === 'certificate';

                const iconColor = isCert
                  ? 'bg-amber-500/15 text-amber-500 border-amber-500/30'
                  : isPdf
                  ? 'bg-primary/15 text-primary border-primary/30'
                  : isCad
                  ? 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30'
                  : 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';

                const docIcon = isCert
                  ? 'workspace_premium'
                  : isCad
                  ? 'architecture'
                  : isPdf
                  ? 'picture_as_pdf'
                  : 'folder_zip';

                return (
                  <div
                    key={res.id || idx}
                    className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high/80 hover:border-secondary/50 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
                  >
                    <div className="space-y-3.5">
                      {/* Top Row: Type Icon & Size Badges */}
                      <div className="flex items-center justify-between">
                        <div
                          className={`w-11 h-11 rounded-xl flex items-center justify-center border ${iconColor} shadow-2xs`}
                        >
                          <span className="material-symbols-outlined text-2xl">{docIcon}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-label-technical text-[11px] px-2.5 py-0.5 rounded-full bg-surface-container text-on-surface font-semibold border border-surface-container-high">
                            {res.fileType}{res.fileSize ? ` • ${res.fileSize}` : ''}
                          </span>
                        </div>
                      </div>

                      {/* Document Title */}
                      <div className="space-y-1">
                        <h3 className="font-headline-sm text-sm sm:text-base font-bold text-on-surface line-clamp-2 leading-snug group-hover:text-primary transition-colors">
                          {isArabic ? (res.titleAr || res.title) : (res.title || res.titleAr)}
                        </h3>
                        <p className="font-body-sm text-[11.5px] text-tertiary">
                          {res.badgeAr && isArabic
                            ? res.badgeAr
                            : res.badge
                            ? res.badge
                            : isArabic
                            ? 'معتمد للاستخدام في المشروعات الهندسية'
                            : 'Certified for engineering specifications'}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons: Direct Download + Preview */}
                    <div className="pt-5 flex items-center gap-2">
                      <a
                        href={sameOriginDownloadUrl(res.fileUrl)}
                        download={downloadFileName(res.fileUrl)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 min-h-[42px] rounded-xl bg-primary-container text-white text-xs font-label-technical font-bold hover:bg-inverse-primary active:scale-[0.98] transition-all shadow-sm text-center"
                      >
                        <span className="material-symbols-outlined text-[16px]">download</span>
                        <span>{isArabic ? 'تحميل' : 'Download'}</span>
                      </a>
                      <a
                        href={res.fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 px-3 py-2.5 min-h-[42px] rounded-xl bg-surface-container hover:bg-surface-container-high text-on-surface border border-surface-container-high text-xs font-label-technical font-semibold active:scale-[0.98] transition-all"
                        aria-label="Preview Document in new tab"
                      >
                        <span className="material-symbols-outlined text-[16px]">visibility</span>
                        <span className="hidden sm:inline">{isArabic ? 'معاينة' : 'Preview'}</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 5. FULL TECHNICAL SPECIFICATIONS TABLE */}
      {/* ========================================================================= */}
      {activeSpecs.length > 0 && (
        <section className="w-full bg-surface-container-lowest py-10 sm:py-14 border-b border-surface-container-high/80">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="border-b border-surface-container-high pb-4">
              <span className="font-label-technical text-xs font-bold text-primary uppercase tracking-wider block">
                {isArabic ? 'جدول المواصفات الفنية التفصيلية' : 'Detailed Technical Specifications'}
              </span>
              <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface mt-1">
                {isArabic
                  ? `مواصفات ${activeModel ? activeModel.modelCode : product.tag}`
                  : `Specifications for ${activeModel ? activeModel.modelCode : product.tag}`}
              </h3>
            </div>

            <div className="rounded-2xl bg-surface-container-low border border-surface-container-high overflow-hidden shadow-sm">
              {/* Mobile swipe helper cue */}
              <div className="sm:hidden flex items-center justify-between px-3 py-2 bg-surface-container-high/60 border-b border-surface-container-high text-[11px] text-tertiary font-label-technical">
                <span className="flex items-center gap-1.5 text-on-surface font-semibold">
                  <span className="material-symbols-outlined text-sm text-secondary animate-pulse">swipe</span>
                  <span>{isArabic ? 'اسحب الجدول أفقياً للاطلاع على المواصفات' : 'Swipe table horizontally to view specs'}</span>
                </span>
                <span className="text-secondary font-bold font-label-metric">SBC 501</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-start text-xs sm:text-sm font-body-sm min-w-[550px]">
                  <thead>
                    <tr className="bg-surface-container border-b border-surface-container-high text-on-surface font-label-technical text-xs">
                      <th className="py-3.5 px-4 sm:px-6 text-start font-bold uppercase tracking-wider w-1/3">
                        {isArabic ? 'المعيار / الخاصية الهندسية' : 'Engineering Parameter'}
                      </th>
                      <th className="py-3.5 px-4 sm:px-6 text-start font-bold uppercase tracking-wider">
                        {isArabic ? 'القيمة والمواصفة المعتمدة' : 'Certified Specification Value'}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-container-high/60">
                    {activeSpecs.map((sp, idx) => (
                      <tr
                        key={idx}
                        className={idx % 2 === 0 ? 'bg-transparent' : 'bg-surface-container/30'}
                      >
                        <td className="py-3 px-4 sm:px-6 font-semibold text-on-surface">
                          {isArabic ? sp.labelAr : sp.label}
                        </td>
                        <td className="py-3 px-4 sm:px-6 text-on-surface-variant font-mono">
                          {isArabic ? sp.valueAr : sp.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 6. RELATED PRODUCTS IN CATEGORY */}
      {/* ========================================================================= */}
      {relatedProducts.length > 0 && (
        <section className="w-full bg-surface py-10 sm:py-16">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-label-technical text-xs font-bold text-secondary uppercase tracking-wider">
                  {isArabic ? 'أنظمة مكملة وموصى بها' : 'Recommended & Complementary Systems'}
                </span>
                <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface mt-1">
                  {isArabic ? 'منتجات ذات صلة من نفس الفئة' : 'Related Systems in Category'}
                </h3>
              </div>
              <Link
                href={`/products/category/${encodeURIComponent(product.mainCategory)}`}
                className="text-primary hover:underline text-xs sm:text-sm font-bold flex items-center gap-1"
              >
                <span>{isArabic ? 'عرض كل الفئة' : 'View All in Category'}</span>
                <span className="material-symbols-outlined text-[16px]">
                  {isArabic ? 'arrow_back' : 'arrow_forward'}
                </span>
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProducts.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
