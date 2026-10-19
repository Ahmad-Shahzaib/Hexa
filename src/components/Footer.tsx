'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/context/LanguageContext';

export default function Footer() {
  const { isArabic, setLanguage } = useLanguage();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <>
      <footer className="w-full bg-surface-container-low pt-space-xl pb-24 sm:pb-space-lg text-on-surface-variant shadow-[0_-1px_12px_rgba(15,23,42,0.08)]">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-xl">
          {/* Top 5-Year Guarantee Bar */}
          <div className="p-space-md sm:p-space-lg rounded-xl bg-surface-container flex flex-col md:flex-row items-center justify-between gap-space-md">
            <div className="flex flex-col sm:flex-row items-center text-center sm:text-start gap-space-md">
              <div className="w-14 h-14 shrink-0 rounded-xl bg-secondary/15 flex items-center justify-center text-secondary shadow-[0_0_20px_rgba(255,185,85,0.15)]">
                <span className="material-symbols-outlined text-3xl">verified_user</span>
              </div>
              <div>
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">
                    {isArabic
                      ? 'ضمان 5 سنوات استبدال فوري معتمد'
                      : '5-Year Certified Immediate Replacement Guarantee'}
                  </span>
                  <span className="font-label-metric text-label-metric bg-secondary text-on-secondary px-2 py-0.5 rounded font-bold">
                    SASO CERTIFIED
                  </span>
                </div>
                <p className="font-body-sm text-body-sm text-tertiary mt-1">
                  {isArabic
                    ? 'نلتزم بأعلى معايير الجودة الهندسية، مع استبدال فوري لجميع أنظمة ومعدات HEX.'
                    : 'Committed to superior engineering standards, offering immediate showroom replacement across all HEX equipment.'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-space-sm">
              <span className="font-label-technical text-label-technical text-tertiary">
                {isArabic ? 'سجل تجاري: 2050123456' : 'CR: 2050123456'}
              </span>
            </div>
          </div>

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
                  ? 'المصنع السعودي المتقدم في تقنيات التهوية الصناعية، أنظمة السوائل، والحلول الكهروميكانيكية (MEP) للمشاريع العملاقة بالمملكة والشرق الأوسط.'
                  : 'A leading Saudi national brand specializing in high-performance mechanical ventilation, fluid control systems, and electro-mechanical (MEP) solutions for major developments in KSA and the Middle East.'}
              </p>
              <div className="space-y-2 pt-2">
                <div className="flex items-start gap-2 font-body-sm text-body-sm text-tertiary">
                  <span className="material-symbols-outlined text-[18px] text-primary mt-0.5">location_on</span>
                  <span>
                    {isArabic
                      ? 'الدمام، المملكة العربية السعودية - طريق الملك فهد، المدينة الصناعية الثانية'
                      : 'King Fahd Road, 2nd Industrial City, Dammam, Kingdom of Saudi Arabia'}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-body-sm text-body-sm text-tertiary">
                  <span className="material-symbols-outlined text-[18px] text-primary">mail</span>
                  <span dir="ltr">engineering@hex-sa.com</span>
                </div>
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

            {/* Column 4: Solutions and Support */}
            <div>
              <h4 className="font-headline-sm text-headline-sm text-on-surface font-semibold mb-space-sm">
                {isArabic ? 'الحلول والدعم' : 'Solutions & Support'}
              </h4>
              <ul className="space-y-2.5 font-body-sm text-body-sm text-tertiary">
                <li>
                  <Link href="/cfm-calculator" className="hover:text-primary transition-colors">
                    {isArabic ? 'حاسبة تدفق الهواء (CFM)' : 'Airflow CFM Calculator'}
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-primary transition-colors">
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
                  <button
                    type="submit"
                    className="w-full px-4 py-2 rounded bg-surface-container-highest text-on-surface hover:bg-primary-container hover:text-on-primary-container font-body-md text-body-md font-semibold transition-all cursor-pointer"
                  >
                    {isArabic ? 'اشترك الآن' : 'Subscribe Now'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-space-md flex flex-col md:flex-row items-center justify-between gap-4 font-label-technical text-label-technical text-tertiary text-center border-t border-surface-container-high">
            <p>
              {isArabic
                ? '© 2026 مصنع HEX للأنظمة الهندسية ومواد البناء. جميع الحقوق محفوظة.'
                : '© 2026 HEX for International Industries. All rights reserved.'}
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

      {/* Floating WhatsApp Button (Right in English, Left in Arabic) */}
      <div
        className={`whatsapp-floating-widget fixed bottom-5 sm:bottom-6 z-50 transition-all duration-300 ${
          isArabic ? 'left-5 sm:left-6' : 'right-5 sm:right-6'
        }`}
      >
        <a
          href="https://wa.me/966138000000"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          title="WhatsApp - HEX Industrial"
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] hover:shadow-[0_12px_32px_rgba(37,211,102,0.65)] hover:scale-110 active:scale-95 flex items-center justify-center transition-all duration-300 group cursor-pointer"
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
