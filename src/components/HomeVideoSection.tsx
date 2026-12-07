'use client';

import React, { useEffect, useRef, useState } from 'react';
import { PageSectionItem, resolveMediaUrl } from '@/lib/api';

interface HomeVideoSectionProps {
  isArabic?: boolean;
  section?: PageSectionItem;
  videoSrc?: string;
  posterSrc?: string;
}

export default function HomeVideoSection({
  isArabic = true,
  section,
  videoSrc = '/assets/videos/hex-engineering-showcase.mp4',
  posterSrc = '/assets/about-factory.webp',
}: HomeVideoSectionProps) {
  // If CMS section is explicitly deactivated, hide this section
  if (section && section.is_active === false) {
    return null;
  }

  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isInView, setIsInView] = useState(false);

  // Dynamic CMS metadata extraction with robust fallbacks
  const meta = section?.meta || {};
  const activeVideoRaw = meta.video_url || section?.media_url || videoSrc;
  const activePosterRaw = meta.poster_url || posterSrc;
  const activeVideo = resolveMediaUrl(activeVideoRaw) || '/assets/videos/hex-engineering-showcase.mp4';
  const activePoster = resolveMediaUrl(activePosterRaw) || '/assets/about-factory.webp';

  const defaultTitle = isArabic
    ? 'معايير التصنيع والتدفق الهوائي في مختبرات ومصانع HEX'
    : 'Precision Manufacturing & Airflow Dynamics at HEX Facilities';
  const displayTitle = (isArabic ? section?.title_ar : section?.title_en) || section?.title || defaultTitle;

  const defaultSubtitle = isArabic
    ? 'المركز الهندسي والإنتاجي // جولة تقنية مرئية'
    : 'HEX ADVANCED ENGINEERING // VIRTUAL TECHNICAL TOUR';
  const displaySubtitle = (isArabic ? section?.subtitle_ar : section?.subtitle_en) || section?.subtitle || defaultSubtitle;

  const defaultContent = isArabic
    ? 'شاهد خطوط الإنتاج المؤتمتة ومختبرات الفحص الميكانيكي ومعايرة معدلات التدفق CFM المعتمدة وفق كود البناء السعودي SBC 501 والمواصفات القياسية SASO.'
    : 'Experience automated production lines, acoustic testing chambers, and aerodynamic airflow calibration accredited under Saudi Building Code SBC 501 and SASO certifications.';
  const displayContent = (isArabic ? section?.content_ar : section?.content_en) || section?.content || defaultContent;

  // Feature cards from CMS or default
  const defaultCards = [
    {
      icon: 'verified',
      title_ar: 'مطابقة كود SBC 501 وساسو',
      title_en: 'SBC 501 & SASO Compliance',
      desc_ar: 'معايرة ديناميكية هوائية نفقية تضمن تحقيق معدلات تدفق دقيقة معتمدة رسمياً.',
      desc_en: 'Wind tunnel aerodynamic calibration ensuring certified airflow curves with zero variance.',
    },
    {
      icon: 'precision_manufacturing',
      title_ar: 'خطوط إنتاج مؤتمتة CNC',
      title_en: 'Automated Robotic CNC',
      desc_ar: 'تشكيل معادن ليزري عالي الدقة وموازنة دوران توربينية تمنع الاهتزاز والضوضاء.',
      desc_en: 'High-precision laser cutting and dynamic impeller balancing for whisper-quiet operation.',
    },
    {
      icon: 'graphic_eq',
      title_ar: 'غرف فحص العزل الصوتي',
      title_en: 'Acoustic Sound Testing',
      desc_ar: 'قياس انبعاثات الصوت في حجرات معزولة لضمان مستويات هدوء قياسية حتى 0.8 سون.',
      desc_en: 'Sound emission testing in anechoic chambers ensuring quiet performance down to 0.8 Sones.',
    },
  ];
  const featureCards = Array.isArray(meta.feature_cards) && meta.feature_cards.length > 0 ? meta.feature_cards : defaultCards;

  // Lazy-load video source and playback only when approaching viewport (saves 3.5MB on initial load!)
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            if (videoRef.current) {
              videoRef.current.play().catch(() => {});
            }
          } else {
            if (videoRef.current) {
              videoRef.current.pause();
            }
          }
        });
      },
      { rootMargin: '300px' }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="engineering-media-showcase"
      data-cms-section="home_media_video"
      ref={containerRef}
      className="relative w-full py-16 sm:py-20 md:py-28 bg-surface-container-lowest border-b border-surface-container-high/70 overflow-hidden"
    >
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -right-20 w-[450px] h-[450px] bg-primary/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 -left-20 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-[1440px] mx-auto px-margin relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/15 border border-secondary/30 text-secondary shadow-[0_2px_12px_rgba(245,166,35,0.1)] mb-4">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span className="font-label-technical text-xs font-bold uppercase tracking-wider">
              {displaySubtitle}
            </span>
          </div>

          {/* Heading */}
          <h2 className="font-display-hero text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-on-surface leading-[1.25] tracking-tight text-balance mb-4">
            {displayTitle}
          </h2>

          {/* Description */}
          <p className="font-body-md text-sm sm:text-base text-tertiary leading-relaxed max-w-2xl text-balance">
            {displayContent}
          </p>
        </div>

        {/* Video Frame Container */}
        <div className="relative w-full max-w-5xl mx-auto rounded-2xl sm:rounded-3xl overflow-hidden bg-black border border-surface-container-high/80 shadow-[0_24px_60px_rgba(15,23,42,0.35)]">
          <div className="relative aspect-[16/9] w-full bg-black overflow-hidden flex items-center justify-center">
            <video
              ref={videoRef}
              src={isInView ? activeVideo : undefined}
              // A built-in stock picture is not shown before the video: it looks like an old video's leftover
              poster={activePoster.startsWith('/assets/') ? undefined : activePoster}
              autoPlay
              muted
              loop
              playsInline
              preload="none"
              className="w-full h-full object-cover pointer-events-none select-none"
            >
              <track kind="captions" src="data:text/vtt,WEBVTT" label={isArabic ? 'العربية' : 'English'} default />
            </video>
          </div>
        </div>

        {/* 3 Technical Features Micro-Cards Grid below video */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12 max-w-5xl mx-auto">
          {featureCards.map((card: any, idx: number) => {
            const icon = card.icon || (idx === 0 ? 'verified' : idx === 1 ? 'precision_manufacturing' : 'graphic_eq');
            const title = (isArabic ? card.title_ar : card.title_en) || card.title || '';
            const desc = (isArabic ? card.desc_ar : card.desc_en) || card.desc || '';
            const badgeBg = idx === 0 ? 'bg-primary-container/15 text-primary-container' : idx === 1 ? 'bg-secondary/15 text-secondary' : 'bg-emerald-500/15 text-emerald-500';

            return (
              <div key={idx} className="p-4 sm:p-5 rounded-2xl bg-surface-container-low border border-surface-container-high/70 flex items-start gap-3.5 shadow-sm">
                <div className={`p-2 sm:p-2.5 rounded-xl ${badgeBg} shrink-0`}>
                  <span className="material-symbols-outlined text-xl sm:text-2xl">{icon}</span>
                </div>
                <div>
                  <h3 className="font-body-sm font-bold text-on-surface text-sm sm:text-base mb-1">
                    {title}
                  </h3>
                  <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
