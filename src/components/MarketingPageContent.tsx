'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { getApiBaseUrl } from '@/lib/api';
import type { MarketingPage } from '@/lib/marketing';

const field =
  'w-full px-3 py-2.5 rounded-lg bg-surface-container-lowest border border-surface-container-high text-on-surface text-sm placeholder:text-tertiary focus:outline-none focus:ring-1 focus:ring-primary';

export default function MarketingPageContent({ page }: { page: MarketingPage }) {
  const { isArabic } = useLanguage();
  const t = (ar: string, en: string) => (isArabic ? ar : en);
  const pick = (ar?: string | null, en?: string | null) => (isArabic ? ar || en : en || ar) || '';
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const body = pick(page.body_ar, page.body_en);
  const buttonLabel = pick(page.button_label_ar, page.button_label_en);

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch(`${getApiBaseUrl()}/quotes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, project_type: 'commercial', marketing_page: page.slug }),
      });
      setState(res.ok ? 'sent' : 'error');
    } catch {
      setState('error');
    }
  };

  return (
    <main className="w-full bg-surface" dir={isArabic ? 'rtl' : 'ltr'}>
      <article className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-6">
        <header className="space-y-3">
          <h1 className="text-2xl sm:text-4xl font-bold text-on-surface">{pick(page.title_ar, page.title_en)}</h1>
          <p className="text-base text-tertiary">{pick(page.summary_ar, page.summary_en)}</p>
          {page.ends_at && <p className="text-sm font-semibold text-secondary">{t('العرض ساري حتى', 'Valid until')} {page.ends_at}</p>}
        </header>

        {page.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={page.image} alt={pick(page.title_ar, page.title_en)} className="w-full rounded-2xl border border-surface-container-high" />
        )}

        {/* Written by HEX staff in the CMS editor */}
        {body && (
          <div
            className="text-on-surface leading-relaxed space-y-3 [&_h2]:text-xl [&_h2]:font-bold [&_h3]:text-lg [&_h3]:font-bold [&_ul]:list-disc [&_ul]:ps-5 [&_ol]:list-decimal [&_ol]:ps-5 [&_a]:text-primary [&_a]:underline"
            dangerouslySetInnerHTML={{ __html: body }}
          />
        )}

        {buttonLabel && page.button_url && (
          <Link href={page.button_url} className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary-container text-white font-bold">
            {buttonLabel}
          </Link>
        )}

        {page.show_form &&
          (state === 'sent' ? (
            <p role="status" className="p-5 rounded-2xl bg-surface-container-low border border-primary/40 text-on-surface font-semibold">
              {t('شكراً لك، سيتواصل معك فريقنا قريباً.', 'Thank you. Our team will contact you soon.')}
            </p>
          ) : (
            <form onSubmit={send} className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-surface-container-low border border-surface-container-high">
              <h2 className="sm:col-span-2 text-lg font-bold text-on-surface">{t('تواصل معنا بخصوص هذا', 'Contact us about this')}</h2>
              <input name="name" required maxLength={255} placeholder={t('الاسم', 'Name')} className={field} />
              <input name="phone" required maxLength={50} type="tel" placeholder={t('رقم الجوال', 'Phone number')} className={field} />
              <input name="email" type="email" maxLength={255} placeholder={t('البريد الإلكتروني (اختياري)', 'Email (optional)')} className={field} />
              <input name="city" maxLength={100} placeholder={t('المدينة', 'City')} className={field} />
              <textarea name="message" rows={3} maxLength={4000} placeholder={t('رسالتك', 'Your message')} className={`sm:col-span-2 ${field}`} />
              {state === 'error' && (
                <p role="alert" className="sm:col-span-2 text-sm text-primary">{t('تعذر الإرسال، يرجى المحاولة مرة أخرى.', 'Could not send, please try again.')}</p>
              )}
              <button type="submit" disabled={state === 'sending'} className="sm:col-span-2 px-5 py-3 rounded-full bg-primary-container text-white font-bold disabled:opacity-60 cursor-pointer">
                {state === 'sending' ? t('جاري الإرسال...', 'Sending...') : t('إرسال', 'Send')}
              </button>
            </form>
          ))}
      </article>
    </main>
  );
}
