'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import LazyImage from '@/components/LazyImage';
import { Loader2 } from 'lucide-react';

export default function ArabicHome() {
  // CFM Calculator state
  const [cfmLength, setCfmLength] = useState<number>(4.0);
  const [cfmWidth, setCfmWidth] = useState<number>(3.5);
  const [cfmHeight, setCfmHeight] = useState<number>(3.0);
  const [cfmUsage, setCfmUsage] = useState<number>(18);
  const [isCalculating, setIsCalculating] = useState(false);

  const volumeM3 = cfmLength * cfmWidth * cfmHeight;
  const volumeCuFt = volumeM3 * 35.3147;
  const calculatedCFM = Math.round((volumeCuFt * cfmUsage) / 60);

  let suggestedModel = 'HEX FAN PRO 200';
  let suggestedModelSub = 'سعة سحب حتى 600 CFM • كتم صوتي < 26dB';
  if (calculatedCFM <= 250) {
    suggestedModel = 'HEX SILENT AIR 150';
    suggestedModelSub = 'سعة سحب حتى 280 CFM • فائق الهدوء < 22dB';
  } else if (calculatedCFM <= 550) {
    suggestedModel = 'HEX FAN PRO 200';
    suggestedModelSub = 'سعة سحب حتى 600 CFM • كتم صوتي < 26dB';
  } else if (calculatedCFM <= 920) {
    suggestedModel = 'HEX RAPTOR 900';
    suggestedModelSub = 'سعة سحب حتى 920 CFM • ضغط استاتيكي عالي';
  } else {
    suggestedModel = 'HEX RAPTOR 1300 / TORNADO';
    suggestedModelSub = 'سعة سحب خارقة حتى 1,350 CFM • اعتماد صناعي ثقيل';
  }

  // Consultation form state
  const [consultSubmitted, setConsultSubmitted] = useState(false);
  const [consultSubmitting, setConsultSubmitting] = useState(false);
  const [activeWaterCategory, setActiveWaterCategory] = useState(0);

  return (
    <div className="ar-home w-full">
      {/* ================= SECTION 0: HERO ================= */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest pt-8 pb-12 sm:py-12 md:py-space-xl">
        <div className="absolute -top-32 right-1/4 w-[320px] h-[320px] sm:w-[580px] sm:h-[580px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="absolute top-1/2 left-10 w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-[1440px] mx-auto px-margin relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            {/* Column: Text copy & CTAs (7 Cols) */}
            <div className="lg:col-span-7 flex flex-col items-start gap-space-md">
              {/* Top Sub-Badge */}
              {/* <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-container-high text-on-surface shadow-[0_0_24px_rgba(245,166,35,0.18)]">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
                </span>
                <span className="font-label-technical text-[11px] sm:text-label-technical text-secondary uppercase font-bold tracking-wider">
                  الأداء الأمثل • OPTIMAL PERFORMANCE
                </span>
              </div> */}

              {/* Highlight Subheadline in Warm Gold */}
              <p className="font-headline-md text-headline-sm sm:text-headline-md text-secondary font-bold tracking-tight">
                قيمة أكثر انسجاماً، حيث تلتقي جودة التصميم بكفاءة الأداء
              </p>

              {/* Main H1 Title */}
              <h1 className="font-display-hero text-display-hero-mobile md:text-display-hero text-on-surface font-bold leading-[1.25] md:leading-[1.15] tracking-tight">
                علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات
              </h1>

              {/* Supporting Lead Paragraph */}
              <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary leading-relaxed max-w-2xl">
                نبتكر حلولاً هندسية متكاملة في أنظمة التهوية الميكانيكية وتدفق المياه وفق أعلى المعايير السعودية والدولية المعتمدة، للمشاريع السكنية والتجارية الكبرى.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-space-sm pt-2 w-full sm:w-auto">
                <Link
                  href="/products"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-container text-on-primary-container font-body-md text-body-md font-bold shadow-[0_0_28px_rgba(229,25,36,0.45)] hover:bg-inverse-primary transition-all group"
                >
                  <span>اكتشف المزيد</span>
                  <span className="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">
                    arrow_back
                  </span>
                </Link>
                <Link
                  href="/cfm-calculator"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-container-high text-on-surface font-body-md text-body-md font-semibold hover:bg-surface-bright transition-all shadow-md"
                >
                  <span className="material-symbols-outlined text-secondary text-lg">calculate</span>
                  <span>حساب قدرة التهوية CFM</span>
                </Link>
              </div>

              {/* Quick trust anchors */}
              <div className="grid grid-cols-3 gap-3 sm:gap-space-md pt-space-md w-full max-w-xl">
                <div className="flex flex-col gap-0.5">
                  <span className="font-label-metric text-label-metric text-secondary">SBC CODE</span>
                  <span className="font-body-sm text-body-sm text-on-surface font-semibold">مطابق لكود البناء</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label-metric text-label-metric text-primary-container">WARRANTY</span>
                  <span className="font-body-sm text-body-sm text-on-surface font-semibold">ضمان استبدال 5 سنوات</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="font-label-metric text-label-metric text-secondary">EFFICIENCY</span>
                  <span className="font-body-sm text-body-sm text-on-surface font-semibold">تصنيف طاقة فئة A+</span>
                </div>
              </div>
            </div>

            {/* Column: Visual Centerpiece 3D Mockup Frame (5 Cols) */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full rounded-xl overflow-hidden bg-surface-container-low shadow-[0_20px_50px_rgba(15,23,42,0.08)] p-2">
                <div className="relative w-full aspect-[4/4] sm:aspect-[4/4.8] rounded-lg overflow-hidden bg-surface-container-lowest">
                  <Image
                    src="/assets/hero.webp"
                    alt="High-tech industrial rendering of advanced HVAC ducted ventilation fans"
                    fill
                    className="object-cover"
                    priority
                  />
                  {/* Tech overlay HUD */}
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest via-surface-container-lowest/30 to-transparent flex flex-col justify-between p-space-md">
                    <div className="flex items-center justify-between w-full">
                      <span className="font-label-technical text-label-technical px-2.5 py-1 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-md">
                        SYS.REV // 2025.4
                      </span>
                      <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-primary-container text-on-primary-container font-bold">
                        ONLINE ACTIVE
                      </span>
                    </div>
                    <div className="space-y-space-xs bg-surface-container-high/90 backdrop-blur-md p-space-sm rounded-lg shadow-xl">
                      <div className="flex items-center justify-between text-tertiary">
                        <span className="font-body-sm text-body-sm text-on-surface font-semibold">
                          كفاءة تدفق الهواء المتزامنة
                        </span>
                        <span className="font-label-technical text-label-technical text-secondary">98.4%</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-surface-container-lowest overflow-hidden flex">
                        <div className="h-full bg-primary-container w-[72%]"></div>
                        <div className="h-full bg-secondary w-[20%]"></div>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 font-label-metric text-[10px] sm:text-label-metric text-tertiary pt-1">
                        <span>1,300 CFM MAX</span>
                        <span className="text-on-surface font-semibold">&lt; 28 dB SILENT</span>
                        <span>SASO REG. SA-889</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Micro Metric Tag */}
                <div className="absolute -bottom-4 right-3 sm:-right-4 bg-surface-container-high p-space-sm rounded-lg shadow-2xl flex items-center gap-space-sm">
                  <div className="w-10 h-10 rounded-lg bg-primary-container/20 flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined">verified</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm text-on-surface font-bold">معتمد للمشاريع الكبرى</span>
                    {/* <span className="font-label-metric text-label-metric text-tertiary">NEOM • RIYADH METRO</span> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 1: TRUST & DEPTH ================= */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
            <div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                نؤمن بأن جودة الاختيار تعتمد على عمق التجربة
              </h2>
              <p className="font-body-md text-body-md text-tertiary mt-1">
                أكثر من 1,500 مشروع نوعي في مختلف مدن المملكة، من الرياض وجدة والدمام إلى نيوم.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-label-metric text-label-metric px-3 py-1.5 rounded-full bg-secondary/15 text-secondary font-bold">
                50,000+ وحدة مثبتة سنوياً
              </span>
            </div>
          </div>

          {/* Trust Badges & Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            <div className="bg-surface-container-low p-space-md rounded-xl shadow-md flex items-start gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">approval</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">اعتماد استشاري</h3>
                <p className="font-body-sm text-body-sm text-tertiary mt-1">
                  معتمد لدى كبرى المكاتب الاستشارية والهندسية السعودية.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low p-space-md rounded-xl shadow-md flex items-start gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-primary-container/15 text-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">verified_user</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">مطابقة SASO</h3>
                <p className="font-body-sm text-body-sm text-tertiary mt-1">
                  مطابق لكافة اللوائح الفنية لهيئة المواصفات السعودية.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low p-space-md rounded-xl shadow-md flex items-start gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">inventory_2</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">توريد مباشر</h3>
                <p className="font-body-sm text-body-sm text-tertiary mt-1">
                  مستودعات مركزية في الرياض وجدة والدمام لتوريد فوري.
                </p>
              </div>
            </div>

            <div className="bg-surface-container-low p-space-md rounded-xl shadow-md flex items-start gap-space-sm">
              <div className="w-12 h-12 rounded-lg bg-primary-container/15 text-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-2xl">military_tech</span>
              </div>
              <div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">ستانلس ستيل 304</h3>
                <p className="font-body-sm text-body-sm text-tertiary mt-1">
                  سبيكة مقاومة للأملاح والصدأ تدوم لعقود.
                </p>
              </div>
            </div>
          </div>

          {/* Core Component Showcase Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-sm pt-2">
            <div className="bg-surface-container p-space-sm rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined">filter_alt</span>
              </div>
              <div className="flex flex-col">
                <span className="font-body-sm text-body-sm text-on-surface font-bold">فلاتر مياه ذكية</span>
                <span className="font-label-metric text-label-metric text-tertiary">تنقية ميكرونية 5 مراحل</span>
              </div>
            </div>

            <div className="bg-surface-container p-space-sm rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">mode_fan</span>
              </div>
              <div className="flex flex-col">
                <span className="font-body-sm text-body-sm text-on-surface font-bold">مراوح سحب سقفية</span>
                <span className="font-label-metric text-label-metric text-tertiary">محركات صامتة EC</span>
              </div>
            </div>

            <div className="bg-surface-container p-space-sm rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-primary-container">
                <span className="material-symbols-outlined">volume_off</span>
              </div>
              <div className="flex flex-col">
                <span className="font-body-sm text-body-sm text-on-surface font-bold">مواسير عزل صوتي</span>
                <span className="font-label-metric text-label-metric text-tertiary">ثلاثية الطبقات وكاتمة للصوت</span>
              </div>
            </div>

            <div className="bg-surface-container p-space-sm rounded-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded bg-surface-container-lowest flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined">grid_view</span>
              </div>
              <div className="flex flex-col">
                <span className="font-body-sm text-body-sm text-on-surface font-bold">صفايات أرضية فاخرة</span>
                <span className="font-label-metric text-label-metric text-tertiary">صمام مغناطيسي مانع للروائح</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 2: WATER SYSTEMS ================= */}
      <section className="w-full bg-surface-container-lowest py-12 md:py-space-xl" id="water-systems">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md">
            <div className="space-y-space-xs">
              <div className="flex items-center gap-2">
                <span className="h-1 w-8 bg-primary-container rounded-full"></span>
                <span className="font-label-metric text-label-metric text-primary-container uppercase font-bold">
                  HYDRAULIC ENGINEERING
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                حلول وضوابط أنظمة المياه المتكاملة
              </h2>
              <p className="font-body-md text-body-md text-tertiary max-w-xl">
                هندسة متطورة لإدارة السوائل والصرف الصحي الداخلي بأعلى كفاءة هيدروليكية ومواد مصنعة لمقاومة التآكل الكيميائي.
              </p>
            </div>

            {/* Categories Pill Bar */}
            <div className="flex max-w-full overflow-x-auto p-1 rounded-full bg-surface-container-high self-start md:self-auto gap-1">
              {['معالجة وتصفية', 'نقل وضخ', 'تسخين فوري', 'تصريف ستانلس ستيل'].map((cat, idx) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveWaterCategory(idx)}
                  className={`shrink-0 whitespace-nowrap px-4 py-1.5 rounded-full font-body-sm text-body-sm transition-all cursor-pointer ${
                    activeWaterCategory === idx
                      ? 'bg-primary-container text-on-primary-container font-bold shadow-md'
                      : 'text-tertiary hover:text-on-surface'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Water Product Cards (4 Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            {/* Card 1: Drain */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-[0_0_24px_rgba(229,25,36,0.15)] transition-all">
              <div>
                <div className="relative w-full aspect-[4/3] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/drain.webp"
                    alt="Brushed stainless steel 304 luxury linear floor drain"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    SS 304 GRADE
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    صفايات أرضية فاخرة ستانلس ستيل 304
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    مزوّدة بصمام مغناطيسي يمنع ارتداد الروائح والحشرات تماماً، مع تدفق تصريف عالٍ يصل إلى 60 لتر/دقيقة.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      مقاومة كيميائية
                    </span>
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      سهولة التنظيف
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/floor-drain-304"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-body-sm font-bold hover:bg-inverse-primary transition-all"
                >
                  <span>اكتشف المزيد</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                </Link>
              </div>
            </div>

            {/* Card 2: Filter */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-[0_0_24px_rgba(229,25,36,0.15)] transition-all">
              <div>
                <div className="relative w-full aspect-[4/3] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/filter.webp"
                    alt="Multi-stage central water filtration system"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    5-STAGE NANO
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    فلاتر تنقية ومعالجة مركزية متعددة المراحل
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    تنقية ميكرونية شاملة من الشوائب والكلور والمعادن الثقيلة، تحمي تمديدات المبنى وأجهزته من الترسبات.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      مقياس ضغط رقمي
                    </span>
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      صيانة سريعة
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/multi-stage-filtration"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-body-sm font-bold hover:bg-inverse-primary transition-all"
                >
                  <span>اكتشف المزيد</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                </Link>
              </div>
            </div>

            {/* Card 3: Pump */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-[0_0_24px_rgba(229,25,36,0.15)] transition-all">
              <div>
                <div className="relative w-full aspect-[4/3] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/pump.webp"
                    alt="Smart water booster pump with integrated inverter drive"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container-lowest/80 text-primary-container backdrop-blur-sm">
                    INVERTER VFD
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    مضخات رفع وضغط ذكية فائقة الهدوء
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    محرك بتردد متغير (VFD) يضبط ضغط الماء تلقائياً حسب الاستهلاك، بتوفير في الكهرباء يصل إلى 50% ومستوى صوت لا يتجاوز 45 dB.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      تحكم مستمر
                    </span>
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      حماية التشغيل الجاف
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/smart-lifting-pumps"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-body-sm font-bold hover:bg-inverse-primary transition-all"
                >
                  <span>اكتشف المزيد</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                </Link>
              </div>
            </div>

            {/* Card 4: Heater */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-[0_0_24px_rgba(229,25,36,0.15)] transition-all">
              <div>
                <div className="relative w-full aspect-[4/3] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/heater.webp"
                    alt="Compact tankless instant electric water heater"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    DUAL SAFETY
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    سخانات فورية مدمجة عالية الأمان
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    تسخين لحظي للماء عند الطلب دون هدر للطاقة، مع ثرموستات مزدوج وعزل كهربائي كامل معتمد من هيئة المواصفات السعودية.
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      عنصر نحاسي خالص
                    </span>
                    <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                      فوري بدون خزان
                    </span>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/instant-water-heaters"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-body-sm font-bold hover:bg-inverse-primary transition-all"
                >
                  <span>اكتشف المزيد</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 3: INTERNAL VENTILATION ================= */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            {/* Column: Detail copy (6 Cols) */}
            <div className="lg:col-span-6 space-y-space-md">
              <div className="inline-flex items-start sm:items-center gap-2 px-3 py-1.5 rounded bg-secondary/15 text-secondary font-label-technical text-label-technical">
                <span className="material-symbols-outlined text-base">air</span>
                <span>أنظمة هندسية معتمدة • ACOUSTIC ENGINEERING</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                أنظمة التهوية الداخلية المتطورة
              </h2>
              <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary leading-relaxed">
                تؤمن أنظمة التهوية وتجديد الهواء حماية معززة لصحة وراحة الإنسان داخل المباني التي تحتاج بطبيعتها إلى هواء نقي ومتجدد نظراً للظروف العصرية المحاطة بها جميع المباني بمختلف أنواعها واستخداماتها.
              </p>
              <p className="font-body-md text-body-md text-tertiary leading-relaxed">
                ندرك مدى أهمية أن تكون هذه الأنظمة تعمل بأقصى كفاءة لتأمين أداء اقتصادي فعال مع الحفاظ على أقل مستوى صوتي ممكن.
              </p>

              {/* Spec Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm pt-2">
                <div className="p-space-sm rounded-lg bg-surface-container-low border border-surface-container-high flex items-center gap-3">
                  <div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-2xl">speed</span>
                  </div>
                  <div>
                    <span className="font-headline-sm text-headline-sm text-on-surface font-bold">EC MOTOR</span>
                    <p className="font-body-sm text-body-sm text-tertiary">محركات تيار مستمر موفرة للطاقة</p>
                  </div>
                </div>

                <div className="p-space-sm rounded-lg bg-surface-container-low border border-surface-container-high flex items-center gap-3">
                  <div className="w-12 h-12 rounded bg-surface-container flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined text-2xl">volume_down</span>
                  </div>
                  <div>
                    <span className="font-headline-sm text-headline-sm text-on-surface font-bold">18-22 dB</span>
                    <p className="font-body-sm text-body-sm text-tertiary">أهدأ من الهمس مع عزل هيدروديناميكي</p>
                  </div>
                </div>
              </div>

              {/* Tag Pills */}
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="font-label-technical text-label-technical px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface">
                  مستوى صوت فائق الهدوء
                </span>
                <span className="font-label-technical text-label-technical px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface">
                  ضغط استاتيكي مرتفع
                </span>
                <span className="font-label-technical text-label-technical px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface">
                  محرك EC موفر للطاقة
                </span>
                <span className="font-label-technical text-label-technical px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface">
                  سهولة التركيب والصيانة
                </span>
              </div>
            </div>

            {/* Column: Visual Cutaway Diagram (6 Cols) */}
            <div className="lg:col-span-6 relative">
              <div className="relative rounded-xl overflow-hidden bg-surface-container-low p-2 shadow-2xl">
                <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden bg-surface-container-lowest">
                  <LazyImage src="/assets/ventilation.webp"
                    alt="Cutaway architectural 3D view of luxury villa ceiling with HEX ventilation inline ducts"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-3 right-3 flex flex-col gap-1">
                    <span className="font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/90 text-on-surface font-bold backdrop-blur-sm">
                      أنظمة التهوية وتجديد الهواء
                    </span>
                    <span className="font-label-metric text-label-metric px-2.5 py-0.5 rounded bg-secondary/80 text-on-secondary backdrop-blur-sm">
                      حماية معززة لصحة وراحة الإنسان
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 left-3 bg-surface-container-lowest/85 backdrop-blur-md p-2 rounded flex items-center justify-between text-on-surface">
                    <span className="font-body-sm text-body-sm font-semibold">
                      تصميم هندسي متكامل ومخفي داخل الأسقف المستعارة
                    </span>
                    <span className="font-label-technical text-label-technical text-primary font-bold">HEX INLINE</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                  <div className="p-2 rounded bg-surface-container">
                    <span className="font-label-metric text-label-metric text-tertiary block">تدفق هواء مستمر</span>
                    <span className="font-headline-sm text-headline-sm font-bold text-secondary">99.2%</span>
                  </div>
                  <div className="p-2 rounded bg-surface-container">
                    <span className="font-label-metric text-label-metric text-tertiary block">معدل استهلاك</span>
                    <span className="font-headline-sm text-headline-sm font-bold text-on-surface">38W</span>
                  </div>
                  <div className="p-2 rounded bg-surface-container">
                    <span className="font-label-metric text-label-metric text-tertiary block">عزل اهتزاز</span>
                    <span className="font-headline-sm text-headline-sm font-bold text-primary">0.02 mm/s</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 4: KITCHEN HOODS ================= */}
      <section className="w-full bg-surface-container-lowest py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-sm">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-1 w-8 bg-primary-container rounded-full"></span>
                <span className="font-label-metric text-label-metric text-primary-container uppercase font-bold">
                  HEX HOOD SERIES
                </span>
              </div>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold mt-1">
                شفاطات المطابخ الاحترافية (HEX HOOD)
              </h2>
              <p className="font-body-md text-body-md text-tertiary mt-1">
                قوة سحب عالية بتصميم عصري وألواح ستانلس ستيل مقاومة للدهون والشحوم.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-label-metric text-label-metric px-3 py-1.5 rounded-full bg-surface-container text-tertiary">
                استخدام منزلي وتجاري
              </span>
            </div>
          </div>

          {/* 3 Hood Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-space-md">
            {/* Hood 1: Premium */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-2xl transition-all">
              <div>
                <div className="relative w-full aspect-[16/10] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/hood-premium.webp"
                    alt="KH9035L Kitchen Hood"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    STAINLESS STEEL 304
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label-metric text-label-metric text-primary-container font-bold">
                      موديل عالي الأداء
                    </span>
                    <span className="font-label-metric text-label-metric text-tertiary">KH9035L</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    موديل KH9035L فائق الأداء
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    لوحة تحكم زجاجية سوداء مع شاشة لمس ذكية، محرك توربيني ثنائي بقدرة سحب 1,200 CFM مع مستشعر حركة ذكي للتحكم بدون لمس.
                  </p>
                  <div className="space-y-1 pt-1 font-body-sm text-body-sm text-tertiary">
                    <div className="flex items-center justify-between">
                      <span>سحب خارق:</span>
                      <span className="font-label-technical text-label-technical text-on-surface font-semibold">1,200 CFM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>مستوى ضوضاء:</span>
                      <span className="font-label-technical text-label-technical text-secondary font-semibold">&lt; 48 dB</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>نوع التحكم:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">إيماءات ذكية بدون لمس</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/hood-premium"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container text-on-surface font-body-sm text-body-sm font-semibold hover:bg-surface-container-high transition-all"
                >
                  <span>عرض المواصفات الفنية</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                </Link>
              </div>
            </div>

            {/* Hood 2: T-Shape */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-2xl transition-all">
              <div>
                <div className="relative w-full aspect-[16/10] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/hood-tshape.webp"
                    alt="KH9074T Kitchen Hood"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    T-SHAPE DESIGN
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label-metric text-label-metric text-secondary font-bold">
                      تصميم حرف T
                    </span>
                    <span className="font-label-metric text-label-metric text-tertiary">KH9074T</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    موديل KH9074T بتصميم حرف T
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    هيكل من الفولاذ المصقول المقاوم للبصمات، فلاتر بافل معدنية احترافية قابلة للغسل في غسالة الصحون، وإضاءة LED شريطية موفرة للطاقة.
                  </p>
                  <div className="space-y-1 pt-1 font-body-sm text-body-sm text-tertiary">
                    <div className="flex items-center justify-between">
                      <span>قدرة سحب:</span>
                      <span className="font-label-technical text-label-technical text-on-surface font-semibold">1,000 CFM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>الفلاتر:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">بافل ستانلس ستيل تجاري</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>الإضاءة:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">شريط LED مدمج</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/hood-tshape"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container text-on-surface font-body-sm text-body-sm font-semibold hover:bg-surface-container-high transition-all"
                >
                  <span>عرض المواصفات الفنية</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                </Link>
              </div>
            </div>

            {/* Hood 3: Compact */}
            <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg flex flex-col justify-between group hover:shadow-2xl transition-all">
              <div>
                <div className="relative w-full aspect-[16/10] bg-surface-container-high overflow-hidden">
                  <LazyImage src="/assets/hood-compact.webp"
                    alt="KH6020S Kitchen Hood"
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 font-label-metric text-label-metric px-2.5 py-1 rounded bg-surface-container-lowest/80 text-secondary backdrop-blur-sm">
                    COMPACT BUILT-IN
                  </span>
                </div>
                <div className="p-space-md space-y-space-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-label-metric text-label-metric text-primary-container font-bold">
                      مدمج مخفي
                    </span>
                    <span className="font-label-metric text-label-metric text-tertiary">KH6020S</span>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold group-hover:text-primary transition-colors">
                    موديل KH6020S المدمج فائق الهدوء
                  </h3>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    تصميم مدمج بالكامل داخل خزائن المطبخ، مثالي للمطابخ الحديثة والمساحات الذكية مع محرك سحب هادئ وسهل الصيانة.
                  </p>
                  <div className="space-y-1 pt-1 font-body-sm text-body-sm text-tertiary">
                    <div className="flex items-center justify-between">
                      <span>قدرة سحب:</span>
                      <span className="font-label-technical text-label-technical text-on-surface font-semibold">650 CFM</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>التركيب:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">مخفي داخل الخزانة بالكامل</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>الفلتر:</span>
                      <span className="font-body-sm text-body-sm text-on-surface">ألومنيوم متعدد الطبقات</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-space-md pt-0">
                <Link
                  href="/products/hood-compact"
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-surface-container text-on-surface font-body-sm text-body-sm font-semibold hover:bg-surface-container-high transition-all"
                >
                  <span>عرض المواصفات الفنية</span>
                  <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 5: ROOF FANS & TECHNICAL TABLE ================= */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-lg">
          <div className="space-y-space-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-label-metric text-label-metric px-2.5 py-1 rounded bg-secondary text-on-secondary font-bold">
                HEAVY DUTY
              </span>
              <span className="font-label-metric text-label-metric px-2.5 py-1 rounded bg-primary-container text-on-primary-container font-bold">
                INDUSTRIAL VENTILATION
              </span>
            </div>
            <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
              مراوح الأسطح الصناعية والتجارية (ROOF FANS)
            </h2>
            <p className="font-body-md text-body-md text-tertiary max-w-3xl">
              مصممة لتحمل المناخ الصحراوي القاسي ودرجات الحرارة العالية والعواصف الرملية، لتعمل بكفاءة مستمرة في المباني والمطاعم والمستودعات.
            </p>
          </div>

          {/* Roof Fan Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            {/* Raptor */}
            <div className="bg-surface-container-low rounded-xl p-space-md shadow-lg flex flex-col sm:flex-row gap-space-md items-center group">
              <div className="space-y-space-xs flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                    طاردة مركزية
                  </span>
                  <span className="font-label-metric text-label-metric text-secondary font-bold">
                    CENTRIFUGAL ROOF COWL
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">HEX RAPTOR 1300</h3>
                <p className="font-body-sm text-body-sm text-tertiary">
                  مروحة سحب طاردة مركزية للأماكن التجارية والمطاعم ذات الأحمال العالية. غطاء ألومنيوم مسحوب عالي المتانة ومقاوم للتآكل.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs text-tertiary">
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">سعة: 1,850 CFM</span>
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">ضغط: 380 Pa</span>
                </div>
              </div>
              <div className="relative w-44 h-44 shrink-0 rounded-lg overflow-hidden bg-surface-container-high">
                <LazyImage src="/assets/fan-raptor.webp"
                  alt="HEX RAPTOR 1300"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
            </div>

            {/* Tornado */}
            <div className="bg-surface-container-low rounded-xl p-space-md shadow-lg flex flex-col sm:flex-row gap-space-md items-center group">
              <div className="space-y-space-xs flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-label-metric text-label-metric px-2 py-0.5 rounded bg-surface-container text-tertiary">
                    تفريغ رأسي
                  </span>
                  <span className="font-label-metric text-label-metric text-primary-container font-bold">
                    VERTICAL DISCHARGE
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">HEX TORNADO-1200</h3>
                <p className="font-body-sm text-body-sm text-tertiary">
                  مروحة تفريغ رأسي علوية مصممة لإبعاد الدخان والأبخرة الحارة عن أسطح المباني والمطابخ المركزية والمصانع.
                </p>
                <div className="pt-2 flex flex-wrap gap-2 text-xs text-tertiary">
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">سعة: 2,800 CFM</span>
                  <span className="px-2.5 py-1 rounded bg-surface-container font-label-technical">ضغط: 450 Pa</span>
                </div>
              </div>
              <div className="relative w-44 h-44 shrink-0 rounded-lg overflow-hidden bg-surface-container-high">
                <LazyImage src="/assets/fan-tornado.webp"
                  alt="HEX TORNADO-1200"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform"
                />
              </div>
            </div>
          </div>

          {/* Technical Comparison Table */}
          <div className="bg-surface-container-low rounded-xl overflow-hidden shadow-lg border border-surface-container-high">
            <div className="overflow-x-auto">
              <table className="w-full text-right font-body-sm text-body-sm border-collapse min-w-[650px]">
                <thead>
                  <tr className="bg-surface-container-high text-tertiary font-label-technical text-label-technical">
                    <th className="p-4 font-bold">الموديل</th>
                    <th className="p-4 font-bold">نوع المحرك / القدرة</th>
                    <th className="p-4 font-bold">تدفق الهواء (CFM / m³/h)</th>
                    <th className="p-4 font-bold">الضغط الاستاتيكي (Pa)</th>
                    <th className="p-4 font-bold">مستوى الصوت (dB(A))</th>
                    <th className="p-4 font-bold">الضمان</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-container-high">
                  <tr className="hover:bg-surface-container/50 transition-colors">
                    <td className="p-4 font-bold text-on-surface">HEX TORNADO-1200</td>
                    <td className="p-4 font-label-technical text-tertiary">EC / 1.1 kW</td>
                    <td className="p-4 font-label-technical text-secondary font-bold">2,800 / 4,750</td>
                    <td className="p-4 font-label-technical text-tertiary">450 Pa</td>
                    <td className="p-4 font-label-technical text-tertiary">58 dB</td>
                    <td className="p-4 font-label-technical text-primary-container font-bold">5 سنوات فوري</td>
                  </tr>
                  <tr className="hover:bg-surface-container/50 transition-colors">
                    <td className="p-4 font-bold text-on-surface">HEX RAPTOR 1300</td>
                    <td className="p-4 font-label-technical text-tertiary">AC Induction / 750W</td>
                    <td className="p-4 font-label-technical text-secondary font-bold">1,850 / 3,140</td>
                    <td className="p-4 font-label-technical text-tertiary">380 Pa</td>
                    <td className="p-4 font-label-technical text-tertiary">52 dB</td>
                    <td className="p-4 font-label-technical text-primary-container font-bold">5 سنوات فوري</td>
                  </tr>
                  <tr className="hover:bg-surface-container/50 transition-colors">
                    <td className="p-4 font-bold text-on-surface">HEX RAPTOR 900</td>
                    <td className="p-4 font-label-technical text-tertiary">EC / 450W</td>
                    <td className="p-4 font-label-technical text-secondary font-bold">920 / 1,560</td>
                    <td className="p-4 font-label-technical text-tertiary">310 Pa</td>
                    <td className="p-4 font-label-technical text-tertiary">46 dB</td>
                    <td className="p-4 font-label-technical text-primary-container font-bold">5 سنوات فوري</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 6: CFM CALCULATOR ================= */}
      <section className="w-full bg-surface-container-lowest py-12 md:py-space-xl" id="cfm-calculator">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="relative bg-surface-container-low rounded-xl p-space-md md:p-space-xl shadow-[0_0_36px_rgba(229,25,36,0.12)] overflow-hidden">
            <div className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-l from-transparent via-primary-container to-transparent"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-center">
              {/* Column: Form input side (7 Cols) */}
              <div className="lg:col-span-7 space-y-space-md">
                <div className="space-y-space-xs">
                  <div className="flex items-center gap-2 text-secondary font-label-technical text-label-technical">
                    <span className="material-symbols-outlined text-base">functions</span>
                    <span>CALCULATION ENGINE // CFM PRO</span>
                  </div>
                  <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                    حاسبة تدفق الهواء الموصى بها (CFM Calculator)
                  </h2>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    أدخل أبعاد الغرفة ونوع الاستخدام لحساب قدرة السحب المطلوبة وفق كود البناء السعودي (SBC 501)، واكتشف الموديل الأنسب لمشروعك فوراً.
                  </p>
                </div>

                <div className="space-y-space-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
                    {/* Length */}
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">الطول (متر)</label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="50"
                          value={cfmLength}
                          onChange={(e) => setCfmLength(parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-label-technical text-label-technical focus:outline-none focus:ring-1 focus:ring-primary-container"
                        />
                        <span className="absolute left-3 top-2.5 font-label-technical text-label-technical text-tertiary">m</span>
                      </div>
                    </div>

                    {/* Width */}
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">العرض (متر)</label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="50"
                          value={cfmWidth}
                          onChange={(e) => setCfmWidth(parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-label-technical text-label-technical focus:outline-none focus:ring-1 focus:ring-primary-container"
                        />
                        <span className="absolute left-3 top-2.5 font-label-technical text-label-technical text-tertiary">m</span>
                      </div>
                    </div>

                    {/* Height */}
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">الارتفاع (متر)</label>
                      <div className="relative">
                        <input
                          type="number"
                          step="0.1"
                          min="1"
                          max="15"
                          value={cfmHeight}
                          onChange={(e) => setCfmHeight(parseFloat(e.target.value) || 0)}
                          className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-label-technical text-label-technical focus:outline-none focus:ring-1 focus:ring-primary-container"
                        />
                        <span className="absolute left-3 top-2.5 font-label-technical text-label-technical text-tertiary">m</span>
                      </div>
                    </div>
                  </div>

                  {/* Air exchange selector */}
                  <div className="flex flex-col gap-1 pt-1">
                    <label className="font-body-sm text-body-sm text-tertiary">
                      نوع الاستخدام ومعدل تجديد الهواء في الساعة (ACH)
                    </label>
                    <select
                      value={cfmUsage}
                      onChange={(e) => setCfmUsage(parseInt(e.target.value))}
                      className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                    >
                      <option value={18}>مطبخ منزلي أو تجاري (18 دورة في الساعة)</option>
                      <option value={12}>دورات مياه رئيسية / مجمعات (12 دورة في الساعة)</option>
                      <option value={8}>مكاتب تجارية وصالات استقبال (8 دورات في الساعة)</option>
                      <option value={10}>مستودعات وورش صناعية خفيفة (10 دورات في الساعة)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Column: Live Result Display Box (5 Cols) */}
              <div className="lg:col-span-5">
                <div className="bg-surface-container p-space-md rounded-xl space-y-space-md shadow-inner text-right">
                  <div className="flex items-center justify-between">
                    <span className="font-label-technical text-label-technical text-tertiary">CALCULATION OUTPUT</span>
                    <span className="w-3 h-3 rounded-full bg-secondary animate-pulse"></span>
                  </div>

                  <div className="bg-surface-container-lowest p-space-md rounded-lg space-y-1">
                    <span className="font-body-sm text-body-sm text-tertiary block">القدرة الهوائية الموصى بها للمساحة:</span>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display-hero text-[44px] sm:text-display-hero text-secondary font-bold font-label-technical leading-none">
                        {calculatedCFM.toLocaleString()}
                      </span>
                      <span className="font-headline-sm text-headline-sm text-on-surface font-bold">CFM</span>
                    </div>
                    <span className="font-label-metric text-label-metric text-tertiary block pt-1">
                      الحجم الصافي للمساحة: <span className="font-bold">{volumeM3.toFixed(1)}</span> م³ (متر مكعب)
                    </span>
                  </div>

                  <div className="space-y-space-xs">
                    <span className="font-body-sm text-body-sm text-on-surface font-bold flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-primary text-[18px]">verified</span>
                      <span>الموديل المقترح من HEX المطابق لهذه السعة:</span>
                    </span>
                    <div className="p-space-sm rounded bg-surface-container-high flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                      <div className="flex flex-col">
                        <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                          {suggestedModel}
                        </span>
                        <span className="font-label-metric text-label-metric text-secondary">
                          {suggestedModelSub}
                        </span>
                      </div>
                      <Link
                        href="/contact"
                        className="px-3 py-1.5 rounded-full bg-primary-container text-on-primary-container font-body-sm text-body-sm font-bold hover:bg-inverse-primary transition-all whitespace-nowrap"
                      >
                        عرض الموديل
                      </Link>
                    </div>
                  </div>

                  <p className="font-label-metric text-label-metric text-tertiary">
                    * النتائج تقديرية وفق معادلات ASHRAE وكود البناء السعودي SBC، ويُنصح بمراجعتها مع مهندس مختص.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SECTION 7: WARRANTY & CONSULTATION ================= */}
      <section className="w-full bg-surface py-12 md:py-space-xl" id="quote">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-xl">
          {/* Prominent 5-Year Immediate Replacement Badge Container */}
          <div className="relative bg-gradient-to-l from-surface-container via-surface-container-low to-surface-container p-space-md sm:p-space-lg md:p-space-xl rounded-xl shadow-2xl flex flex-col md:flex-row items-center justify-between gap-space-lg overflow-hidden">
            <div className="absolute -left-20 -bottom-20 w-64 h-64 bg-secondary/15 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="flex flex-col md:flex-row items-center gap-space-lg text-center md:text-right">
              {/* Big Golden Seal */}
              <div className="w-24 h-24 rounded-2xl bg-secondary/20 flex flex-col items-center justify-center text-secondary shadow-[0_0_30px_rgba(255,185,85,0.25)] shrink-0">
                <span className="material-symbols-outlined text-4xl">workspace_premium</span>
                <span className="font-label-metric text-label-metric font-bold mt-1">5 YEARS</span>
              </div>
              <div className="space-y-space-xs">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-secondary/15 text-secondary font-label-technical text-label-technical">
                  <span>ضمان HEX الذهبي الحصري</span>
                </div>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                  استبدال فوري لمدة 5 سنوات دون انتظار الصيانة
                </h2>
                <p className="font-body-md text-body-md text-tertiary max-w-2xl leading-relaxed">
                  ثقتنا في جودة تصنيع وحدات HEX تمنحك استبدالاً فورياً من أقرب موزع معتمد في المملكة، دون انتظار الفحص أو تعطّل مشروعك.
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href="tel:+966138000000"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-secondary text-on-secondary font-body-md text-body-md font-bold shadow-lg hover:bg-secondary-fixed-dim transition-all"
              >
                <span className="material-symbols-outlined">support_agent</span>
                <span>الخط الساخن للمهندسين</span>
              </a>
            </div>
          </div>

          {/* Engineer Consultation Booking Form Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg items-start">
            <div className="lg:col-span-5 space-y-space-md">
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                احجز استشارة هندسية لمشروعك
              </h3>
              <p className="font-body-md text-body-md text-tertiary leading-relaxed">
                يراجع فريق المهندسين الميكانيكيين في HEX مخططاتك، ويقدّم جداول الكميات (BOQ) وحسابات CFM والأقطار المناسبة لمشروعك خلال 24 ساعة.
              </p>
              <div className="space-y-space-sm pt-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary-container">
                    <span className="material-symbols-outlined">call</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm text-tertiary">الرقم الموحد المباشر</span>
                    <span className="font-label-technical text-label-technical text-on-surface font-bold" dir="ltr">
                      +966 13 800 0000
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined">schedule</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-body-sm text-body-sm text-tertiary">ساعات دعم المشاريع</span>
                    <span className="font-body-sm text-body-sm text-on-surface font-bold">
                      الأحد - الخميس: 8:00 ص - 6:00 م
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Consultation Form Box */}
            <div className="lg:col-span-7 bg-surface-container-low p-space-md sm:p-space-lg rounded-xl shadow-xl">
              {consultSubmitted ? (
                <div className="p-space-md rounded-lg bg-surface-container text-secondary text-center space-y-2">
                  <span className="material-symbols-outlined text-4xl text-primary-container">check_circle</span>
                  <h4 className="font-headline-sm text-headline-sm font-bold text-on-surface">
                    تم استلام طلبكم بنجاح
                  </h4>
                  <p className="font-body-sm text-body-sm text-tertiary">
                    سيتواصل معكم مهندس مختص من HEX خلال 24 ساعة لمراجعة المخططات وتقديم عروض الأسعار.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setConsultSubmitting(true);
                    setTimeout(() => {
                      setConsultSubmitting(false);
                      setConsultSubmitted(true);
                    }, 500);
                  }}
                  className="space-y-space-sm"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">اسم المهندس أو المنشأة</label>
                      <input
                        required
                        type="text"
                        placeholder="الاسم الكامل"
                        className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">رقم الجوال</label>
                      <input
                        required
                        type="tel"
                        placeholder="05xxxxxxxx"
                        className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">المدينة / موقع المشروع</label>
                      <input
                        required
                        type="text"
                        placeholder="الرياض، جدة، نيوم..."
                        className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="font-body-sm text-body-sm text-tertiary">نوع المشروع</label>
                      <select className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container">
                        <option>فيلا سكنية خاصة</option>
                        <option>مجمع تجاري / مطاعم</option>
                        <option>مشروع فندقي أو سكني ضخم</option>
                        <option>مستودع أو منشأة صناعية</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="font-body-sm text-body-sm text-tertiary">تفاصيل الاستفسار أو المخططات</label>
                    <textarea
                      rows={3}
                      placeholder="حدد الأنظمة المطلوبة: شفاطات، مراوح أسطح، فلاتر، صفايات..."
                      className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container"
                    ></textarea>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <button
                      type="submit"
                      disabled={consultSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-body-md text-body-md font-bold shadow-md hover:bg-inverse-primary transition-all cursor-pointer disabled:opacity-75 active:scale-95"
                    >
                      {consultSubmitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin text-white" />
                          <span>جاري إرسال طلب الاستشارة...</span>
                        </>
                      ) : (
                        <span>إرسال طلب التسعيرة والاستشارة</span>
                      )}
                    </button>
                    <span className="font-label-metric text-label-metric text-tertiary">
                      استجابة هندسية سريعة
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
