'use client';

import React, { useEffect } from 'react';
import T from '@/components/T';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchPrivacySections } from '@/redux/pages/privacy';

export default function PrivacyContent() {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();
  const sections = useAppSelector((state) => state.privacy.sections);
  const privacySec = sections['privacy_page_content'];

  useEffect(() => {
    dispatch(fetchPrivacySections());
  }, [dispatch]);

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
      <section className="relative w-full overflow-hidden bg-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-secondary font-label-technical text-label-technical">
            <span>{privacySec?.meta?.tag || 'LEGAL & WARRANTY TERMS'}</span>
          </div>
          <h1 className="font-display-hero text-display-hero-mobile md:text-headline-lg text-on-surface font-bold">
            {isArabic
              ? privacySec?.title_ar || privacySec?.title || 'سياسة الخصوصية ووثيقة الضمان'
              : privacySec?.title_en || privacySec?.title || 'Privacy Policy & Warranty Terms'}
          </h1>
          <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary max-w-2xl leading-relaxed">
            {isArabic
              ? privacySec?.subtitle_ar || privacySec?.subtitle || privacySec?.content_ar || 'الشروط والأحكام الخاصة بحماية البيانات وضمان الاستبدال الفوري لمدة 5 سنوات.'
              : privacySec?.subtitle_en || privacySec?.subtitle || privacySec?.content_en || 'Terms, data protection guidelines, and 5-year certified replacement warranty policy.'}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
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
