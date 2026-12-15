'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { getApiBaseUrl } from '@/lib/api';
import { clearBasket, removeFromBasket, setQuantity, useQuoteBasket } from '@/lib/quoteBasket';
import { clearCompare } from '@/lib/compareList';

const field =
  'w-full px-3 py-2.5 rounded-lg bg-surface-container-lowest border border-surface-container-high text-on-surface text-sm placeholder:text-tertiary focus:outline-none focus:ring-1 focus:ring-primary';

export default function QuoteRequestContent() {
  const { isArabic } = useLanguage();
  const t = (ar: string, en: string) => (isArabic ? ar : en);
  const items = useQuoteBasket();
  const [form, setForm] = useState({ name: '', phone: '', email: '', company_name: '', city: '', project_type: 'villa', message: '' });
  const [document_, setDocument] = useState<File | null>(null);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [reference, setReference] = useState('');

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending || items.length === 0) return;
    setSending(true);
    setError('');
    try {
      const data = new FormData();
      Object.entries(form).forEach(([k, v]) => v && data.append(k, v));
      data.append('source', 'product_page');
      data.append(
        'items',
        JSON.stringify(items.map((i) => ({ slug: i.slug, name: isArabic ? i.nameAr || i.name : i.name, model: i.model || null, quantity: i.quantity })))
      );
      if (document_) data.append('document', document_);

      const token = localStorage.getItem('hex_customer_token');
      const res = await fetch(`${getApiBaseUrl()}/quotes`, {
        method: 'POST',
        headers: { Accept: 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: data,
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.message || '');
      setReference(`HEX-RFQ-${String(json.data.id).padStart(5, '0')}`);
      clearBasket();
      clearCompare(); // the comparison is done once the quote is sent
    } catch (err: any) {
      setError(err?.message || t('تعذر إرسال الطلب، يرجى المحاولة مرة أخرى.', 'Could not send the request, please try again.'));
    } finally {
      setSending(false);
    }
  };

  if (reference) {
    return (
      <section className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <span className="material-symbols-outlined text-5xl text-primary">task_alt</span>
        <h1 className="text-2xl font-bold text-on-surface">{t('تم استلام طلب السعر', 'Your quote request was received')}</h1>
        <p className="text-tertiary">
          {t('الرقم المرجعي', 'Reference')}: <strong className="text-on-surface" dir="ltr">{reference}</strong>
        </p>
        <p className="text-tertiary">{t('سنرسل لك عرض السعر على بريدك الإلكتروني.', 'We will email you the priced quote.')}</p>
        <Link href="/products" className="inline-block text-primary font-semibold underline">
          {t('العودة إلى المنتجات', 'Back to products')}
        </Link>
      </section>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-10 space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">{t('طلب عرض سعر', 'Request a quotation')}</h1>
        <p className="text-tertiary text-sm">
          {t('حدد المنتجات والكميات، وأرفق المخططات إن وجدت.', 'Choose the products and quantities, and attach drawings if you have them.')}
        </p>
      </header>

      {items.length === 0 ? (
        <div className="p-8 rounded-2xl bg-surface-container-low border border-surface-container-high text-center space-y-3">
          <p className="text-on-surface">{t('لم تضف أي منتج بعد.', 'You have not added any products yet.')}</p>
          <Link href="/products" className="inline-block px-5 py-3 rounded-full bg-primary-container text-white font-bold text-sm">
            {t('تصفح المنتجات', 'Browse products')}
          </Link>
        </div>
      ) : (
        <>
          <ul className="space-y-3">
            {items.map((item) => (
              <li
                key={`${item.slug}-${item.model || ''}`}
                className="flex flex-wrap items-center gap-3 p-3 rounded-xl bg-surface-container-low border border-surface-container-high"
              >
                <div className="flex-1 min-w-[180px]">
                  <Link href={`/products/${item.slug}`} className="font-bold text-on-surface text-sm hover:text-primary">
                    {isArabic ? item.nameAr || item.name : item.name}
                  </Link>
                  {item.model && <div className="text-xs text-tertiary" dir="ltr">{item.model}</div>}
                </div>
                <label className="flex items-center gap-2 text-xs text-tertiary">
                  {t('الكمية', 'Qty')}
                  <input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => setQuantity(item, Number(e.target.value))}
                    className={`${field} w-24`}
                  />
                </label>
                <button type="button" onClick={() => removeFromBasket(item)} className="text-xs font-semibold text-primary cursor-pointer">
                  {t('حذف', 'Remove')}
                </button>
              </li>
            ))}
          </ul>

          <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-surface-container-low border border-surface-container-high">
            <input className={field} required placeholder={t('الاسم *', 'Name *')} value={form.name} onChange={set('name')} />
            <input className={field} required type="tel" placeholder={t('رقم الجوال *', 'Phone *')} value={form.phone} onChange={set('phone')} />
            <input className={field} required type="email" placeholder={t('البريد الإلكتروني *', 'Email *')} value={form.email} onChange={set('email')} />
            <input className={field} placeholder={t('الشركة / المقاول', 'Company / contractor')} value={form.company_name} onChange={set('company_name')} />
            <input className={field} placeholder={t('المدينة', 'City')} value={form.city} onChange={set('city')} />
            <select className={field} value={form.project_type} onChange={set('project_type')}>
              <option value="villa">{t('فيلا سكنية', 'Private villa')}</option>
              <option value="commercial">{t('تجاري', 'Commercial')}</option>
              <option value="hospitality">{t('فندقي / مطاعم', 'Hospitality')}</option>
              <option value="industrial">{t('صناعي', 'Industrial')}</option>
            </select>
            <textarea className={`${field} sm:col-span-2`} rows={4} placeholder={t('تفاصيل المشروع', 'Project details')} value={form.message} onChange={set('message')} />
            <label className="sm:col-span-2 text-xs text-tertiary space-y-1">
              <span className="block">{t('مخططات أو جدول كميات (حتى 25 ميجابايت)', 'Drawings or bill of quantities (up to 25 MB)')}</span>
              <input type="file" onChange={(e) => setDocument(e.target.files?.[0] || null)} />
            </label>
            {error && <p role="alert" className="sm:col-span-2 text-sm font-semibold text-primary">{error}</p>}
            <button
              type="submit"
              disabled={sending}
              className="sm:col-span-2 px-5 py-3 rounded-full bg-primary-container text-white font-bold disabled:opacity-60 cursor-pointer"
            >
              {sending ? t('جارٍ الإرسال…', 'Sending…') : t('إرسال طلب السعر', 'Send quote request')}
            </button>
          </form>
        </>
      )}
    </section>
  );
}
