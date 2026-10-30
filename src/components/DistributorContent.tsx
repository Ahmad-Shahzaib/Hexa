'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import DistributorLeadForm from '@/components/DistributorLeadForm';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useSiteContact } from '@/hooks/useSiteContact';
import {
  fetchDistributorSections,
  fetchDistributorHero,
  fetchDistributorShowcase,
  fetchDistributorBenefits,
  fetchDistributorRoadmap,
  fetchDistributorContact,
  fetchDistributorFaq,
  setDistributorSections,
} from '@/redux/pages/distributor';

export default function DistributorContent({ initialSections }: { initialSections?: Record<string, any> }) {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();
  const contact = useSiteContact();

  // Redux bulk sections
  const reduxSections = useAppSelector((state) => state.distributor.sections);

  // Redux dedicated section selectors with fallback to bulk sections and server initialSections
  const heroSec = useAppSelector((state) => state.distributorHero.data) || reduxSections['distributor_hero'] || initialSections?.['distributor_hero'];
  const showcaseSec = useAppSelector((state) => state.distributorShowcase.data) || reduxSections['distributor_showcase'] || initialSections?.['distributor_showcase'];
  const benefitsSec = useAppSelector((state) => state.distributorBenefits.data) || reduxSections['distributor_benefits'] || initialSections?.['distributor_benefits'];
  const roadmapSec = useAppSelector((state) => state.distributorRoadmap.data) || reduxSections['distributor_roadmap'] || reduxSections['distributor_criteria'] || initialSections?.['distributor_roadmap'] || initialSections?.['distributor_criteria'];
  const contactSec = useAppSelector((state) => state.distributorContact.data) || reduxSections['distributor_contact'] || reduxSections['distributor_form_config'] || initialSections?.['distributor_contact'] || initialSections?.['distributor_form_config'];
  const faqSec = useAppSelector((state) => state.distributorFaq.data) || reduxSections['distributor_faqs'] || initialSections?.['distributor_faqs'];

  useEffect(() => {
    if (initialSections && Object.keys(initialSections).length > 0) {
      dispatch(setDistributorSections(initialSections));
    }
    dispatch(fetchDistributorSections());
    dispatch(fetchDistributorHero());
    dispatch(fetchDistributorShowcase());
    dispatch(fetchDistributorBenefits());
    dispatch(fetchDistributorRoadmap());
    dispatch(fetchDistributorContact());
    dispatch(fetchDistributorFaq());
  }, [dispatch, initialSections]);

  // Fallback defaults
  const defaultHeroMetrics = [
    {
      metric: '5 Years',
      label_ar: 'ضمان استبدال فوري معتمد',
      label_en: 'Immediate Swap Warranty',
      sub_ar: 'من المعرض مباشرة دون انتظار',
      sub_en: 'Showroom counter direct',
      icon: 'workspace_premium',
      color: 'text-primary',
    },
    {
      metric: 'Free POS',
      label_ar: 'تجهيز أجنحة العرض مجاناً',
      label_en: 'Complimentary POS Stands',
      sub_ar: 'وحدات تفاعلية عصرية',
      sub_en: 'Modern interactive displays',
      icon: 'storefront',
      color: 'text-secondary',
    },
    {
      metric: '24-48h',
      label_ar: 'سرعة التوريد من المستودعات',
      label_en: 'Rapid Factory Dispatch',
      sub_ar: 'مستودعات الدمام والرياض',
      sub_en: 'Central KSA Warehouses',
      icon: 'local_shipping',
      color: 'text-primary',
    },
    {
      metric: 'Exclusive',
      label_ar: 'حماية النطاق الجغرافي',
      label_en: 'Territory Protection',
      sub_ar: 'عدم تضارب الموزعين',
      sub_en: 'No dealer conflict',
      icon: 'shield',
      color: 'text-secondary',
    },
  ];

  const heroMetrics = (heroSec?.meta?.metrics as any[]) || defaultHeroMetrics;

  const defaultShowcaseItems = [
    {
      tag: 'Logistics Hub',
      image: '/assets/about-warehouse.webp',
      title_ar: 'المستودعات اللوجستية المركزية',
      title_en: 'Central Distribution Hubs',
      desc_ar: 'طاقة استيعابية تتسع لآلاف الوحدات الجاهزة للشحن الفوري إلى معارض الموزعين في أقل من 48 ساعة.',
      desc_en: 'Expansive inventory capacity ready for immediate dispatch to partner showrooms in under 48 hours.',
    },
    {
      tag: 'SASO & SBC Lab',
      image: '/assets/about-quality.webp',
      title_ar: 'مختبرات الفحص والاعتماد SASO',
      title_en: 'Certified Testing Laboratories',
      desc_ar: 'فحص شامل وتدقيق هيدروليكي وكهربائي لكل دفعة إنتاج لضمان 0% عيوب مصنعية وراحة بال مطلقة لعملائك.',
      desc_en: 'Zero-defect quality testing ensuring full compliance with Saudi Building Code standards and client confidence.',
    },
    {
      tag: 'Factory Lines',
      image: '/assets/about-factory.webp',
      title_ar: 'خطوط إنتاج متطورة',
      title_en: 'Advanced Industrial Production',
      desc_ar: 'تصنيع عالي الدقة بمواصفات ألمانية ومحركات نحاسية 100% مع صناديق مجلفنة مقاومة للتآكل والصدأ.',
      desc_en: 'Precision-engineered components, 100% pure copper motors, and anti-corrosion galvanized casings.',
    },
  ];

  const showcaseItems = (showcaseSec?.meta?.items as any[]) || defaultShowcaseItems;

  const defaultBenefits = [
    {
      icon: 'trending_up',
      title_ar: 'هوامش ربحية مجزية وأسعار جملة تفضيلية',
      title_en: 'Lucrative Profit Margins & Wholesale Pricing',
      desc_ar: 'باقات تسعير مصممة خصيصاً للموزعين المعتمدين تتيح لك تحقيق أعلى عائد استثماري لكل متر مربع في معرضك.',
      desc_en: 'Tiered wholesale pricing that maximizes profitability per square meter of your retail floor.',
    },
    {
      icon: 'verified_user',
      title_ar: 'ضمان استبدال فوري 5 سنوات من المعرض',
      title_en: '5-Year Showroom Direct Replacement',
      desc_ar: 'لا نطلب إرسال القطع للصيانة أو الانتظار؛ يستبدل المعرض القطعة فوراً للعميل وتُعوض من HEX فوراً.',
      desc_en: 'Zero hassle replacement: exchange on the spot at your counter, backed immediately by HEX inventory.',
    },
    {
      icon: 'store',
      title_ar: 'تجهيز أجنحة العرض وستاندات الديكور مجاناً',
      title_en: 'Free Interactive Showroom POS Displays',
      desc_ar: 'فريق HEX الميداني يقوم بتركيب منصات عرض مضاءة وتفاعلية تعرض عملياً قوة السحب ومزايا المنتجات.',
      desc_en: 'Professional illuminated demo stands installed by our team to captivate visiting homeowners and consultants.',
    },
    {
      icon: 'share_location',
      title_ar: 'توجيه عملاء منطقتك لمعرضك مباشرة',
      title_en: 'Direct Local Project Lead Forwarding',
      desc_ar: 'نوجه جميع استفسارات المشاريع والمستهلكين الواردة عبر موقع HEX وحملاتنا التسويقية إلى أقرب موزع معتمد.',
      desc_en: 'Customer inquiries received from our digital marketing channels in your city are routed straight to your store.',
    },
    {
      icon: 'local_shipping',
      title_ar: 'جاهزية المخزون وسرعة الشحن 24-48 ساعة',
      title_en: 'Reliable Stock Dispatch within 48h',
      desc_ar: 'مخزون استراتيجي ضخم في المنطقة الشرقية والوسطى لتلبية طلبيات معارضك ومشاريع عملائك دون أي تأخير.',
      desc_en: 'Strategic buffer stock maintained in KSA central warehouses ensures your orders are dispatched promptly.',
    },
    {
      icon: 'school',
      title_ar: 'تدريب فني وهندسي معتمد لموظفيك',
      title_en: 'Certified Technical & Sales Training',
      desc_ar: 'نزود فريق المبيعات لديك بدليل حسابات CFM واختيار السعات المناسبة وتفاصيل كود البناء لزيادة المبيعات.',
      desc_en: 'Comprehensive training for your counter staff covering airflow sizing, MEP guidelines, and upselling.',
    },
  ];

  const benefitsList = (benefitsSec?.meta?.benefits as any[]) || defaultBenefits;

  const defaultRoadmapSteps = [
    {
      step: '01',
      title_ar: 'تعبئة الاستمارة ورفع الوثائق الرسمية',
      title_en: 'Submit Application & Official Documents',
      desc_ar: 'تعبئة النموذج ببيانات منشأتك وإرفاق السجل التجاري والشهادة الضريبية والعنوان الوطني لتسريع الاعتماد.',
      desc_en: 'Complete company profile and upload Commercial Registration, Tax, and National Address certificates.',
    },
    {
      step: '02',
      title_ar: 'دراسة الملف والتواصل',
      title_en: 'Review & Verification',
      desc_ar: 'يقوم مدير التوزيع الإقليمي بالتواصل معك خلال 24-48 ساعة لمراجعة النطاق الجغرافي.',
      desc_en: 'Our regional director reviews your territory and connects within 24 to 48 hours.',
    },
    {
      step: '03',
      title_ar: 'توقيع اتفاقية التوزيع',
      title_en: 'Commercial Agreement',
      desc_ar: 'اعتماد أسعار الجملة التفضيلية وتحديد شروط التوريد وحماية المنطقة الجغرافية.',
      desc_en: 'Finalize discounted wholesale tiers, credit terms, and territory exclusivity.',
    },
    {
      step: '04',
      title_ar: 'استلام الشحنة والاستاندات',
      title_en: 'Stock & Showroom Launch',
      desc_ar: 'شحن الطلبية الأولى فوراً لمعرضك مع تركيب أجنحة العرض وبدء المبيعات رسمياً.',
      desc_en: 'Dispatch of initial orders and installation of customized POS showroom display units.',
    },
  ];

  const roadmapSteps = (roadmapSec?.meta?.steps as any[]) || defaultRoadmapSteps;

  const defaultCommitments = [
    {
      ar: 'سرية تامة لجميع البيانات التجارية والمشاريع المسجلة.',
      en: 'Full confidentiality for all registered customer and project data.',
    },
    {
      ar: 'زيارة ميدانية لمعرضك من مهندس المنتجات لشرح التوصيلات والمواصفات.',
      en: 'Showroom visit by product engineers to train your sales team.',
    },
    {
      ar: 'شهادة موزع معتمد رسمية ولوحة معتمدة لمدخل المعرض.',
      en: 'Official Authorized Distributor Certificate and entrance plaque.',
    },
  ];

  const commitmentList = (contactSec?.meta?.commitments as any[]) || defaultCommitments;

  const defaultFaqs = [
    {
      q_ar: 'ما هي الشروط الأساسية لاعتماد المعرض؟',
      q_en: 'What are the main requirements for distributor approval?',
      a_ar: 'أن يكون لدى المنشأة سجل تجاري ساري في نشاط تجارة مواد البناء أو الأدوات الصحية أو المقاولات، مع توفر صالة عرض ومساحة مناسبة لتركيب ستاندات العرض.',
      a_en: 'An active commercial registration in sanitary ware, building supplies, or MEP contracting, along with showroom floor space for displays.',
    },
    {
      q_ar: 'كيف تتم معالجة ضمان الاستبدال الفوري؟',
      q_en: 'How does the 5-year immediate replacement work?',
      a_ar: 'يقوم معرضك باستبدال القطعة المعيبة للعميل فوراً من مخزونك دون اشتراط إرسالها للصيانة، ويتم تعويض معرضك بقطعة جديدة مع أول شحنة توريد قادمة.',
      a_en: 'Your showroom replaces the unit for the customer immediately from stock, and HEX credits your account with a brand-new unit upon next delivery.',
    },
    {
      q_ar: 'هل توجد تسهيلات ائتمانية وسداد آجل؟',
      q_en: 'Are credit terms and delayed payment options available?',
      a_ar: 'نعم، بعد استكمال أول طلبيتين وإتمام تقييم التعامل المالي، نوفر خطوط ائتمان وتسهيلات دفع مجدولة وميسرة للموزعين المنتظمين.',
      a_en: 'Yes, flexible credit facilities are offered to active distributors following initial orders and credit evaluation.',
    },
    {
      q_ar: 'هل تقدم HEX دعماً تسويقياً داخل مدينتي؟',
      q_en: 'Does HEX provide local marketing and lead support?',
      a_ar: 'نعم، ندرج معرضك في قائمة موزعينا الرسمية على الموقع، ونوجه عملاء المشاريع السكنية والتجارية في مدينتك للشراء من معرضك مباشرة.',
      a_en: 'Your showroom is listed on our verified dealer locator and featured in regional contractor campaigns.',
    },
  ];

  const faqsList = (faqSec?.meta?.faqs as any[]) || defaultFaqs;

  return (
    <div className="w-full" suppressHydrationWarning>
      {/* 1. Hero Section with Background Banner & Glow */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest pt-10 pb-14 md:py-20 border-b border-surface-container-high/80">
        {/* Background Banner Image & Overlays */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <Image
            src={heroSec?.media_url || '/assets/about-warehouse.webp'}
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
          {/* Top Dynamic Technical Pill */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-secondary/10 border border-secondary/25 text-secondary shadow-[0_2px_12px_rgba(245,166,35,0.12)]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              <span className="font-label-technical text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-secondary">
                {heroSec?.meta?.tag || 'HEX COMMERCIAL PARTNERSHIP // B2B NETWORK'}
              </span>
            </div>
            <div className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-container/80 border border-surface-container-high text-tertiary font-label-technical text-xs">
              <span className="material-symbols-outlined text-[15px] text-primary">verified</span>
              <span>{heroSec?.meta?.subtag || 'TERRITORY PROTECTION GUARANTEED'}</span>
            </div>
          </div>

          {/* Headline & Subhead */}
          <div className="space-y-3 sm:space-y-4 max-w-3xl">
            <h1 className="font-display-hero text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-on-surface font-extrabold tracking-tight leading-[1.2] sm:leading-[1.15] text-balance">
              {isArabic
                ? heroSec?.title_ar || heroSec?.title || 'انضم إلى شبكة موزعي HEX المعتمدين في كافة مناطق المملكة'
                : heroSec?.title_en || heroSec?.title || 'Become an Authorized HEX Distributor & Commercial Partner Across KSA'}
            </h1>
            <p className="font-body-lg text-sm sm:text-base md:text-lg text-tertiary leading-relaxed">
              {isArabic
                ? heroSec?.subtitle_ar || heroSec?.subtitle || heroSec?.content_ar || 'فرص تجارية استثنائية لمعارض الأدوات الصحية ومواد البناء والمقاولات: هوامش ربحية تنافسية، أجنحة عرض ديكورية مجانية، وضمان استبدال فوري 5 سنوات يمنح عملاءك الثقة التامة.'
                : heroSec?.subtitle_en || heroSec?.subtitle || heroSec?.content_en || 'Exceptional commercial partnership for plumbing showrooms, MEP contractors and building supply merchants: high margins, complimentary showroom POS displays, and unconditional 5-year replacement warranty.'}
            </p>
          </div>

          {/* Key Metric Highlights */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 pt-2">
            {heroMetrics.map((item, idx) => (
              <div
                key={`dist-metric-${idx}`}
                className="p-3 sm:p-4 rounded-2xl bg-surface-container-low/90 backdrop-blur-md border border-surface-container-high/70 shadow-sm space-y-1 min-w-0"
              >
                <div className={`flex items-center gap-1.5 sm:gap-2 ${idx % 2 === 0 ? 'text-primary' : 'text-secondary'}`}>
                  <span className="material-symbols-outlined text-xl sm:text-2xl shrink-0">{item.icon || 'workspace_premium'}</span>
                  <span className="font-label-metric text-base sm:text-xl font-bold truncate">{item.metric}</span>
                </div>
                <p className="font-label-technical text-xs text-on-surface font-bold truncate">
                  {isArabic ? item.label_ar : item.label_en}
                </p>
                <span className="font-label-metric text-[10px] text-tertiary block truncate">
                  {isArabic ? item.sub_ar : item.sub_en}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Visual Factory, Logistics & Warehouse Showcase */}
      <section className="w-full bg-surface py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-label-technical text-xs font-bold text-primary uppercase tracking-wider block">
                {isArabic
                  ? showcaseSec?.subtitle_ar || showcaseSec?.subtitle || 'بنية لوجستية وصناعية متكاملة'
                  : showcaseSec?.subtitle_en || showcaseSec?.subtitle || 'Integrated Industrial & Logistics Power'}
              </span>
              <h2 className="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface mt-1">
                {isArabic
                  ? showcaseSec?.title_ar || showcaseSec?.title || 'جاهزية توريد مستمرة لدعم نمو معرضك'
                  : showcaseSec?.title_en || showcaseSec?.title || 'Reliable Supply Chain to Power Your Retail Growth'}
              </h2>
            </div>
            <p className="font-body-md text-sm text-tertiary max-w-md">
              {isArabic
                ? showcaseSec?.content_ar || showcaseSec?.content || 'نمتلك مستودعات مركزية ومختبرات فحص هندسية تضمن استمرارية توفر المنتجات وشحنها الفوري لكافة مناطق المملكة دون انقطاع.'
                : showcaseSec?.content_en || showcaseSec?.content || 'Centralized warehousing and ISO-certified testing facilities ensure uninterrupted stock availability across all Saudi territories.'}
            </p>
          </div>

          {/* 3-Image Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {showcaseItems.map((item, idx) => (
              <div
                key={`dist-showcase-${item.tag || idx}`}
                className="group rounded-2xl bg-surface-container-low border border-surface-container-high overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-surface-container-high">
                  <Image
                    src={item.image || '/assets/about-warehouse.webp'}
                    alt={isArabic ? item.title_ar : item.title_en}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 start-3 font-label-technical text-[10px] font-bold px-2.5 py-1 rounded-md bg-black/70 text-white backdrop-blur-md uppercase tracking-wider">
                    {item.tag}
                  </span>
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="font-headline-sm text-base font-bold text-on-surface">
                    {isArabic ? item.title_ar : item.title_en}
                  </h3>
                  <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                    {isArabic ? item.desc_ar : item.desc_en}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The 6 Core Partnership Advantages for Distributors */}
      <section className="w-full bg-surface-container-lowest py-14 sm:py-20 border-t border-b border-surface-container-high/80">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="font-label-technical text-xs font-bold text-primary uppercase tracking-wider">
              {isArabic
                ? benefitsSec?.subtitle_ar || benefitsSec?.subtitle || 'مزايا حصرية للموزعين والشركاء'
                : benefitsSec?.subtitle_en || benefitsSec?.subtitle || 'Exclusive Partner Privileges'}
            </span>
            <h2 className="font-headline-md text-2xl sm:text-3xl lg:text-4xl font-bold text-on-surface">
              {isArabic
                ? benefitsSec?.title_ar || benefitsSec?.title || 'لماذا يختار أصحاب المعارض شراكة HEX؟'
                : benefitsSec?.title_en || benefitsSec?.title || 'Why Showroom Owners Choose HEX?'}
            </h2>
            <p className="font-body-md text-sm sm:text-base text-tertiary">
              {isArabic
                ? benefitsSec?.content_ar || benefitsSec?.content || 'نموذج عمل مبني على الربحية المتبادلة، الدعم التسويقي الميداني، وحماية استثماراتك في منطقتك.'
                : benefitsSec?.content_en || benefitsSec?.content || 'A partnership model built on shared profitability, active showroom marketing, and territorial security.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefitsList.map((adv, idx) => (
              <div
                key={`dist-benefit-${adv.icon || idx}`}
                className="p-6 rounded-2xl bg-surface-container-low border border-surface-container-high/80 space-y-3 shadow-sm hover:border-primary/40 transition-colors"
              >
                <span
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    idx % 2 === 0 ? 'bg-primary/10 text-primary' : 'bg-secondary/15 text-secondary'
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl">{adv.icon || 'verified_user'}</span>
                </span>
                <h3 className="font-headline-sm text-lg font-bold text-on-surface">
                  {isArabic ? adv.title_ar || adv.title : adv.title_en || adv.title}
                </h3>
                <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                  {isArabic ? adv.desc_ar || adv.desc : adv.desc_en || adv.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Distributor Onboarding 4-Step Roadmap */}
      <section className="w-full bg-surface py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="font-label-technical text-xs font-bold text-primary uppercase tracking-wider">
              {isArabic
                ? roadmapSec?.subtitle_ar || roadmapSec?.subtitle || 'آلية الانضمام والاعتماد'
                : roadmapSec?.subtitle_en || roadmapSec?.subtitle || 'Onboarding Roadmap'}
            </span>
            <h2 className="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface">
              {isArabic
                ? roadmapSec?.title_ar || roadmapSec?.title || '4 خطوات سريعة لتصبح موزعاً معتمداً'
                : roadmapSec?.title_en || roadmapSec?.title || '4 Simple Steps to Become an Authorized Partner'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            {roadmapSteps.map((step, idx) => (
              <div
                key={`dist-step-${step.step || idx}`}
                className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-2 relative"
              >
                <span
                  className={`font-label-metric text-2xl font-bold ${
                    idx % 2 === 0 ? 'text-primary' : 'text-secondary'
                  }`}
                >
                  {step.step || `0${idx + 1}`}
                </span>
                <h3 className="font-headline-sm text-base font-bold text-on-surface">
                  {isArabic ? step.title_ar || step.title : step.title_en || step.title}
                </h3>
                <p className="font-body-sm text-xs text-tertiary">
                  {isArabic ? step.desc_ar || step.desc : step.desc_en || step.desc}
                </p>
              </div>
            ))}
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
                    {isArabic
                      ? contactSec?.subtitle_ar || contactSec?.subtitle || 'إدارة الموزعين والشراكات التجارية'
                      : contactSec?.subtitle_en || contactSec?.subtitle || 'Commercial Partnerships Desk'}
                  </span>
                </div>
                <h3 className="font-headline-sm text-lg font-bold text-on-surface">
                  {isArabic
                    ? contactSec?.title_ar || contactSec?.title || 'هل تفضل التحدث المباشر مع مسؤول التوزيع؟'
                    : contactSec?.title_en || contactSec?.title || 'Prefer Direct Consultation with Distribution Manager?'}
                </h3>
                <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                  {isArabic
                    ? contactSec?.content_ar || contactSec?.content || 'فريقنا التجاري جاهز لمناقشة متطلبات التوريد، وحساب الجدوى لمعرضك، وتزويدك بكتالوج الأسعار فورياً.'
                    : contactSec?.content_en || contactSec?.content || 'Our commercial team is ready to review your requirements, prepare customized wholesale catalogs, and visit your showroom.'}
                </p>

                <div className="space-y-3 pt-2">
                  <a
                    href={`tel:${contact.phoneRaw || contactSec?.meta?.hotline?.replace(/\s+/g, '') || '+966138000000'}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl">call</span>
                    </span>
                    <div>
                      <span className="font-label-metric text-[11px] text-tertiary block">
                        {isArabic
                          ? contactSec?.meta?.hotline_label_ar || 'الهاتف الموحد لقطاع الأعمال'
                          : contactSec?.meta?.hotline_label_en || 'Commercial Hotline'}
                      </span>
                      <span dir="ltr" className="font-bold text-sm text-on-surface">
                        {contact.phone || contactSec?.meta?.hotline || '+966 13 800 0000'}
                      </span>
                    </div>
                  </a>

                  <a
                    href={`https://wa.me/${contact.whatsappDigits || contactSec?.meta?.whatsapp || '966555555555'}?text=${encodeURIComponent(
                      isArabic
                        ? 'السلام عليكم، أود الاستفسار عن شروط اعتماد موزع HEX'
                        : 'Hello, I would like to inquire about HEX distributor partnership terms'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-lg bg-[#25D366] text-white flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-xl">chat</span>
                    </span>
                    <div>
                      <span className="font-label-metric text-[11px] text-tertiary block">
                        {isArabic
                          ? contactSec?.meta?.whatsapp_label_ar || 'واتساب قطاع التوزيع المباشر'
                          : contactSec?.meta?.whatsapp_label_en || 'Direct Partners WhatsApp'}
                      </span>
                      <span className="font-bold text-sm text-[#128C7E]">
                        {isArabic ? 'محادثة فورية مع المستشار التجاري' : 'Chat with Partner Advisor'}
                      </span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${contact.salesEmail || contact.email || contactSec?.meta?.email || 'dealers@hex-sa.com'}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors group"
                  >
                    <span className="w-10 h-10 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center shrink-0 group-hover:bg-secondary group-hover:text-white transition-colors">
                      <span className="material-symbols-outlined text-xl">mail</span>
                    </span>
                    <div>
                      <span className="font-label-metric text-[11px] text-tertiary block">
                        {isArabic
                          ? contactSec?.meta?.email_label_ar || 'البريد الإلكتروني للشركاء'
                          : contactSec?.meta?.email_label_en || 'Commercial Relations Email'}
                      </span>
                      <span dir="ltr" className="font-bold text-sm text-on-surface">
                        {contact.salesEmail || contact.email || contactSec?.meta?.email || 'dealers@hex-sa.com'}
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
                  {commitmentList.map((comm, idx) => (
                    <li key={`dist-commit-${idx}`} className="flex items-start gap-2">
                      <span className="material-symbols-outlined text-secondary text-[14px] mt-0.5">check_circle</span>
                      <span>{isArabic ? comm.ar : comm.en}</span>
                    </li>
                  ))}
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
              {isArabic
                ? faqSec?.subtitle_ar || faqSec?.subtitle || 'إجابات واضحة لاستفساراتك'
                : faqSec?.subtitle_en || faqSec?.subtitle || 'Frequently Asked Questions'}
            </span>
            <h2 className="font-headline-md text-2xl sm:text-3xl font-bold text-on-surface">
              {isArabic
                ? faqSec?.title_ar || faqSec?.title || 'الأسئلة الأكثر شيوعاً حول التوزيع'
                : faqSec?.title_en || faqSec?.title || 'Commercial Partnership FAQs'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {faqsList.map((faq, idx) => (
              <div
                key={`dist-faq-${idx}`}
                className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-1.5"
              >
                <h3 className="font-headline-sm text-sm font-bold text-on-surface">
                  {isArabic ? faq.q_ar : faq.q_en}
                </h3>
                <p className="font-body-sm text-xs text-tertiary leading-relaxed">
                  {isArabic ? faq.a_ar : faq.a_en}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
