'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import DistributorLeadForm from '@/components/DistributorLeadForm';
import T from '@/components/T';
import { useLanguage } from '@/context/LanguageContext';
import { getPageSections, PageSectionItem } from '@/lib/api';

export default function DistributorContent() {
  const { isArabic } = useLanguage();
  const [sections, setSections] = useState<Record<string, PageSectionItem>>({});

  useEffect(() => {
    getPageSections('distributor').then((data) => {
      if (data && Object.keys(data).length > 0) {
        setSections(data);
      }
    });
  }, []);

  const heroSec = sections['distributor_hero'];
  const benefitsSec = sections['distributor_benefits'];
  const criteriaSec = sections['distributor_criteria'];

  return (
    <div className="w-full">
      {/* 1. Hero Section with Background Banner & Glow */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest pt-10 pb-14 md:py-20 border-b border-surface-container-high/80">
        {/* Background Banner Image & Overlays */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <Image
            src={heroSec?.media_url || "/assets/about-warehouse.webp"}
            alt="HEX Central Distribution Warehousing and Logistics Hub"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105 opacity-20 dark:opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/90 to-surface-container-lowest/60 rtl:bg-gradient-to-l" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-container-lowest to-transparent" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute -top-24 right-1/4 w-[420px] h-[420px] bg-primary/10 rounded-full blur-[140px]" />
          <div className="absolute -bottom-24 left-1/3 w-[360px] h-[360px] bg-secondary/10 rounded-full blur-[130px]" />
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          {/* Top Pill */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surface-container-high border border-surface-container-highest text-secondary font-label-technical text-xs tracking-wider font-semibold">
              <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
              <span>{heroSec?.meta?.tag || "HEX COMMERCIAL PARTNERSHIP // B2B NETWORK"}</span>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-surface-container text-tertiary font-label-technical text-xs">
              <span className="material-symbols-outlined text-[15px] text-primary">verified</span>
              <span>TERRITORY PROTECTION GUARANTEED</span>
            </div>
          </div>

          {/* Headline & Subhead */}
          <div className="space-y-4 max-w-3xl">
            <h1 className="font-display-hero text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-on-surface font-bold tracking-tight leading-tight">
              {heroSec ? (
                isArabic ? (heroSec.title_ar || heroSec.title) : (heroSec.title_en || heroSec.title)
              ) : (
                <T
                  ar="انضم إلى شبكة موزعي HEX المعتمدين في كافة مناطق المملكة"
                  en="Become an Authorized HEX Distributor & Commercial Partner Across KSA"
                />
              )}
            </h1>
            <p className="font-body-lg text-sm sm:text-base md:text-lg text-tertiary leading-relaxed">
              {heroSec ? (
                isArabic ? (heroSec.subtitle_ar || heroSec.subtitle || heroSec.content_ar) : (heroSec.subtitle_en || heroSec.subtitle || heroSec.content_en)
              ) : (
                <T
                  ar="فرص تجارية استثنائية لمعارض الأدوات الصحية ومواد البناء والمقاولات: هوامش ربحية تنافسية، أجنحة عرض ديكورية مجانية، وضمان استبدال فوري 5 سنوات يمنح عملاءك الثقة التامة."
                  en="Exceptional commercial partnership for plumbing showrooms, MEP contractors and building supply merchants: high margins, complimentary showroom POS displays, and unconditional 5-year replacement warranty."
                />
              )}
            </p>
          </div>

          {/* Key Metric Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-2">
            <div className="p-3.5 sm:p-4 rounded-2xl bg-surface-container-low border border-surface-container-high/70 space-y-1">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-2xl">workspace_premium</span>
                <span className="font-label-metric text-lg sm:text-xl font-bold">5 Years</span>
              </div>
              <p className="font-label-technical text-xs text-on-surface font-bold">
                <T ar="ضمان استبدال فوري معتمد" en="Immediate Swap Warranty" />
              </p>
              <span className="font-label-metric text-[10px] text-tertiary block">
                <T ar="من المعرض مباشرة دون انتظار" en="Showroom counter direct" />
              </span>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-surface-container-low border border-surface-container-high/70 space-y-1">
              <div className="flex items-center gap-2 text-secondary">
                <span className="material-symbols-outlined text-2xl">storefront</span>
                <span className="font-label-metric text-lg sm:text-xl font-bold">Free POS</span>
              </div>
              <p className="font-label-technical text-xs text-on-surface font-bold">
                <T ar="تجهيز أجنحة العرض مجاناً" en="Complimentary POS Stands" />
              </p>
              <span className="font-label-metric text-[10px] text-tertiary block">
                <T ar="وحدات تفاعلية عصرية" en="Modern interactive displays" />
              </span>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-surface-container-low border border-surface-container-high/70 space-y-1">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-2xl">local_shipping</span>
                <span className="font-label-metric text-lg sm:text-xl font-bold">24-48h</span>
              </div>
              <p className="font-label-technical text-xs text-on-surface font-bold">
                <T ar="سرعة التوريد من المستودعات" en="Rapid Factory Dispatch" />
              </p>
              <span className="font-label-metric text-[10px] text-tertiary block">
                <T ar="مستودعات الدمام والرياض" en="Central KSA Warehouses" />
              </span>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-surface-container-low border border-surface-container-high/70 space-y-1">
              <div className="flex items-center gap-2 text-secondary">
                <span className="material-symbols-outlined text-2xl">shield</span>
                <span className="font-label-metric text-lg sm:text-xl font-bold">Exclusive</span>
              </div>
              <p className="font-label-technical text-xs text-on-surface font-bold">
                <T ar="حماية النطاق الجغرافي" en="Territory Protection" />
              </p>
              <span className="font-label-metric text-[10px] text-tertiary block">
                <T ar="عدم تضارب الموزعين" en="No dealer conflict" />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Visual Factory, Logistics & Warehouse Showcase */}
      <section className="w-full bg-surface py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-label-technical text-xs font-bold text-primary uppercase tracking-wider block">
                {isArabic ? 'بنية لوجستية وصناعية متكاملة' : 'Integrated Industrial & Logistics Power'}
              </span>
              <h2 className="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface mt-1">
                {isArabic ? 'جاهزية توريد مستمرة لدعم نمو معرضك' : 'Reliable Supply Chain to Power Your Retail Growth'}
              </h2>
            </div>
            <p className="font-body-md text-sm text-tertiary max-w-md">
              {isArabic
                ? 'نمتلك مستودعات مركزية ومختبرات فحص هندسية تضمن استمرارية توفر المنتجات وشحنها الفوري لكافة مناطق المملكة دون انقطاع.'
                : 'Centralized warehousing and ISO-certified testing facilities ensure uninterrupted stock availability across all Saudi territories.'}
            </p>
          </div>

          {/* 3-Image Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Image 1: Logistics & Central Warehouse */}
            <div className="group rounded-2xl bg-surface-container-low border border-surface-container-high overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-surface-container-high">
                <Image
                  src="/assets/about-warehouse.webp"
                  alt="HEX Central Logistics Warehouse"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 start-3 font-label-technical text-[10px] font-bold px-2.5 py-1 rounded-md bg-black/70 text-white backdrop-blur-md uppercase tracking-wider">
                  Logistics Hub
                </span>
              </div>
              <div className="p-5 space-y-1.5">
                <h3 className="font-headline-sm text-base font-bold text-on-surface">
                  {isArabic ? 'المستودعات اللوجستية المركزية' : 'Central Distribution Hubs'}
                </h3>
                <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                  {isArabic
                    ? 'طاقة استيعابية تتسع لآلاف الوحدات الجاهزة للشحن الفوري إلى معارض الموزعين في أقل من 48 ساعة.'
                    : 'Expansive inventory capacity ready for immediate dispatch to partner showrooms in under 48 hours.'}
                </p>
              </div>
            </div>

            {/* Image 2: Engineering Lab & Quality Assurance */}
            <div className="group rounded-2xl bg-surface-container-low border border-surface-container-high overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-surface-container-high">
                <Image
                  src="/assets/about-quality.webp"
                  alt="HEX Quality Assurance & SASO Lab"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 start-3 font-label-technical text-[10px] font-bold px-2.5 py-1 rounded-md bg-black/70 text-white backdrop-blur-md uppercase tracking-wider">
                  SASO &amp; SBC Lab
                </span>
              </div>
              <div className="p-5 space-y-1.5">
                <h3 className="font-headline-sm text-base font-bold text-on-surface">
                  {isArabic ? 'مختبرات الفحص والاعتماد SASO' : 'Certified Testing Laboratories'}
                </h3>
                <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                  {isArabic
                    ? 'فحص شامل وتدقيق هيدروليكي وكهربائي لكل دفعة إنتاج لضمان 0% عيوب مصنعية وراحة بال مطلقة لعملائك.'
                    : 'Zero-defect quality testing ensuring full compliance with Saudi Building Code standards and client confidence.'}
                </p>
              </div>
            </div>

            {/* Image 3: Precision Manufacturing & Automation */}
            <div className="group rounded-2xl bg-surface-container-low border border-surface-container-high overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between">
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-surface-container-high">
                <Image
                  src="/assets/about-factory.webp"
                  alt="HEX Modern Manufacturing Factory"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 start-3 font-label-technical text-[10px] font-bold px-2.5 py-1 rounded-md bg-black/70 text-white backdrop-blur-md uppercase tracking-wider">
                  Factory Lines
                </span>
              </div>
              <div className="p-5 space-y-1.5">
                <h3 className="font-headline-sm text-base font-bold text-on-surface">
                  {isArabic ? 'خطوط إنتاج متطورة' : 'Advanced Industrial Production'}
                </h3>
                <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                  {isArabic
                    ? 'تصنيع عالي الدقة بمواصفات ألمانية ومحركات نحاسية 100% مع صناديق مجلفنة مقاومة للتآكل والصدأ.'
                    : 'Precision-engineered components, 100% pure copper motors, and anti-corrosion galvanized casings.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. The 6 Core Partnership Advantages for Distributors */}
      <section className="w-full bg-surface-container-lowest py-14 sm:py-20 border-t border-b border-surface-container-high/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-label-technical text-xs font-bold text-primary uppercase tracking-wider">
              {isArabic ? 'مزايا حصرية للموزعين والشركاء' : 'Exclusive Partner Privileges'}
            </span>
            <h2 className="font-headline-md text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface">
              {isArabic ? 'لماذا يختار أصحاب المعارض شراكة HEX؟' : 'Why Showroom Owners Choose HEX?'}
            </h2>
            <p className="font-body-md text-sm sm:text-base text-tertiary">
              {isArabic
                ? 'نموذج عمل مبني على الربحية المتبادلة، الدعم التسويقي الميداني، وحماية استثماراتك في منطقتك.'
                : 'A partnership model built on shared profitability, active showroom marketing, and territorial security.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Advantage 1 */}
            <div className="p-6 rounded-2xl bg-surface-container-low border border-surface-container-high/80 space-y-3 shadow-sm hover:border-primary/40 transition-colors">
              <span className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">trending_up</span>
              </span>
              <h3 className="font-headline-sm text-lg font-bold text-on-surface">
                {isArabic ? 'هوامش ربحية مجزية وأسعار جملة تفضيلية' : 'Lucrative Profit Margins & Wholesale Pricing'}
              </h3>
              <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                {isArabic
                  ? 'باقات تسعير مصممة خصيصاً للموزعين المعتمدين تتيح لك تحقيق أعلى عائد استثماري لكل متر مربع في معرضك.'
                  : 'Tiered wholesale pricing that maximizes profitability per square meter of your retail floor.'}
              </p>
            </div>

            {/* Advantage 2 */}
            <div className="p-6 rounded-2xl bg-surface-container-low border border-surface-container-high/80 space-y-3 shadow-sm hover:border-primary/40 transition-colors">
              <span className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">verified_user</span>
              </span>
              <h3 className="font-headline-sm text-lg font-bold text-on-surface">
                {isArabic ? 'ضمان استبدال فوري 5 سنوات من المعرض' : '5-Year Showroom Direct Replacement'}
              </h3>
              <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                {isArabic
                  ? 'لا نطلب إرسال القطع للصيانة أو الانتظار؛ يستبدل المعرض القطعة فوراً للعميل وتُعوض من HEX فوراً.'
                  : 'Zero hassle replacement: exchange on the spot at your counter, backed immediately by HEX inventory.'}
              </p>
            </div>

            {/* Advantage 3 */}
            <div className="p-6 rounded-2xl bg-surface-container-low border border-surface-container-high/80 space-y-3 shadow-sm hover:border-primary/40 transition-colors">
              <span className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">store</span>
              </span>
              <h3 className="font-headline-sm text-lg font-bold text-on-surface">
                {isArabic ? 'تجهيز أجنحة العرض وستاندات الديكور مجاناً' : 'Free Interactive Showroom POS Displays'}
              </h3>
              <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                {isArabic
                  ? 'فريق HEX الميداني يقوم بتركيب منصات عرض مضاءة وتفاعلية تعرض عملياً قوة السحب ومزايا المنتجات.'
                  : 'Professional illuminated demo stands installed by our team to captivate visiting homeowners and consultants.'}
              </p>
            </div>

            {/* Advantage 4 */}
            <div className="p-6 rounded-2xl bg-surface-container-low border border-surface-container-high/80 space-y-3 shadow-sm hover:border-primary/40 transition-colors">
              <span className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">share_location</span>
              </span>
              <h3 className="font-headline-sm text-lg font-bold text-on-surface">
                {isArabic ? 'توجيه عملاء منطقتك لمعرضك مباشرة' : 'Direct Local Project Lead Forwarding'}
              </h3>
              <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                {isArabic
                  ? 'نوجه جميع استفسارات المشاريع والمستهلكين الواردة عبر موقع HEX وحملاتنا التسويقية إلى أقرب موزع معتمد.'
                  : 'Customer inquiries received from our digital marketing channels in your city are routed straight to your store.'}
              </p>
            </div>

            {/* Advantage 5 */}
            <div className="p-6 rounded-2xl bg-surface-container-low border border-surface-container-high/80 space-y-3 shadow-sm hover:border-primary/40 transition-colors">
              <span className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">local_shipping</span>
              </span>
              <h3 className="font-headline-sm text-lg font-bold text-on-surface">
                {isArabic ? 'جاهزية المخزون وسرعة الشحن 24-48 ساعة' : 'Reliable Stock Dispatch within 48h'}
              </h3>
              <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                {isArabic
                  ? 'مخزون استراتيجي ضخم في المنطقة الشرقية والوسطى لتلبية طلبيات معارضك ومشاريع عملائك دون أي تأخير.'
                  : 'Strategic buffer stock maintained in KSA central warehouses ensures your orders are dispatched promptly.'}
              </p>
            </div>

            {/* Advantage 6 */}
            <div className="p-6 rounded-2xl bg-surface-container-low border border-surface-container-high/80 space-y-3 shadow-sm hover:border-primary/40 transition-colors">
              <span className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">school</span>
              </span>
              <h3 className="font-headline-sm text-lg font-bold text-on-surface">
                {isArabic ? 'تدريب فني وهندسي معتمد لموظفيك' : 'Certified Technical & Sales Training'}
              </h3>
              <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                {isArabic
                  ? 'نزود فريق المبيعات لديك بدليل حسابات CFM واختيار السعات المناسبة وتفاصيل كود البناء لزيادة المبيعات.'
                  : 'Comprehensive training for your counter staff covering airflow sizing, MEP guidelines, and upselling.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Distributor Onboarding 4-Step Roadmap */}
      <section className="w-full bg-surface py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="font-label-technical text-xs font-bold text-primary uppercase tracking-wider">
              {isArabic ? 'آلية الانضمام والاعتماد' : 'Onboarding Roadmap'}
            </span>
            <h2 className="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface">
              {isArabic ? '4 خطوات سريعة لتصبح موزعاً معتمداً' : '4 Simple Steps to Become an Authorized Partner'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            {/* Step 1 */}
            <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-2 relative">
              <span className="font-label-metric text-2xl font-bold text-primary">01</span>
              <h3 className="font-headline-sm text-base font-bold text-on-surface">
                {isArabic ? 'تعبئة استمارة التأهيل' : 'Submit Application'}
              </h3>
              <p className="font-body-sm text-xs text-tertiary">
                {isArabic ? 'تعبئة النموذج أدناه ببيانات منشأتك والمدينة المستهدفة (تستغرق دقيقة واحدة).' : 'Complete the business qualification form below with your company profile.'}
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-2 relative">
              <span className="font-label-metric text-2xl font-bold text-secondary">02</span>
              <h3 className="font-headline-sm text-base font-bold text-on-surface">
                {isArabic ? 'دراسة الملف والتواصل' : 'Review & Verification'}
              </h3>
              <p className="font-body-sm text-xs text-tertiary">
                {isArabic ? 'يقوم مدير التوزيع الإقليمي بالتواصل معك خلال 24-48 ساعة لمراجعة النطاق الجغرافي.' : 'Our regional director reviews your territory and connects within 24 to 48 hours.'}
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-2 relative">
              <span className="font-label-metric text-2xl font-bold text-primary">03</span>
              <h3 className="font-headline-sm text-base font-bold text-on-surface">
                {isArabic ? 'توقيع اتفاقية التوزيع' : 'Commercial Agreement'}
              </h3>
              <p className="font-body-sm text-xs text-tertiary">
                {isArabic ? 'اعتماد أسعار الجملة التفضيلية وتحديد شروط التوريد وحماية المنطقة الجغرافية.' : 'Finalize discounted wholesale tiers, credit terms, and territory exclusivity.'}
              </p>
            </div>

            {/* Step 4 */}
            <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-2 relative">
              <span className="font-label-metric text-2xl font-bold text-secondary">04</span>
              <h3 className="font-headline-sm text-base font-bold text-on-surface">
                {isArabic ? 'استلام الشحنة والاستاندات' : 'Stock & Showroom Launch'}
              </h3>
              <p className="font-body-sm text-xs text-tertiary">
                {isArabic ? 'شحن الطلبية الأولى فوراً لمعرضك مع تركيب أجنحة العرض وبدء المبيعات رسمياً.' : 'Dispatch of initial orders and installation of customized POS showroom display units.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Main Lead Form Section with Advisor Card */}
      <section id="application-form" className="w-full bg-surface-container-lowest py-14 sm:py-20 border-t border-surface-container-high/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 7 Columns: Dedicated Distributor Lead Form */}
            <div className="lg:col-span-7">
              <DistributorLeadForm />
            </div>

            {/* Right 5 Columns: Partnership Advisory & Contact Information */}
            <div className="lg:col-span-5 space-y-6">
              {/* Commercial Partnership Hotline Card */}
              <div className="p-6 rounded-2xl bg-surface-container-low border border-surface-container-high shadow-md space-y-4">
                <div className="flex items-center gap-2 text-primary">
                  <span className="material-symbols-outlined text-2xl">support_agent</span>
                  <span className="font-label-technical text-xs font-bold uppercase tracking-wider">
                    {isArabic ? 'إدارة الموزعين والشراكات التجارية' : 'Commercial Partnerships Desk'}
                  </span>
                </div>
                <h3 className="font-headline-sm text-lg font-bold text-on-surface">
                  {isArabic ? 'هل تفضل التحدث المباشر مع مسؤول التوزيع؟' : 'Prefer Direct Consultation with Distribution Manager?'}
                </h3>
                <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                  {isArabic
                    ? 'فريقنا التجاري جاهز لمناقشة متطلبات التوريد، وحساب الجدوى لمعرضك، وتزويدك بكتالوج الأسعار فورياً.'
                    : 'Our commercial team is ready to review your requirements, prepare customized wholesale catalogs, and visit your showroom.'}
                </p>

                <div className="space-y-3 pt-2">
                  <a
                    href="tel:+966138000000"
                    className="flex items-center gap-3 p-3 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl">call</span>
                    </span>
                    <div>
                      <span className="font-label-metric text-[11px] text-tertiary block">
                        {isArabic ? 'الهاتف الموحد لقطاع الأعمال' : 'Commercial Hotline'}
                      </span>
                      <span dir="ltr" className="font-bold text-sm text-on-surface">
                        +966 13 800 0000
                      </span>
                    </div>
                  </a>

                  <a
                    href="https://wa.me/966555555555?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D8%A3%D9%88%D8%AF%20%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D9%81%D8%B3%D8%A7%D8%B1%20%D8%B9%D9%86%20%D8%B4%D8%B1%D9%88%D8%B7%20%D8%A7%D8%B9%D8%AA%D9%85%D8%A7%D8%AF%20%D9%85%D9%88%D8%B2%D8%B9%20HEX"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-lg bg-[#25D366] text-white flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-xl">chat</span>
                    </span>
                    <div>
                      <span className="font-label-metric text-[11px] text-tertiary block">
                        {isArabic ? 'واتساب قطاع التوزيع المباشر' : 'Direct Partners WhatsApp'}
                      </span>
                      <span className="font-bold text-sm text-[#128C7E]">
                        {isArabic ? 'محادثة فورية مع المستشار التجاري' : 'Chat with Partner Advisor'}
                      </span>
                    </div>
                  </a>

                  <a
                    href="mailto:dealers@hex-sa.com"
                    className="flex items-center gap-3 p-3 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl">mail</span>
                    </span>
                    <div>
                      <span className="font-label-metric text-[11px] text-tertiary block">
                        {isArabic ? 'البريد الإلكتروني للشركاء' : 'Commercial Relations Email'}
                      </span>
                      <span dir="ltr" className="font-bold text-sm text-on-surface">
                        dealers@hex-sa.com
                      </span>
                    </div>
                  </a>
                </div>
              </div>

              {/* What Happens Next Card */}
              <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-3">
                <h4 className="font-headline-sm text-sm font-bold text-on-surface flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-base">verified</span>
                  <span>{isArabic ? 'التزام HEX تجاه الموزع المعتمد' : 'HEX Partner Commitment'}</span>
                </h4>
                <ul className="space-y-2 font-body-sm text-xs text-tertiary">
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-[14px] mt-0.5">check_circle</span>
                    <span>{isArabic ? 'سرية تامة لجميع البيانات التجارية والمشاريع المسجلة.' : 'Full confidentiality for all registered customer and project data.'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-[14px] mt-0.5">check_circle</span>
                    <span>{isArabic ? 'زيارة ميدانية لمعرضك من مهندس المنتجات لشرح التوصيلات والمواصفات.' : 'Showroom visit by product engineers to train your sales team.'}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-secondary text-[14px] mt-0.5">check_circle</span>
                    <span>{isArabic ? 'شهادة موزع معتمد رسمية ولوحة معتمدة لمدخل المعرض.' : 'Official Authorized Distributor Certificate and entrance plaque.'}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section for Potential Distributors */}
      <section className="w-full bg-surface py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="font-label-technical text-xs font-bold text-primary uppercase tracking-wider">
              {isArabic ? 'إجابات واضحة لاستفساراتك' : 'Frequently Asked Questions'}
            </span>
            <h2 className="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface">
              {isArabic ? 'الأسئلة الأكثر شيوعاً حول التوزيع' : 'Commercial Partnership FAQs'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-1.5">
              <h3 className="font-headline-sm text-sm font-bold text-on-surface">
                {isArabic ? 'ما هي الشروط الأساسية لاعتماد المعرض؟' : 'What are the main requirements for distributor approval?'}
              </h3>
              <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                {isArabic
                  ? 'أن يكون لدى المنشأة سجل تجاري ساري في نشاط تجارة مواد البناء أو الأدوات الصحية أو المقاولات، مع توفر صالة عرض ومساحة مناسبة لتركيب ستاندات العرض.'
                  : 'An active commercial registration in sanitary ware, building supplies, or MEP contracting, along with showroom floor space for displays.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-1.5">
              <h3 className="font-headline-sm text-sm font-bold text-on-surface">
                {isArabic ? 'كيف تتم معالجة ضمان الاستبدال الفوري؟' : 'How does the 5-year immediate replacement work?'}
              </h3>
              <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                {isArabic
                  ? 'يقوم معرضك باستبدال القطعة المعيبة للعميل فوراً من مخزونك دون اشتراط إرسالها للصيانة، ويتم تعويض معرضك بقطعة جديدة مع أول شحنة توريد قادمة.'
                  : 'Your showroom replaces the unit for the customer immediately from stock, and HEX credits your account with a brand-new unit upon next delivery.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-1.5">
              <h3 className="font-headline-sm text-sm font-bold text-on-surface">
                {isArabic ? 'هل توجد تسهيلات ائتمانية وسداد آجل؟' : 'Are credit terms and delayed payment options available?'}
              </h3>
              <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                {isArabic
                  ? 'نعم، بعد استكمال أول طلبيتين وإتمام تقييم التعامل المالي، نوفر خطوط ائتمان وتسهيلات دفع مجدولة وميسرة للموزعين المنتظمين.'
                  : 'Yes, flexible credit facilities are offered to active distributors following initial orders and credit evaluation.'}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-1.5">
              <h3 className="font-headline-sm text-sm font-bold text-on-surface">
                {isArabic ? 'هل تقدم HEX دعماً تسويقياً داخل مدينتي؟' : 'Does HEX provide local marketing and lead support?'}
              </h3>
              <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                {isArabic
                  ? 'نعم، ندرج معرضك في قائمة موزعينا الرسمية على الموقع، ونوجه عملاء المشاريع السكنية والتجارية في مدينتك للشراء من معرضك مباشرة.'
                  : 'Your showroom is listed on our verified dealer locator and featured in regional contractor campaigns.'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
