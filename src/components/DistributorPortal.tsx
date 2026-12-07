'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { getApiBaseUrl } from '@/lib/api';

const TOKEN_KEY = 'hex_customer_token';
const card = 'p-4 rounded-2xl bg-surface-container-low border border-surface-container-high';
const field =
  'px-3 py-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary';

type Tab = 'overview' | 'order' | 'orders' | 'invoices' | 'documents';
type State = 'loading' | 'signed-out' | 'no-account' | 'error' | 'ready';

const money = (v: number | null | undefined) =>
  v === null || v === undefined ? '—' : v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

async function api(path: string, init: RequestInit = {}) {
  const token = localStorage.getItem(TOKEN_KEY) || '';
  return fetch(`${getApiBaseUrl()}/distributor/${path}`, {
    ...init,
    cache: 'no-store',
    headers: { Accept: 'application/json', Authorization: `Bearer ${token}`, ...(init.headers || {}) },
  });
}

/** Files are private, so they are fetched with the sign-in token and then saved by the browser. */
async function download(path: string, name: string) {
  const res = await api(path);
  if (!res.ok) throw new Error(String(res.status));
  const url = URL.createObjectURL(await res.blob());
  const a = document.createElement('a');
  a.href = url;
  a.download = name || 'file';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

export default function DistributorPortal() {
  const { isArabic } = useLanguage();
  const t = (ar: string, en: string) => (isArabic ? ar : en);
  const lang = isArabic ? 'ar' : 'en';
  const [state, setState] = useState<State>('loading');
  const [me, setMe] = useState<any>(null);
  const [tab, setTab] = useState<Tab>('overview');
  const [products, setProducts] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [money_, setMoney] = useState<{ invoices: any[]; payments: any[] }>({ invoices: [], payments: [] });
  const [documents, setDocuments] = useState<any[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [models, setModels] = useState<Record<string, string>>({});
  const [search, setSearch] = useState('');
  const [notes, setNotes] = useState('');
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState('');

  const load = useCallback(async () => {
    if (!localStorage.getItem(TOKEN_KEY)) {
      setState('signed-out');
      return;
    }
    try {
      const res = await api('me');
      if (res.status === 401) return setState('signed-out');
      if (res.status === 403) return setState('no-account');
      if (!res.ok) return setState('error');
      setMe((await res.json()).data);
      setState('ready');
    } catch {
      setState('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    if (state !== 'ready') return;
    const read = async (path: string) => {
      const res = await api(path);
      return res.ok ? (await res.json()).data : null;
    };
    if (tab === 'order') read('products').then((d) => d && setProducts(d));
    if (tab === 'orders') read('orders').then((d) => d && setOrders(d));
    if (tab === 'invoices') read('invoices').then((d) => d && setMoney(d));
    if (tab === 'documents') read('documents').then((d) => d && setDocuments(d));
  }, [tab, state]);

  const chosen = products.filter((p) => quantities[p.slug] > 0);
  const total = chosen.reduce((sum, p) => sum + (p.price || 0) * quantities[p.slug], 0);

  const sendOrder = async () => {
    if (sending || chosen.length === 0) return;
    setSending(true);
    setMessage('');
    try {
      const res = await api('orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          notes,
          items: chosen.map((p) => ({ slug: p.slug, model: models[p.slug] || null, quantity: quantities[p.slug] })),
        }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) throw new Error(json?.message || '');
      setQuantities({});
      setNotes('');
      setMessage(`${t('تم إرسال الطلب', 'Order sent')}: ${json.reference}`);
      setTab('orders');
    } catch (e: any) {
      setMessage(e?.message || t('تعذر إرسال الطلب.', 'The order could not be sent.'));
    } finally {
      setSending(false);
    }
  };

  const getFile = (path: string, name: string) => () =>
    download(path, name).catch(() => setMessage(t('تعذر تنزيل الملف.', 'The file could not be downloaded.')));

  if (state !== 'ready') {
    return (
      <section className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-on-surface">{t('بوابة الموزعين', 'Distributor Portal')}</h1>
        {state === 'loading' && <p className="text-tertiary">{t('جارٍ التحميل…', 'Loading…')}</p>}
        {state === 'signed-out' && (
          <>
            <p className="text-tertiary">{t('سجّل الدخول بحساب الموزع للمتابعة.', 'Sign in with your distributor account to continue.')}</p>
            <Link href="/login?returnUrl=/distributor-portal" className="inline-block px-6 py-3 rounded-full bg-primary-container text-white font-bold">
              {t('تسجيل الدخول', 'Sign in')}
            </Link>
          </>
        )}
        {state === 'no-account' && (
          <>
            <p className="text-tertiary">{t('هذا الحساب ليس حساب موزع معتمد.', 'This account is not an approved distributor account.')}</p>
            <Link href="/become-a-distributor" className="text-primary font-semibold underline">
              {t('كن موزعاً', 'Become a distributor')}
            </Link>
          </>
        )}
        {state === 'error' && (
          <button type="button" onClick={load} className="text-primary font-semibold underline cursor-pointer">
            {t('تعذر التحميل، أعد المحاولة', 'Could not load, try again')}
          </button>
        )}
      </section>
    );
  }

  const tabs: [Tab, string][] = [
    ['overview', t('الملخص', 'Overview')],
    ...(me.permissions.order ? ([['order', t('طلب جديد', 'New order')]] as [Tab, string][]) : []),
    ['orders', t('طلباتي', 'My orders')],
    ...(me.permissions.invoices ? ([['invoices', t('الفواتير والمدفوعات', 'Invoices & payments')]] as [Tab, string][]) : []),
    ['documents', t('المستندات', 'Documents')],
  ];
  const visible = products.filter((p) => `${p.name} ${p.name_ar}`.toLowerCase().includes(search.toLowerCase()));

  return (
    <section className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-on-surface">{me.company_name}</h1>
          <p className="text-sm text-tertiary">
            {me.territory} · {me.status_label?.[lang]}
          </p>
        </div>
        <Link href="/account" className="px-4 py-2 rounded-full border border-surface-container-high text-sm font-semibold text-on-surface">
          {t('الدعم الفني وحسابي', 'Support & my account')}
        </Link>
      </header>

      <div role="tablist" className="flex flex-wrap gap-2">
        {tabs.map(([key, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => {
              setTab(key);
              setMessage('');
            }}
            className={`px-4 py-2 rounded-full text-sm font-bold border cursor-pointer ${
              tab === key ? 'bg-primary-container text-white border-transparent' : 'bg-surface-container text-on-surface border-surface-container-high'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {message && <p role="status" className="text-sm font-semibold text-primary">{message}</p>}

      {tab === 'overview' && (
        <div className="space-y-4">
          {me.account && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                [t('الرصيد المستحق', 'Outstanding balance'), me.account.balance],
                [t('المتاح من الائتمان', 'Available credit'), me.account.available_credit],
                [t('إجمالي المدفوع', 'Total paid'), me.account.paid],
                [`${t('العمولة المكتسبة', 'Commission earned')} (${me.commission_percent}%)`, me.account.commission],
              ].map(([label, value]) => (
                <div key={label as string} className={card}>
                  <div className="text-xs text-tertiary">{label as string}</div>
                  <div className="text-xl font-bold text-on-surface" dir="ltr">{money(value as number)}</div>
                  <div className="text-[11px] text-tertiary">SAR</div>
                </div>
              ))}
            </div>
          )}
          <div className={card}>
            <h2 className="font-bold text-on-surface mb-2">{t('المستهدفات', 'Targets')}</h2>
            {me.targets.length === 0 && <p className="text-sm text-tertiary">{t('لا توجد مستهدفات حالياً.', 'No targets yet.')}</p>}
            {me.targets.map((target: any) => (
              <div key={target.label} className="py-2">
                <div className="flex justify-between text-sm text-on-surface">
                  <span>{target.label}</span>
                  <span dir="ltr">
                    {money(target.achieved)} / {money(target.amount)} ({target.percent}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-surface-container-high overflow-hidden mt-1">
                  <div className="h-full bg-primary-container" style={{ width: `${Math.min(100, target.percent)}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'order' && me.permissions.order && (
        <div className="space-y-3">
          <input className={`${field} w-full`} placeholder={t('ابحث عن منتج', 'Search products')} value={search} onChange={(e) => setSearch(e.target.value)} />
          <ul className="space-y-2">
            {visible.map((p) => (
              <li key={p.slug} className={`${card} flex flex-wrap items-center gap-3`}>
                <div className="flex-1 min-w-[180px] text-sm font-bold text-on-surface">{isArabic ? p.name_ar : p.name}</div>
                {p.models.length > 0 && (
                  <select className={field} value={models[p.slug] || ''} onChange={(e) => setModels((m) => ({ ...m, [p.slug]: e.target.value }))}>
                    <option value="">{t('الموديل', 'Model')}</option>
                    {p.models.map((m: string) => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                )}
                {me.permissions.prices && <div className="text-sm text-on-surface" dir="ltr">{p.price === null ? t('السعر عند الطلب', 'Price on request') : `${money(p.price)} SAR`}</div>}
                <input
                  type="number"
                  min={0}
                  aria-label={t('الكمية', 'Quantity')}
                  className={`${field} w-24`}
                  value={quantities[p.slug] || ''}
                  placeholder="0"
                  onChange={(e) => setQuantities((q) => ({ ...q, [p.slug]: Math.max(0, Math.floor(Number(e.target.value) || 0)) }))}
                />
              </li>
            ))}
          </ul>
          <textarea className={`${field} w-full`} rows={3} placeholder={t('ملاحظات الطلب', 'Order notes')} value={notes} onChange={(e) => setNotes(e.target.value)} />
          <div className="sticky bottom-3 flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-surface-container border border-surface-container-high">
            <span className="text-sm font-bold text-on-surface">
              {chosen.length} {t('منتجات', 'products')}
              {me.permissions.prices && <span dir="ltr"> · {money(total)} SAR</span>}
            </span>
            <button type="button" disabled={sending || chosen.length === 0} onClick={sendOrder} className="px-6 py-2.5 rounded-full bg-primary-container text-white font-bold disabled:opacity-50 cursor-pointer">
              {sending ? t('جارٍ الإرسال…', 'Sending…') : t('إرسال الطلب', 'Send order')}
            </button>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <ul className="space-y-3">
          {orders.length === 0 && <li className="text-sm text-tertiary">{t('لا توجد طلبات.', 'No orders yet.')}</li>}
          {orders.map((o) => (
            <li key={o.reference} className={card}>
              <div className="flex flex-wrap justify-between gap-2 text-sm text-on-surface font-bold">
                <span dir="ltr">{o.reference} · {o.created_at}</span>
                <span>{o.status_label?.[lang]}{o.total !== null && <span dir="ltr"> · {money(o.total)} SAR</span>}</span>
              </div>
              <div className="text-xs text-tertiary mt-1">
                {o.items.map((i: any) => `${i.name}${i.model ? ` (${i.model})` : ''} × ${i.quantity}`).join(' ، ')}
              </div>
              {o.staff_message && <div className="text-sm text-on-surface mt-2">{o.staff_message}</div>}
            </li>
          ))}
        </ul>
      )}

      {tab === 'invoices' && me.permissions.invoices && (
        <div className="space-y-4">
          <div className={`${card} overflow-x-auto`}>
            <h2 className="font-bold text-on-surface mb-2">{t('الفواتير', 'Invoices')}</h2>
            <table className="w-full text-sm text-on-surface">
              <thead>
                <tr className="text-tertiary text-xs">
                  {[t('الرقم', 'Number'), t('الإصدار', 'Issued'), t('الاستحقاق', 'Due'), t('المبلغ', 'Amount'), t('المدفوع', 'Paid'), ''].map((h, i) => (
                    <th key={i} className="p-2 text-start">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {money_.invoices.map((i) => (
                  <tr key={i.id} className="border-t border-surface-container-high">
                    <td className="p-2">{i.number}</td>
                    <td className="p-2" dir="ltr">{i.issued_at}</td>
                    <td className="p-2" dir="ltr">{i.due_at || '—'}</td>
                    <td className="p-2" dir="ltr">{money(i.amount)}</td>
                    <td className="p-2" dir="ltr">{money(i.paid)}</td>
                    <td className="p-2">
                      {i.has_file && (
                        <button type="button" className="text-primary font-semibold cursor-pointer" onClick={getFile(`invoices/${i.id}/file`, `${i.number}.pdf`)}>
                          {t('تنزيل', 'Download')}
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={card}>
            <h2 className="font-bold text-on-surface mb-2">{t('المدفوعات', 'Payments')}</h2>
            {money_.payments.length === 0 && <p className="text-sm text-tertiary">{t('لا توجد مدفوعات.', 'No payments yet.')}</p>}
            {money_.payments.map((p, i) => (
              <div key={i} className="flex justify-between text-sm text-on-surface border-t border-surface-container-high py-2">
                <span dir="ltr">{p.paid_at}</span>
                <span dir="ltr">{money(p.amount)} SAR</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'documents' && (
        <ul className="space-y-2">
          {documents.length === 0 && <li className="text-sm text-tertiary">{t('لا توجد مستندات.', 'No documents yet.')}</li>}
          {documents.map((d) => (
            <li key={d.id} className={`${card} flex justify-between gap-3 text-sm text-on-surface`}>
              <span>{d.title} <span className="text-tertiary" dir="ltr">({d.created_at})</span></span>
              <button type="button" className="text-primary font-semibold cursor-pointer" onClick={getFile(`documents/${d.id}/file`, d.file_name)}>
                {t('تنزيل', 'Download')}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
