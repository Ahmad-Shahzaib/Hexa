'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { getApiBaseUrl } from '@/lib/api';

const field =
  'w-full px-3 py-2.5 rounded-lg bg-surface-container-lowest border border-surface-container-high text-on-surface text-sm placeholder:text-tertiary focus:outline-none focus:ring-1 focus:ring-primary';
const button = 'sm:col-span-2 px-5 py-3 rounded-full bg-primary-container text-white font-bold disabled:opacity-60 cursor-pointer';
const card = 'grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-surface-container-low border border-surface-container-high';

type Tab = 'register' | 'claim' | 'status';
export interface WarrantyProduct {
  slug: string;
  name: string;
  nameAr: string;
}

async function post(path: string, body: FormData) {
  const res = await fetch(`${getApiBaseUrl()}/warranty/${path}`, { method: 'POST', headers: { Accept: 'application/json' }, body });
  const json = await res.json().catch(() => null);
  return { ok: res.ok, status: res.status, json };
}

export default function WarrantyContent({ products }: { products: WarrantyProduct[] }) {
  const { isArabic } = useLanguage();
  const t = (ar: string, en: string) => (isArabic ? ar : en);
  const [tab, setTab] = useState<Tab>('register');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState<{ title: string; reference: string } | null>(null);
  const [result, setResult] = useState<any>(null);

  const switchTab = (next: Tab) => {
    setTab(next);
    setError('');
    setDone(null);
    setResult(null);
  };

  const explain = (r: { status: number; json: any }) => {
    if (r.status === 404) return t('لا يوجد ضمان بهذا الرقم المرجعي والبريد.', 'No warranty matches this reference and email.');
    if (r.json?.code === 'not_valid') return t('هذا الضمان غير صالح لتقديم مطالبة.', 'This warranty is not valid for a claim.');
    if (r.json?.errors?.serial_number) return t('هذا الرقم التسلسلي مسجل مسبقاً.', 'This serial number is already registered.');
    if (r.status === 429) return t('محاولات كثيرة، حاول بعد دقيقة.', 'Too many attempts, try again in a minute.');
    return r.json?.message || t('تعذر الإرسال، يرجى المحاولة مرة أخرى.', 'Could not send, please try again.');
  };

  const handle = (path: 'register' | 'claim' | 'status') => async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const data = new FormData(form);

    if (path === 'register') {
      if (!data.get('serial_number') && !data.get('invoice_number')) {
        setError(t('أدخل الرقم التسلسلي أو رقم الفاتورة.', 'Enter the serial number or the invoice number.'));
        return;
      }
      data.set('locale', isArabic ? 'ar' : 'en');
    }

    setSending(true);
    setError('');
    setResult(null);
    try {
      const r = await post(path, data);
      if (!r.ok) {
        setError(explain(r));
        return;
      }
      if (path === 'status') {
        setResult(r.json.data);
        return;
      }
      form.reset();
      setDone({
        title: path === 'register' ? t('تم استلام تسجيل الضمان', 'Warranty registration received') : t('تم استلام المطالبة', 'Claim received'),
        reference: r.json.reference,
      });
    } catch {
      setError(t('تعذر الاتصال، يرجى المحاولة مرة أخرى.', 'Connection problem, please try again.'));
    } finally {
      setSending(false);
    }
  };

  const errorLine = error && <p role="alert" className="sm:col-span-2 text-sm font-semibold text-primary">{error}</p>;

  return (
    <section className="max-w-3xl mx-auto px-4 py-10 space-y-6">
      <header className="space-y-2">
        <h1 className="text-2xl sm:text-3xl font-bold text-on-surface">{t('الضمان وخدمة ما بعد البيع', 'Warranty & After-Sales')}</h1>
        <p className="text-sm text-tertiary">
          {t('سجّل ضمان منتجك، أو قدّم مطالبة، أو تابع حالتها.', 'Register your product warranty, file a claim, or check its status.')}
        </p>
      </header>

      <div role="tablist" className="flex flex-wrap gap-2">
        {(
          [
            ['register', t('تسجيل الضمان', 'Register warranty')],
            ['claim', t('تقديم مطالبة', 'File a claim')],
            ['status', t('متابعة الحالة', 'Check status')],
          ] as [Tab, string][]
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => switchTab(key)}
            className={`px-4 py-2.5 rounded-full text-sm font-bold border cursor-pointer ${
              tab === key ? 'bg-primary-container text-white border-transparent' : 'bg-surface-container text-on-surface border-surface-container-high'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {done && (
        <div role="status" className="p-4 rounded-xl bg-surface-container border border-surface-container-high text-on-surface">
          <strong>{done.title}.</strong> {t('الرقم المرجعي', 'Reference')}: <strong dir="ltr">{done.reference}</strong>
          <div className="text-xs text-tertiary mt-1">{t('احتفظ بهذا الرقم، وسيصلك أيضاً بالبريد.', 'Keep this number; it is also emailed to you.')}</div>
        </div>
      )}

      {tab === 'register' && (
        <form onSubmit={handle('register')} className={card}>
          <select name="product_slug" required className={`${field} sm:col-span-2`} defaultValue="">
            <option value="" disabled>
              {t('اختر المنتج *', 'Select the product *')}
            </option>
            {products.map((p) => (
              <option key={p.slug} value={p.slug}>
                {isArabic ? p.nameAr || p.name : p.name}
              </option>
            ))}
          </select>
          <input name="serial_number" className={field} placeholder={t('الرقم التسلسلي', 'Serial number')} />
          <input name="invoice_number" className={field} placeholder={t('رقم الفاتورة', 'Invoice number')} />
          <label className="text-xs text-tertiary space-y-1">
            <span className="block">{t('تاريخ الشراء *', 'Purchase date *')}</span>
            <input name="purchase_date" type="date" required max={new Date().toISOString().slice(0, 10)} className={field} />
          </label>
          <label className="text-xs text-tertiary space-y-1">
            <span className="block">{t('اسم المتجر / البائع', 'Store / seller')}</span>
            <input name="seller_name" className={field} />
          </label>
          <input name="name" required className={field} placeholder={t('الاسم *', 'Name *')} />
          <input name="phone" type="tel" required className={field} placeholder={t('رقم الجوال *', 'Phone *')} />
          <input name="email" type="email" required className={field} placeholder={t('البريد الإلكتروني *', 'Email *')} />
          <input name="city" className={field} placeholder={t('المدينة', 'City')} />
          <label className="sm:col-span-2 text-xs text-tertiary space-y-1">
            <span className="block">{t('صورة الفاتورة * (PDF أو صورة، حتى 10 ميجابايت)', 'Invoice copy * (PDF or image, up to 10 MB)')}</span>
            <input name="invoice" type="file" required accept=".pdf,.jpg,.jpeg,.png,.webp" />
          </label>
          {errorLine}
          <button type="submit" disabled={sending} className={button}>
            {sending ? t('جارٍ الإرسال…', 'Sending…') : t('تسجيل الضمان', 'Register warranty')}
          </button>
        </form>
      )}

      {tab === 'claim' && (
        <form onSubmit={handle('claim')} className={card}>
          <input name="reference" required className={field} placeholder={t('رقم تسجيل الضمان (WR-…) *', 'Warranty number (WR-…) *')} />
          <input name="email" type="email" required className={field} placeholder={t('البريد المستخدم في التسجيل *', 'Email used to register *')} />
          <textarea name="description" required minLength={10} rows={5} className={`${field} sm:col-span-2`} placeholder={t('صف المشكلة *', 'Describe the problem *')} />
          <label className="sm:col-span-2 text-xs text-tertiary space-y-1">
            <span className="block">{t('صور أو مستندات (حتى 5 ملفات)', 'Photos or documents (up to 5 files)')}</span>
            <input name="files[]" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.webp" />
          </label>
          {errorLine}
          <button type="submit" disabled={sending} className={button}>
            {sending ? t('جارٍ الإرسال…', 'Sending…') : t('إرسال المطالبة', 'Send claim')}
          </button>
        </form>
      )}

      {tab === 'status' && (
        <form onSubmit={handle('status')} className={card}>
          <input name="reference" required className={field} placeholder={t('رقم تسجيل الضمان (WR-…) *', 'Warranty number (WR-…) *')} />
          <input name="email" type="email" required className={field} placeholder={t('البريد المستخدم في التسجيل *', 'Email used to register *')} />
          {errorLine}
          <button type="submit" disabled={sending} className={button}>
            {sending ? t('جارٍ البحث…', 'Checking…') : t('عرض الحالة', 'Show status')}
          </button>
        </form>
      )}

      {result && (
        <div role="status" className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-2 text-sm text-on-surface">
          <div className="font-bold">{result.product}</div>
          <div>
            {t('الحالة', 'Status')}: <strong>{result.status_label?.[isArabic ? 'ar' : 'en']}</strong>
          </div>
          <div>
            {t('ينتهي الضمان في', 'Warranty ends')}: <strong dir="ltr">{result.expires_at}</strong>
            {result.expired && <span className="text-primary font-bold"> ({t('منتهي', 'expired')})</span>}
          </div>
          {result.claims?.length > 0 && (
            <ul className="pt-2 border-t border-surface-container-high space-y-1">
              {result.claims.map((c: any) => (
                <li key={c.reference}>
                  <span dir="ltr">{c.reference}</span> — {c.status_label?.[isArabic ? 'ar' : 'en']} <span className="text-tertiary" dir="ltr">({c.created_at})</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </section>
  );
}
