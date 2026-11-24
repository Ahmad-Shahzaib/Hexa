'use client';

import React from 'react';
import T from '@/components/T';
import { useLanguage } from '@/context/LanguageContext';
import { useAppSelector } from '@/redux/hooks';
import { useCmsPageSync } from '@/hooks/useCmsPageSync';
import { fetchPrivacySections, setPrivacySections } from '@/redux/pages/privacy';

export default function PrivacyContent({ initialSections }: { initialSections?: Record<string, any> } = {}) {
  const { isArabic } = useLanguage();
  const reduxSections = useAppSelector((state) => state.privacy.sections);
  const sections = (reduxSections && Object.keys(reduxSections).length > 0) ? reduxSections : (initialSections || {});
  const privacySec = sections['privacy_page_content'];

  useCmsPageSync({
    initialSections,
    setSections: setPrivacySections,
    fetchSections: fetchPrivacySections,
  });

  const defaultSections = [
    {
      heading_ar: 'وثيقة ضمان الاستبدال الفوري لمدة 5 سنوات',
      heading_en: '5-Year Immediate Replacement Guarantee',
      body_ar:
        'تضمن شركة HEX للصناعات الدولية منتجاتها وأنظمتها الهوائية والمائية لمدة خمس سنوات من تاريخ فاتورة الشراء الرسمية ضد عيوب الصناعة، ويشمل ذلك الاستبدال الفوري المباشر من خلال شبكة معارضنا وموزعينا المعتمدين في المملكة.',
      body_en:
        'HEX for International Industries guarantees its HVAC and water engineering equipment for 5 years from the official purchase date against manufacturing defects, including immediate direct showroom replacement across our authorized distributor network in Saudi Arabia.',
    },
    {
      heading_ar: 'حماية البيانات والخصوصية',
      heading_en: 'Data Protection and Privacy',
      body_ar:
        'نلتزم بالحفاظ على سرية المعلومات الهندسية، المخططات، وبيانات التواصل المستلمة عبر موقعنا أو عبر البريد الإلكتروني، وتستخدم هذه البيانات حصرياً لتقديم عروض الأسعار والدراسات الهندسية للمشاريع.',
      body_en:
        'We are committed to maintaining the confidentiality of engineering drawings, BOQs, and contact inquiries received through our digital portal, utilizing this information strictly for project evaluation and technical proposals.',
    },
    {
      heading_ar: 'ملفات تعريف الارتباط (Cookies)',
      heading_en: 'Cookie Policy',
      body_ar:
        'نستخدم ملفات تعريف الارتباط لتحسين تجربة المستخدم وحفظ خيارات اللغة (العربية/الإنجليزية) وحفظ آخر إعدادات الحاسبة.',
      body_en:
        'Cookies are utilized solely to preserve locale language preferences (AR/EN) and recent CFM calculator inputs.',
    },
    {
      heading_ar: 'حقوق الملكية الفكرية والعلامة التجارية',
      heading_en: 'Intellectual Property & Trademarks',
      body_ar:
        'HEX وشعارها وتصاميم المنتجات محمية بموجب أنظمة حماية الملكية الفكرية في المملكة العربية السعودية.',
      body_en:
        'HEX trademarks, logos, and catalog assets are protected under Saudi intellectual property laws.',
    },
  ];

  const metaSections = (privacySec?.meta?.sections as any[]) || defaultSections;

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest py-10 sm:py-12 md:py-space-xl border-b border-surface-container-high/80">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
        <div className="absolute -top-32 right-1/4 w-[380px] h-[380px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-margin relative z-10 space-y-3 sm:space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-secondary/10 border border-secondary/25 text-secondary shadow-[0_2px_12px_rgba(245,166,35,0.12)]">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="font-label-technical text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-secondary">
              {privacySec?.meta?.tag || 'LEGAL & WARRANTY TERMS'}
            </span>
          </div>
          <h1 className="font-display-hero text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-on-surface font-extrabold tracking-tight leading-[1.2] sm:leading-[1.15] text-balance">
            {isArabic
              ? privacySec?.title_ar || privacySec?.title || 'سياسة الخصوصية ووثيقة الضمان'
              : privacySec?.title_en || privacySec?.title || 'Privacy Policy & Warranty Terms'}
          </h1>
          <p className="font-body-lg text-sm sm:text-base md:text-lg text-tertiary max-w-2xl leading-relaxed">
            {isArabic
              ? privacySec?.subtitle_ar || privacySec?.subtitle || privacySec?.content_ar || 'الشروط والأحكام الخاصة بحماية البيانات وضمان الاستبدال الفوري لمدة 5 سنوات.'
              : privacySec?.subtitle_en || privacySec?.subtitle || privacySec?.content_en || 'Terms, data protection guidelines, and 5-year certified replacement warranty policy.'}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section data-cms-section="privacy_page_content" className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[960px] mx-auto px-margin space-y-space-lg">
          {metaSections.map((sec: any, idx: number) => (
            <div
              key={idx}
              className="bg-surface-container-low p-space-md sm:p-space-lg rounded-xl shadow border border-surface-container-high space-y-4"
            >
              <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
                {isArabic ? sec.heading_ar : sec.heading_en}
              </h2>
              <p className="font-body-md text-body-md text-tertiary leading-relaxed">
                {isArabic ? sec.body_ar : sec.body_en}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
