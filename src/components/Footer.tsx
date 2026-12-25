'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';
import { NavigationFooterData } from '@/lib/api';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { fetchNavigationFooter } from '@/redux/pages/navigation';
import { useSiteContact } from '@/hooks/useSiteContact';
import { useAfterPageLoad } from '@/hooks/useAfterPageLoad';
import { getApiBaseUrl } from '@/lib/api';

export default function Footer() {
  const { isArabic, setLanguage } = useLanguage();
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subscribing, setSubscribing] = useState(false);
  const [subscribeError, setSubscribeError] = useState(false);
  const [trap, setTrap] = useState(''); // hidden field only bots fill in
  const footerData = useAppSelector((state) => state.navigation.footer);
  const contact = useSiteContact();

  // Footer navigation is already server-rendered; refresh it after the page has loaded.
  useAfterPageLoad(() => {
    dispatch(fetchNavigationFooter());
  });

  // "Subscribed" is only shown after the CMS has really saved the address
  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || subscribing) return;
    setSubscribing(true);
    setSubscribeError(false);
    try {
      const res = await fetch(`${getApiBaseUrl()}/newsletter/subscribe`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ email, locale: isArabic ? 'ar' : 'en', website: trap }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setSubscribed(true);
      setEmail('');
    } catch {
      setSubscribeError(true);
    } finally {
      setSubscribing(false);
    }
  };

  return (
    <>
      <nav
        aria-label={isArabic ? 'خدمات العملاء' : 'Customer services'}
        className="w-full bg-surface-container border-t border-surface-container-high py-4 flex flex-wrap justify-center gap-3 px-4 print:hidden"
      >
        <Link href="/warranty" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-surface-container-high bg-surface-container-lowest text-sm font-semibold text-on-surface hover:text-primary">
          <span className="material-symbols-outlined text-[18px]">verified_user</span>
          <span>{isArabic ? 'تسجيل الضمان والمطالبات' : 'Warranty registration & claims'}</span>
        </Link>
        <Link href="/quote" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-surface-container-high bg-surface-container-lowest text-sm font-semibold text-on-surface hover:text-primary">
          <span className="material-symbols-outlined text-[18px]">request_quote</span>
          <span>{isArabic ? 'طلب عرض سعر' : 'Request a quotation'}</span>
        </Link>
        <Link href="/distributor-portal" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-surface-container-high bg-surface-container-lowest text-sm font-semibold text-on-surface hover:text-primary">
          <span className="material-symbols-outlined text-[18px]">storefront</span>
          <span>{isArabic ? 'بوابة الموزعين' : 'Distributor portal'}</span>
        </Link>
        <Link href="/offers" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-surface-container-high bg-surface-container-lowest text-sm font-semibold text-on-surface hover:text-primary">
          <span className="material-symbols-outlined text-[18px]">local_offer</span>
          <span>{isArabic ? 'العروض' : 'Offers'}</span>
        </Link>
        <Link href="/faq" className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-surface-container-high bg-surface-container-lowest text-sm font-semibold text-on-surface hover:text-primary">
          <span className="material-symbols-outlined text-[18px]">help</span>
          <span>{isArabic ? 'الأسئلة الشائعة' : 'FAQ'}</span>
        </Link>
      </nav>

      {/* ================= SEPARATED TRUST & GUARANTEE SECTION ================= */}
      <section
        aria-label={isArabic ? 'ضمان HEX والاعتمادات' : 'HEX Warranty & Certifications'}
        className="w-full bg-surface-container-lowest py-8 sm:py-10 border-t border-b border-surface-container-high/60"
      >
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-surface-container-low via-surface-container to-surface-container-low p-5 sm:p-7 md:p-8 border border-secondary/30 shadow-md">
            {/* Ambient decorative light glow */}
            <div className="absolute -top-12 -end-12 w-48 h-48 bg-secondary/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -start-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              {/* Left/Start: Icon + Warranty Headline + Badges + Subtitle */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-start gap-4 sm:gap-5">
                {/* Golden Seal Icon Badge */}
                <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-2xl bg-gradient-to-br from-secondary/25 to-secondary/10 border border-secondary/40 flex items-center justify-center text-secondary shadow-[0_0_24px_rgba(255,185,85,0.22)]">
                  <span className="material-symbols-outlined text-3xl sm:text-4xl">verified_user</span>
                </div>

                <div className="space-y-1.5 max-w-3xl">
                  {/* Badges & Headline Row */}
                  <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                    <h3 className="font-headline-sm text-base sm:text-lg lg:text-xl font-bold text-on-surface">
                      {isArabic
                        ? (footerData?.guarantee_title_ar || 'ضمان 5 سنوات استبدال فوري معتمد')
                        : (footerData?.guarantee_title_en || '5-Year Certified Immediate Replacement Guarantee')}
                    </h3>
                    {footerData?.accreditation_badges && footerData.accreditation_badges.length > 0 ? (
                      footerData.accreditation_badges.map((badge, idx) => (
                        <span
                          key={idx}
                          className={
                            idx === 0
                              ? 'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary font-label-metric text-[10px] sm:text-xs font-bold tracking-wider shadow-sm'
                              : 'inline-flex items-center px-2 py-0.5 rounded-full bg-surface-container-high border border-surface-container-highest text-tertiary font-label-technical text-[10px] font-semibold'
                          }
                        >
                          {idx === 0 && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
                          <span>{badge}</span>
                        </span>
                      ))
                    ) : (
                      <>
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-secondary text-on-secondary font-label-metric text-[10px] sm:text-xs font-bold tracking-wider shadow-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                          <span>SASO CERTIFIED</span>
                        </span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-surface-container-high border border-surface-container-highest text-tertiary font-label-technical text-[10px] font-semibold">
                          SBC 501
                        </span>
                      </>
                    )}
                  </div>

                  {/* Descriptive Subtitle */}
                  <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                    {isArabic
                      ? (footerData?.guarantee_text_ar || 'نلتزم بأعلى معايير الجودة الهندسية، مع استبدال فوري لجميع أنظمة ومعدات HEX من أقرب موزع معتمد دون انتظار الصيانة.')
                      : (footerData?.guarantee_text_en || 'We adhere to the highest engineering quality standards, offering immediate showroom replacement across all HEX systems and equipment.')}
                  </p>
                </div>
              </div>

              {/* Right/End: Certified Saudi Industrial Entity Official Badge */}
              <div className="flex flex-col items-center sm:items-start lg:items-end justify-center shrink-0 gap-1.5 pt-4 lg:pt-0 border-t lg:border-t-0 border-surface-container-high">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-surface-container-lowest border border-surface-container-high shadow-sm text-xs">
                  <span className="material-symbols-outlined text-primary text-base">verified</span>
                  <span className="font-bold text-on-surface">
                    {isArabic ? 'صناعة سعودية معتمدة' : 'Certified Saudi National Industry'}
                  </span>
                </div>
                <span className="font-label-metric text-[11px] text-tertiary">
                  {isArabic ? 'مطابقة للمواصفات القياسية السعودية والخليجية' : 'Compliant with SASO & GSO Standards'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MAIN SITE FOOTER ================= */}
      <footer data-cms-section="global_footer" className="w-full bg-surface-container-low pt-12 sm:pt-16 pb-24 sm:pb-space-lg text-on-surface-variant shadow-[0_-1px_12px_rgba(15,23,42,0.06)]">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-xl">

          {/* 5-Column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-lg">
            {/* Column 1 & 2: Brand Information */}
            <div className="lg:col-span-2 space-y-space-md">
              <div className="flex flex-col items-start gap-3">
                <Image
                  alt="HEX"
                  src="/assets/hex-logo.png"
                  width={150}
                  height={40}
                  className="h-10 w-auto object-contain"
                />
                <span className="font-headline-sm text-headline-sm font-bold text-on-surface">
                  {isArabic ? 'HEX للصناعات الميكانيكية' : 'HEX for International Industries'}
                </span>
              </div>
              <p className="font-body-md text-body-md text-tertiary max-w-md">
                {isArabic
                  ? (footerData?.company_bio?.ar || 'المصنع السعودي المتقدم في تقنيات التهوية الصناعية، أنظمة السوائل، والحلول الكهروميكانيكية (MEP) للمشاريع العملاقة بالمملكة والشرق الأوسط.')
                  : (footerData?.company_bio?.en || 'A leading Saudi national brand specializing in high-performance mechanical ventilation, fluid control systems, and electro-mechanical (MEP) solutions for major developments in KSA and the Middle East.')}
              </p>
              <div className="space-y-2 pt-2">
                <div className="flex items-start gap-2 font-body-sm text-body-sm text-tertiary">
                  <span className="material-symbols-outlined text-[18px] text-primary mt-0.5">location_on</span>
                  <span>
                    {isArabic
                      ? (contact.addressAr || footerData?.contact_info?.address_ar || 'شارع سلمة بن كحيل، حي الشعلة، الدمام، المملكة العربية السعودية')
                      : (contact.addressEn || footerData?.contact_info?.address_en || 'Salma bin Kuhail St, Al-Shu’lah District, Dammam, Kingdom of Saudi Arabia')}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-body-sm text-body-sm text-tertiary">
                  <span className="material-symbols-outlined text-[18px] text-primary">mail</span>
                  <a href={`mailto:${contact.email || footerData?.contact_info?.email || ''}`} className="hover:text-primary transition-colors">
                    <span dir="ltr">{contact.email || footerData?.contact_info?.email || ''}</span>
                  </a>
                </div>
                <a
                  href={`tel:${(contact.phoneRaw || footerData?.contact_info?.phone || '').replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 font-body-sm text-body-sm text-tertiary hover:text-primary transition-colors group pt-0.5"
                >
                  <span className="material-symbols-outlined text-[18px] text-primary group-hover:scale-110 transition-transform">call</span>
                  <span dir="ltr" className="font-semibold text-on-surface hover:text-primary">
                    {contact.phone || footerData?.contact_info?.phone || ''}
                  </span>
                </a>
              </div>
            </div>

            {/* Column 3: Products */}
            <div>
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-space-sm">
                {isArabic ? 'المنتجات' : 'Products'}
              </h4>
              <ul className="space-y-2.5 font-body-sm text-body-sm text-tertiary">
                <li>
                  <Link href="/products" className="hover:text-primary transition-colors">
                    {isArabic ? 'مراوح التهوية المركزية' : 'Central Inline Ventilation'}
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-primary transition-colors">
                    {isArabic ? 'شفاطات المطابخ الاحترافية' : 'Kitchen Hoods (HEX HOOD)'}
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-primary transition-colors">
                    {isArabic ? 'مراوح الأسطح الصناعية' : 'Industrial Roof Fans'}
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-primary transition-colors">
                    {isArabic ? 'مضخات السوائل الذكية' : 'Smart Water Booster Pumps'}
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="hover:text-primary transition-colors">
                    {isArabic ? 'صفايات ستانلس ستيل 304' : '304 Stainless Steel Drains'}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Quick Links (Dynamic from CMS) */}
            <div>
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-space-sm">
                {isArabic ? 'روابط سريعة' : 'Quick Links'}
              </h4>
              <ul className="space-y-2.5 font-body-sm text-body-sm text-tertiary">
                {footerData?.quick_links && footerData.quick_links.length > 0 ? (
                  footerData.quick_links.map((link, idx) => (
                    <li key={idx}>
                      <Link href={link.url || '#'} className="hover:text-primary transition-colors">
                        {isArabic ? link.title_ar || link.title_en : link.title_en || link.title_ar}
                      </Link>
                    </li>
                  ))
                ) : (
                  <>
                    <li>
                      <Link href="/cfm-calculator" className="hover:text-primary transition-colors">
                        {isArabic ? 'حاسبة تدفق الهواء (CFM)' : 'Airflow CFM Calculator'}
                      </Link>
                    </li>
                    <li>
                      <Link href="/distributor" className="hover:text-primary transition-colors">
                        {isArabic ? 'بوابة الموزعين المعتمدين' : 'Authorized Distributors'}
                      </Link>
                    </li>
                    <li>
                      <Link href="/projects" className="hover:text-primary transition-colors">
                        {isArabic ? 'مشاريع البنية التحتية' : 'Major Projects Portfolio'}
                      </Link>
                    </li>
                    <li>
                      <Link href="/about" className="hover:text-primary transition-colors">
                        {isArabic ? 'سياسة الاستبدال والضمان' : 'Warranty & Replacement Policy'}
                      </Link>
                    </li>
                    <li>
                      <Link href="/contact" className="hover:text-primary transition-colors">
                        {isArabic ? 'طلب استشارة هندسية' : 'Request Engineering Consultation'}
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>

            {/* Column 5: Engineering Bulletin */}
            <div className="space-y-space-sm">
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold">
                {isArabic ? 'النشرة الهندسية' : 'Engineering Bulletin'}
              </h4>
              <p className="font-body-sm text-body-sm text-tertiary">
                {isArabic
                  ? 'نشرة بريدية للمهندسين والمقاولين بآخر التحديثات والمعايير الهندسية.'
                  : 'Periodic newsletter for MEP engineers, consultants and contractors with the latest technical updates.'}
              </p>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
              >
                <span className="material-symbols-outlined text-[15px]">article</span>
                <span>{isArabic ? 'تصفح مقالات النشرة الهندسية' : 'Browse Engineering Bulletin'}</span>
                <span className="material-symbols-outlined text-[14px]">
                  {isArabic ? 'arrow_back' : 'arrow_forward'}
                </span>
              </Link>
              {subscribed ? (
                <div className="p-3 rounded-lg bg-surface-container text-secondary text-sm font-semibold">
                  {isArabic ? '✓ تم الاشتراك بنجاح!' : '✓ Subscribed successfully!'}
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={isArabic ? 'بريدك الإلكتروني المهني' : 'Work email address'}
                    className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm placeholder:text-tertiary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                  <input
                    type="text"
                    name="website"
                    value={trap}
                    onChange={(e) => setTrap(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />
                  {subscribeError && (
                    <p role="alert" className="text-xs font-semibold text-primary">
                      {isArabic ? 'تعذر الاشتراك، يرجى المحاولة مرة أخرى.' : 'Could not subscribe, please try again.'}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={subscribing}
                    className="disabled:opacity-60 w-full px-4 py-2.5 rounded bg-primary-container text-white hover:bg-inverse-primary hover:text-white font-body-md text-body-md font-bold transition-all shadow-[0_2px_10px_rgba(229,25,36,0.3)] hover:shadow-[0_4px_16px_rgba(229,25,36,0.45)] active:scale-[0.98] cursor-pointer"
                  >
                    {subscribing ? (isArabic ? 'جارٍ الإرسال…' : 'Sending…') : (isArabic ? 'اشترك الآن' : 'Subscribe Now')}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-space-md flex flex-col md:flex-row items-center justify-between gap-4 font-label-technical text-label-technical text-tertiary text-center border-t border-surface-container-high">
            <p>
              {isArabic
                ? (footerData?.copyright_ar || '© 2026 مصنع HEX للأنظمة الهندسية ومواد البناء. جميع الحقوق محفوظة.')
                : (footerData?.copyright_en || '© 2026 HEX for International Industries. All rights reserved.')}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
              <span>{isArabic ? 'شهادة الجودة ISO 9001:2015' : 'ISO 9001:2015 Certified'}</span>
              <span>•</span>
              <span>{isArabic ? 'معتمد SASO' : 'SASO Compliant'}</span>
              <span>•</span>
              <span>{isArabic ? 'كود البناء السعودي SBC' : 'Saudi Building Code SBC'}</span>
              <span>•</span>
              <button
                type="button"
                onClick={() => setLanguage(isArabic ? 'en' : 'ar')}
                className="text-primary hover:underline cursor-pointer font-bold"
              >
                {isArabic ? 'English Version' : 'النسخة العربية'}
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button (Right in English, Left in Arabic) with generous bottom spacing & circular pill */}
      <div
        className={`whatsapp-floating-widget fixed bottom-8 sm:bottom-10 z-50 transition-all duration-300 ${
          isArabic ? 'left-5 sm:left-6' : 'right-5 sm:right-6'
        }`}
      >
        <a
          href={`https://wa.me/${contact.whatsappDigits || (footerData?.contact_info?.phone || '').replace(/\D/g, '')}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          title="WhatsApp - HEX Industrial"
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full aspect-square bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] hover:shadow-[0_12px_32px_rgba(37,211,102,0.65)] hover:scale-110 active:scale-95 flex items-center justify-center transition-all duration-300 group cursor-pointer overflow-hidden"
        >
          <svg
            className="w-8 h-8 sm:w-9 sm:h-9 fill-white transition-transform group-hover:scale-105"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.652-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.457h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </a>
      </div>
    </>
  );
}
