'use client';

import React, { useEffect, useMemo } from 'react';
import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useSiteContact } from '@/hooks/useSiteContact';
import {
  fetchContactSections,
  fetchContactHero,
  fetchContactFormConfig,
  fetchContactInfoCards,
  setContactSections,
} from '@/redux/pages/contact';

export default function ContactContent({ initialSections }: { initialSections?: Record<string, any> }) {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();
  const contact = useSiteContact();

  // Redux bulk sections
  const reduxSections = useAppSelector((state) => state.contact.sections);

  // Redux dedicated section selectors with fallback to bulk sections and server initialSections
  const heroSec = useAppSelector((state) => state.contactHero.data) || reduxSections['contact_hero'] || initialSections?.['contact_hero'];
  const formConfigSec = useAppSelector((state) => state.contactForm.data) || reduxSections['contact_form_config'] || initialSections?.['contact_form_config'];
  const infoCardsSec = useAppSelector((state) => state.contactInfo.data) || reduxSections['contact_info_cards'] || initialSections?.['contact_info_cards'];

  useEffect(() => {
    if (initialSections && Object.keys(initialSections).length > 0) {
      dispatch(setContactSections(initialSections));
    }
    dispatch(fetchContactSections());
    dispatch(fetchContactHero());
    dispatch(fetchContactFormConfig());
    dispatch(fetchContactInfoCards());
  }, [dispatch, initialSections]);

  const defaultCards = useMemo(() => [
    {
      key: 'hotline',
      title_ar: 'الرقم الموحد المباشر',
      title_en: 'Toll-Free Phone',
      value: contact.phone,
      value_ar: contact.phone,
      value_en: contact.phone,
      icon: 'call',
      link: `tel:${contact.phoneRaw}`,
      color: 'bg-primary-container/15 text-primary-container',
    },
    {
      key: 'email',
      title_ar: 'البريد الإلكتروني الهندسي',
      title_en: 'Engineering Email',
      value: contact.email,
      value_ar: contact.email,
      value_en: contact.email,
      icon: 'mail',
      link: `mailto:${contact.email}`,
      color: 'bg-secondary/15 text-secondary',
    },
    {
      key: 'headquarters',
      title_ar: 'المقر الرئيسي والمستودعات',
      title_en: 'Headquarters & Logistics',
      value_ar: contact.addressAr,
      value_en: contact.addressEn,
      icon: 'location_on',
      color: 'bg-surface-container text-on-surface',
    },
    {
      key: 'working_hours',
      title_ar: 'ساعات العمل والدعم الفني',
      title_en: 'Working Hours',
      value_ar: contact.workingHoursAr,
      value_en: contact.workingHoursEn,
      icon: 'schedule',
      color: 'bg-secondary/15 text-secondary',
    },
  ], [contact]);

  const rawCards = (infoCardsSec?.meta?.cards as any[]) || defaultCards;
  const cardsList = useMemo(() => {
    return rawCards.map((c: any) => {
      if (c.key === 'hotline' || c.icon === 'call') {
        const phoneVal =
          contact.isLoaded && contact.phone
            ? contact.phone
            : (c.value_ar || c.value_en || c.value || contact.phone || '+966 13 800 0000');
        const phoneRaw = String(phoneVal).replace(/\s+/g, '');
        return {
          ...c,
          value: phoneVal,
          value_ar: phoneVal,
          value_en: phoneVal,
          link: `tel:${phoneRaw}`,
        };
      }
      if (c.key === 'email' || c.icon === 'mail') {
        const emailVal =
          contact.isLoaded && contact.email
            ? contact.email
            : (c.value_ar || c.value_en || c.value || contact.email || 'engineering@hex-sa.com');
        return {
          ...c,
          value: emailVal,
          value_ar: emailVal,
          value_en: emailVal,
          link: `mailto:${emailVal.trim()}`,
        };
      }
      if (c.key === 'headquarters' || c.icon === 'location_on') {
        return {
          ...c,
          value_ar: (contact.isLoaded && contact.addressAr) ? contact.addressAr : (c.value_ar || contact.addressAr),
          value_en: (contact.isLoaded && contact.addressEn) ? contact.addressEn : (c.value_en || contact.addressEn),
        };
      }
      if (c.key === 'working_hours' || c.icon === 'schedule') {
        return {
          ...c,
          value_ar: (contact.isLoaded && contact.workingHoursAr) ? contact.workingHoursAr : (c.value_ar || contact.workingHoursAr),
          value_en: (contact.isLoaded && contact.workingHoursEn) ? contact.workingHoursEn : (c.value_en || contact.workingHoursEn),
        };
      }
      return c;
    });
  }, [rawCards, contact]);

  return (
    <div
      suppressHydrationWarning
      data-gramm="false"
      data-gramm_editor="false"
      data-enable-grammarly="false"
      className="w-full"
    >
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high">
        {/* Background Banner Image & Overlays */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <Image
            src={heroSec?.media_url || '/assets/about-engineering.webp'}
            alt="HEX Engineering Consultation & Technical Support"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105 opacity-20 dark:opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/90 to-surface-container-lowest/60 rtl:bg-gradient-to-l" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-container-lowest to-transparent" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute -top-32 right-1/4 w-[380px] h-[380px] bg-primary/10 rounded-full blur-[140px]" />
        </div>
        <div className="max-w-[1440px] mx-auto px-margin relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-secondary/10 border border-secondary/25 text-secondary shadow-[0_2px_12px_rgba(245,166,35,0.12)]">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="font-label-technical text-[10.5px] sm:text-xs font-bold uppercase tracking-wider text-secondary">
              {heroSec?.meta?.tag || 'ENGINEERING HOTLINE & CONSULTATION'}
            </span>
          </div>
          <h1 className="font-display-hero text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-on-surface font-extrabold leading-[1.2] sm:leading-[1.15] tracking-tight text-balance">
            {isArabic
              ? heroSec?.title_ar || heroSec?.title || 'تواصل مع فريق المهندسين في HEX'
              : heroSec?.title_en || heroSec?.title || 'Connect with HEX Project Engineering Team'}
          </h1>
          <p className="font-body-lg text-sm sm:text-base md:text-lg text-tertiary max-w-2xl leading-relaxed">
            {isArabic
              ? heroSec?.subtitle_ar || heroSec?.subtitle || heroSec?.content_ar || 'نقدم الدعم الفني لحسابات تدفق الهواء CFM، مراجعة المخططات الهندسية، واعتماد كراسات المواصفات لكبرى المشاريع في المملكة.'
              : heroSec?.subtitle_en || heroSec?.subtitle || heroSec?.content_en || 'We provide technical support for CFM airflow calculations, CAD drawings, hydraulic head sizing, and project submittals.'}
          </p>
        </div>
      </section>

      {/* Main Form & Info Grid */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-space-xl items-start">
            {/* Form */}
            <div className="lg:col-span-7 bg-surface-container-low/90 backdrop-blur-md p-4 sm:p-space-lg rounded-2xl shadow-xl border border-surface-container-high/80">
              <h2 className="font-headline-md text-xl sm:text-2xl text-on-surface font-bold mb-4 sm:mb-space-md">
                {isArabic
                  ? formConfigSec?.title_ar || formConfigSec?.title || 'احجز استشارة أو اطلب عرض سعر'
                  : formConfigSec?.title_en || formConfigSec?.title || 'Request Consultation or Quote'}
              </h2>
              <ContactForm />
            </div>

            {/* Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-3.5 sm:space-y-space-md">
              {cardsList.map((card: any, idx: number) => {
                const cardTitle = isArabic ? card.title_ar : card.title_en;
                const cardValue = isArabic
                  ? card.value_ar || card.value
                  : card.value_en || card.value;
                const isPhone = card.key === 'hotline' || card.icon === 'call';
                const isEmail = card.key === 'email' || card.icon === 'mail';

                return (
                  <div
                    key={idx}
                    className="p-4 sm:p-space-md rounded-2xl bg-surface-container-low/90 backdrop-blur-md border border-surface-container-high/80 shadow-sm space-y-2.5 sm:space-y-space-sm"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 ${
                          card.color ||
                          (idx === 0
                            ? 'bg-primary-container/15 text-primary-container'
                            : idx === 1
                            ? 'bg-secondary/15 text-secondary'
                            : 'bg-surface-container text-on-surface')
                        }`}
                      >
                        <span className="material-symbols-outlined text-2xl">
                          {card.icon || 'call'}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <span className="text-xs sm:text-[13px] text-tertiary font-medium block mb-0.5">
                          {cardTitle}
                        </span>
                        {isPhone ? (
                          <a
                            href={`tel:${cardValue.replace(/\s+/g, '')}`}
                            className="text-base sm:text-[17px] text-on-surface font-semibold inline-flex items-center min-h-[44px] hover:text-primary transition-colors tracking-wide"
                            dir="ltr"
                          >
                            {cardValue}
                          </a>
                        ) : isEmail ? (
                          <a
                            href={`mailto:${cardValue}`}
                            className="text-base sm:text-[17px] text-on-surface font-semibold inline-flex items-center min-h-[44px] hover:text-primary transition-colors truncate"
                            dir="ltr"
                          >
                            {cardValue}
                          </a>
                        ) : (
                          <p className="text-base sm:text-[17px] text-on-surface font-semibold leading-snug">
                            {cardValue}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
