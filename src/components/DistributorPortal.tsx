'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';
import { getApiBaseUrl } from '@/lib/api';
import SupportCenter from '@/components/portal/SupportCenter';
import { SupportConversation, supportList } from '@/lib/customerSupport';
import { useToast } from '@/context/ToastContext';

const TOKEN_KEY = 'hex_customer_token';
const card = 'p-4 rounded-2xl bg-surface-container-low border border-surface-container-high';
const field =
  'px-3 py-2 rounded-lg bg-surface-container-lowest border border-surface-container-high text-on-surface text-sm focus:outline-none focus:ring-1 focus:ring-primary';

type Tab = 'overview' | 'order' | 'orders' | 'invoices' | 'documents' | 'support' | 'account';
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
  const [money_, setMoney] = useState<{ invoices: any[]; payments: any[]; account?: any; bank?: any; notices?: any[] }>({ invoices: [], payments: [] });
  const [payOpen, setPayOpen] = useState(false);
  const [pay, setPay] = useState<{ amount: string; date: string; ref: string; note: string; invoices: number[] }>({ amount: '', date: '', ref: '', note: '', invoices: [] });
  const [proof, setProof] = useState<File | null>(null);
  const [payMsg, setPayMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [documents, setDocuments] = useState<any[]>([]);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [models, setModels] = useState<Record<string, string>>({});
  const [search, setSearch] = useState('');
  const [notes, setNotes] = useState('');
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState('');
  const [openInvoice, setOpenInvoice] = useState<number | null>(null);
  const [profile, setProfile] = useState<Record<string, string>>({});
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});
  const [savingProfile, setSavingProfile] = useState(false);
  const [conversations, setConversations] = useState<SupportConversation[]>([]);
  const [loadingSupport, setLoadingSupport] = useState(false);
  const { showToast } = useToast();

  const refreshConversations = useCallback(async () => {
    setLoadingSupport(true);
    const res = await supportList();
    if (res.success && res.data) setConversations(res.data);
    setLoadingSupport(false);
  }, []);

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
    if (tab === 'support') refreshConversations();
    if (tab === 'account' && me?.profile) {
      setProfile(Object.fromEntries(Object.entries(me.profile).map(([k, v]) => [k, (v as string) ?? ''])));
      setProfileErrors({});
    }
  }, [tab, state, refreshConversations, me]);

  const saveProfile = async () => {
    setSavingProfile(true);
    setProfileErrors({});
    try {
      const res = await api('profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company_name: profile.company_name,
          contact_name: profile.contact_name,
          phone: profile.phone,
          address: profile.address,
          vat_number: profile.vat_number || null,
          cr_number: profile.cr_number || null,
        }),
      });
      const json = await res.json().catch(() => null);
      if (res.status === 422 && json?.errors) {
        setProfileErrors(Object.fromEntries(Object.entries(json.errors).map(([k, v]) => [k, (v as string[])[0]])));
        return;
      }
      if (!res.ok) throw new Error();
      setMe((m: any) => ({ ...m, company_name: json.data.company_name, contact_name: json.data.contact_name, profile: json.data }));
      showToast({ message: t('تم حفظ بيانات الحساب', 'Account details saved'), type: 'success' });
    } catch {
      showToast({ message: t('تعذر حفظ البيانات.', 'The details could not be saved.'), type: 'error' });
    } finally {
      setSavingProfile(false);
    }
  };

  /** The invoice opens in this tab from a short-lived signed link (a new tab opened after a request is blocked by browsers). */
  const openTaxInvoice = async (id: number) => {
    setMessage('');
    try {
      const res = await api(`invoices/${id}/link`, { method: 'POST' });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.data?.url) throw new Error();
      const url: string = json.data.url;
      // The server sends a full address; an older server sent only the path
      const base = getApiBaseUrl().replace(/\/api\/v1\/?$/, '');
      window.location.assign(/^https?:\/\//.test(url) ? url : `${base}${url}`);
    } catch {
      setMessage(t('تعذر فتح الفاتورة.', 'The invoice could not be opened.'));
    }
  };

  const reloadMoney = async () => {
    const res = await api('invoices');
    if (res.ok) setMoney((await res.json()).data);
  };

  const openStatement = async () => {
    setMessage('');
    try {
      const res = await api('statement/link', { method: 'POST' });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.data?.url) throw new Error();
      const url: string = json.data.url;
      const base = getApiBaseUrl().replace(/\/api\/v1\/?$/, '');
      window.location.assign(/^https?:\/\//.test(url) ? url : `${base}${url}`);
    } catch {
      setMessage(t('تعذر فتح كشف الحساب.', 'The statement could not be opened.'));
    }
  };

  const unpaid = money_.invoices.filter((i) => i.balance > 0);

  const startPay = (invoiceId?: number) => {
    const picked = invoiceId ? [invoiceId] : unpaid.map((i) => i.id);
    const sum = money_.invoices.filter((i) => picked.includes(i.id)).reduce((a, i) => a + (i.balance || 0), 0);
    setPay({ amount: sum > 0 ? sum.toFixed(2) : '', date: new Date().toISOString().slice(0, 10), ref: '', note: '', invoices: picked });
    setProof(null);
    setPayMsg(null);
    setPayOpen(true);
    setTimeout(() => document.getElementById('pay-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };

  const sendPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!proof) return setPayMsg({ ok: false, text: t('يرجى إرفاق إيصال التحويل.', 'Please attach the transfer receipt.') });
    setSending(true);
    setPayMsg(null);
    try {
      const body = new FormData();
      body.append('amount', pay.amount);
      body.append('transfer_date', pay.date);
      if (pay.ref) body.append('bank_reference', pay.ref);
      if (pay.note) body.append('note', pay.note);
      pay.invoices.forEach((id) => body.append('invoice_ids[]', String(id)));
      body.append('proof', proof);
      const res = await api('payment-notices', { method: 'POST', body });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        const first = json?.errors ? (Object.values(json.errors)[0] as string[])[0] : json?.message;
        throw new Error(first || '');
      }
      setPayOpen(false);
      setPayMsg({
        ok: true,
        text: t(
          `تم إرسال إشعار الدفع ${json.reference}. سنؤكده بعد التحقق من وصول المبلغ وتصلكم رسالة.`,
          `Payment notice ${json.reference} sent. We will confirm it once the money arrives and email you.`
        ),
      });
      reloadMoney();
    } catch (err: any) {
      setPayMsg({ ok: false, text: err?.message || t('تعذر الإرسال، حاول مرة أخرى.', 'Could not send. Please try again.') });
    } finally {
      setSending(false);
    }
  };

  const payBadge = (status: string) => {
    const map: Record<string, [string, string, string]> = {
      paid: ['مسددة', 'Paid', 'bg-green-100 text-green-800'],
      partial: ['مسددة جزئياً', 'Part paid', 'bg-amber-100 text-amber-800'],
      overdue: ['متأخرة', 'Overdue', 'bg-red-100 text-red-800'],
      unpaid: ['غير مسددة', 'Unpaid', 'bg-gray-100 text-gray-800'],
    };
    const [ar, en, cls] = map[status] || map.unpaid;
    return <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold whitespace-nowrap ${cls}`}>{t(ar, en)}</span>;
  };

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
    ['support', t('الدعم الفني', 'Support')],
    ['account', t('حسابي', 'My account')],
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
        <button
          type="button"
          onClick={() => setTab('support')}
          className="px-4 py-2 rounded-full border border-surface-container-high text-sm font-semibold text-on-surface cursor-pointer"
        >
          {t('تواصل مع الدعم', 'Contact support')}
        </button>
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
          <div className={`${card} text-sm text-on-surface space-y-1`}>
            <p className="font-bold">{t('كيف تطلب؟', 'How to order')}</p>
            <p className="text-tertiary">
              {t(
                'أدخل الكمية لكل منتج تريده (اختر الموديل إن وُجد)، ثم اضغط «إرسال الطلب». يراجع فريقنا الطلب ويرد عليك، وتجده في «طلباتي».',
                'Enter a quantity for each product you want (pick a model if there is one), then press "Send order". Our team reviews it and replies; you will find it under "My orders".'
              )}
            </p>
            {me.permissions.prices && (
              <p className="text-tertiary">
                {t('الأسعار المعروضة هي أسعاركم الخاصة قبل الضريبة. «السعر عند الطلب» يعني أن السعر يُحدد عند مراجعة الطلب.', 'Prices shown are your own prices before VAT. "Price on request" means the price is set when we review the order.')}
              </p>
            )}
          </div>
          <label className="block">
            <span className="block text-xs font-semibold text-tertiary mb-1">{t('البحث عن منتج', 'Find a product')}</span>
            <input className={`${field} w-full`} placeholder={t('اكتب اسم المنتج…', 'Type a product name…')} value={search} onChange={(e) => setSearch(e.target.value)} />
          </label>
          <div className="hidden md:grid grid-cols-[minmax(0,1fr)_200px_140px_110px_130px] gap-3 px-4 text-xs font-semibold text-tertiary">
            <span>{t('المنتج', 'Product')}</span>
            <span>{t('الموديل (اختياري)', 'Model (optional)')}</span>
            <span>{me.permissions.prices ? t('سعر الوحدة', 'Unit price') : ''}</span>
            <span>{t('الكمية', 'Quantity')}</span>
            <span>{me.permissions.prices ? t('الإجمالي', 'Line total') : ''}</span>
          </div>
          <ul className="space-y-2">
            {visible.map((p) => {
              const qty = quantities[p.slug] || 0;
              return (
                <li key={p.slug} className={`${card} grid grid-cols-2 md:grid-cols-[minmax(0,1fr)_200px_140px_110px_130px] items-center gap-3 ${qty > 0 ? 'ring-1 ring-primary' : ''}`}>
                  <div className="col-span-2 md:col-span-1 text-sm font-bold text-on-surface">{isArabic ? p.name_ar : p.name}</div>
                  <label className="block">
                    <span className="md:hidden block text-xs text-tertiary mb-1">{t('الموديل (اختياري)', 'Model (optional)')}</span>
                    {p.models.length > 0 ? (
                      <select className={`${field} w-full`} value={models[p.slug] || ''} onChange={(e) => setModels((m) => ({ ...m, [p.slug]: e.target.value }))}>
                        <option value="">{t('أي موديل', 'Any model')}</option>
                        {p.models.map((m: string) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    ) : (
                      <span className="text-sm text-tertiary">—</span>
                    )}
                  </label>
                  <div>
                    <span className="md:hidden block text-xs text-tertiary mb-1">{me.permissions.prices ? t('سعر الوحدة', 'Unit price') : ''}</span>
                    {me.permissions.prices && <span className="text-sm text-on-surface" dir="ltr">{p.price === null ? t('السعر عند الطلب', 'Price on request') : `${money(p.price)} SAR`}</span>}
                  </div>
                  <label className="block">
                    <span className="md:hidden block text-xs text-tertiary mb-1">{t('الكمية', 'Quantity')}</span>
                    <input
                      type="number"
                      min={0}
                      aria-label={t('الكمية', 'Quantity')}
                      className={`${field} w-full`}
                      value={quantities[p.slug] || ''}
                      placeholder="0"
                      onChange={(e) => setQuantities((q) => ({ ...q, [p.slug]: Math.max(0, Math.floor(Number(e.target.value) || 0)) }))}
                    />
                  </label>
                  <div>
                    <span className="md:hidden block text-xs text-tertiary mb-1">{me.permissions.prices ? t('الإجمالي', 'Line total') : ''}</span>
                    {me.permissions.prices && (
                      <span className="text-sm font-bold text-on-surface" dir="ltr">
                        {qty > 0 && p.price !== null ? `${money(p.price * qty)} SAR` : '—'}
                      </span>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
          <label className="block">
            <span className="block text-xs font-semibold text-tertiary mb-1">{t('ملاحظات الطلب (اختياري)', 'Order notes (optional)')}</span>
            <textarea className={`${field} w-full`} rows={3} placeholder={t('مثل موعد التسليم المطلوب أو عنوان الموقع', 'For example the delivery date you need or the site address')} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </label>
          <div className="sticky bottom-3 flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-surface-container border border-surface-container-high">
            <span className="text-sm font-bold text-on-surface">
              {chosen.length === 0 ? (
                t('لم تختر أي منتج بعد', 'No products chosen yet')
              ) : (
                <>
                  {t('المنتجات المختارة', 'Products chosen')}: <bdi>{chosen.length}</bdi>
                </>
              )}
              {me.permissions.prices && chosen.length > 0 && (
                <span className="ms-3">
                  · {t('الإجمالي قبل الضريبة', 'Total before VAT')}: <bdi dir="ltr">{money(total)} SAR</bdi>
                </span>
              )}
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
              {o.invoice && (
                <button
                  type="button"
                  className="mt-2 text-sm text-primary font-semibold underline cursor-pointer"
                  onClick={() => {
                    setTab('invoices');
                    setOpenInvoice(o.invoice.id);
                  }}
                >
                  {t('عرض الفاتورة', 'View invoice')} {o.invoice.number}
                </button>
              )}
              {!o.invoice && me.permissions.invoices && (
                <div className="mt-2 text-xs text-tertiary">
                  {t('الفاتورة: تصدر بعد اعتماد الطلب من فريقنا.', 'Invoice: issued after our team approves the order.')}
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {tab === 'invoices' && me.permissions.invoices && (
        <div className="space-y-4">
          {money_.account && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                [t('الرصيد المستحق', 'Balance due'), money_.account.balance, money_.account.balance > 0],
                [t('متأخر السداد', 'Overdue'), money_.account.overdue, money_.account.overdue > 0],
                [t('بانتظار التأكيد', 'Waiting for confirmation'), money_.account.pending_notices, false],
                [t('الائتمان المتاح', 'Available credit'), money_.account.available_credit, false],
              ].map(([label, value, red]) => (
                <div key={label as string} className={card}>
                  <div className="text-xs text-tertiary">{label as string}</div>
                  <div className={`text-xl font-bold ${red ? 'text-red-600' : 'text-on-surface'}`} dir="ltr">{money(value as number)}</div>
                  <div className="text-[11px] text-tertiary">SAR</div>
                </div>
              ))}
            </div>
          )}

          <div className={`${card} space-y-3`}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-bold text-on-surface">{t('كيفية الدفع', 'How to pay')}</h2>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => startPay()} className="px-4 py-2 rounded-full bg-primary-container text-white text-sm font-bold cursor-pointer">
                  {t('دفعت — إرسال إشعار دفع', 'I have paid — send a payment notice')}
                </button>
                <button type="button" onClick={openStatement} className="px-4 py-2 rounded-full border border-surface-container-high text-on-surface text-sm font-semibold cursor-pointer">
                  {t('كشف الحساب / PDF', 'Statement / PDF')}
                </button>
              </div>
            </div>
            <ol className="text-sm text-on-surface list-decimal ps-5 space-y-1">
              <li>{t('حوّلوا المبلغ إلى حساب HEX البنكي أدناه (يمكن دفع فاتورة أو أكثر أو جزء منها).', 'Transfer the money to the HEX bank account below (one invoice, several, or part of one).')}</li>
              <li>{t('اضغطوا «دفعت — إرسال إشعار دفع»، واختاروا الفواتير وأرفقوا إيصال التحويل.', 'Press "I have paid", pick the invoices and attach the transfer receipt.')}</li>
              <li>{t('يتحقق فريق الحسابات من وصول المبلغ ويؤكده، فيُحدَّث رصيدكم وتصلكم رسالة.', 'Our accounts team checks the money arrived and confirms it; your balance updates and you get an email.')}</li>
            </ol>
            {money_.bank ? (
              <div className="grid sm:grid-cols-3 gap-2 text-sm">
                <div className="p-3 rounded-xl bg-surface-container-lowest"><div className="text-xs text-tertiary">{t('البنك', 'Bank')}</div><div className="font-semibold text-on-surface">{money_.bank.bank_name || '—'}</div></div>
                <div className="p-3 rounded-xl bg-surface-container-lowest"><div className="text-xs text-tertiary">{t('اسم الحساب', 'Account name')}</div><div className="font-semibold text-on-surface">{money_.bank.account_name || '—'}</div></div>
                <div className="p-3 rounded-xl bg-surface-container-lowest">
                  <div className="text-xs text-tertiary">IBAN</div>
                  <div className="font-semibold text-on-surface flex items-center gap-2" dir="ltr">
                    <span className="break-all">{money_.bank.iban}</span>
                    <button type="button" className="text-primary text-xs cursor-pointer" onClick={() => navigator.clipboard?.writeText(money_.bank.iban)}>{t('نسخ', 'Copy')}</button>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-tertiary">{t('سيتم إضافة بيانات الحساب البنكي قريباً. تواصلوا مع فريق المبيعات لمعرفتها.', 'Bank details will be added soon. Please ask our sales team for them.')}</p>
            )}
            {payMsg && <p className={`text-sm font-semibold ${payMsg.ok ? 'text-green-700' : 'text-red-600'}`}>{payMsg.text}</p>}
          </div>

          {payOpen && (
            <form id="pay-form" onSubmit={sendPayment} className={`${card} space-y-3`}>
              <h2 className="font-bold text-on-surface">{t('إشعار دفع (تحويل بنكي)', 'Payment notice (bank transfer)')}</h2>
              <div>
                <div className="text-xs font-semibold text-on-surface mb-1">{t('الفواتير التي يغطيها التحويل', 'Invoices this transfer pays')}</div>
                {unpaid.length === 0 ? (
                  <p className="text-xs text-tertiary">{t('لا توجد فواتير غير مسددة؛ سيُسجل المبلغ دفعة مقدمة.', 'No unpaid invoices; the amount will be kept as an advance.')}</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {unpaid.map((i) => {
                      const on = pay.invoices.includes(i.id);
                      return (
                        <label key={i.id} className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm cursor-pointer ${on ? 'border-primary bg-primary/5' : 'border-surface-container-high'}`}>
                          <input
                            type="checkbox"
                            checked={on}
                            onChange={() => {
                              const next = on ? pay.invoices.filter((x) => x !== i.id) : [...pay.invoices, i.id];
                              const sum = money_.invoices.filter((x) => next.includes(x.id)).reduce((a, x) => a + (x.balance || 0), 0);
                              setPay({ ...pay, invoices: next, amount: sum > 0 ? sum.toFixed(2) : pay.amount });
                            }}
                          />
                          <span dir="ltr">{i.number}</span>
                          <span className="text-tertiary" dir="ltr">{money(i.balance)} SAR</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                <label className="text-xs font-semibold text-on-surface">
                  {t('المبلغ المحوَّل (ريال)', 'Amount transferred (SAR)')} *
                  <input required type="number" min="1" step="0.01" value={pay.amount} onChange={(e) => setPay({ ...pay, amount: e.target.value })} className={`${field} w-full mt-1`} dir="ltr" />
                </label>
                <label className="text-xs font-semibold text-on-surface">
                  {t('تاريخ التحويل', 'Transfer date')} *
                  <input required type="date" max={new Date().toISOString().slice(0, 10)} value={pay.date} onChange={(e) => setPay({ ...pay, date: e.target.value })} className={`${field} w-full mt-1`} dir="ltr" />
                </label>
                <label className="text-xs font-semibold text-on-surface">
                  {t('رقم مرجع البنك (اختياري)', 'Bank reference (optional)')}
                  <input maxLength={100} value={pay.ref} onChange={(e) => setPay({ ...pay, ref: e.target.value })} className={`${field} w-full mt-1`} dir="ltr" />
                </label>
              </div>
              <label className="block text-xs font-semibold text-on-surface">
                {t('إيصال التحويل (PDF أو صورة، حتى 10 ميجابايت)', 'Transfer receipt (PDF or image, up to 10 MB)')} *
                <input required type="file" accept=".pdf,.jpg,.jpeg,.png,.webp" onChange={(e) => setProof(e.target.files?.[0] || null)} className="block w-full mt-1 text-sm" />
              </label>
              <label className="block text-xs font-semibold text-on-surface">
                {t('ملاحظة (اختياري)', 'Note (optional)')}
                <textarea maxLength={1000} rows={2} value={pay.note} onChange={(e) => setPay({ ...pay, note: e.target.value })} className={`${field} w-full mt-1`} />
              </label>
              <div className="flex flex-wrap gap-2">
                <button type="submit" disabled={sending} className="px-5 py-2 rounded-full bg-primary-container text-white text-sm font-bold cursor-pointer disabled:opacity-60">
                  {sending ? t('جارٍ الإرسال…', 'Sending…') : t('إرسال إشعار الدفع', 'Send payment notice')}
                </button>
                <button type="button" onClick={() => setPayOpen(false)} className="px-5 py-2 rounded-full border border-surface-container-high text-on-surface text-sm cursor-pointer">
                  {t('إلغاء', 'Cancel')}
                </button>
              </div>
              {payMsg && !payMsg.ok && <p className="text-sm font-semibold text-red-600">{payMsg.text}</p>}
            </form>
          )}

          <div className={`${card} overflow-x-auto`}>
            <h2 className="font-bold text-on-surface mb-2">{t('الفواتير', 'Invoices')}</h2>
            <table className="w-full text-sm text-on-surface">
              <thead>
                <tr className="text-tertiary text-xs">
                  {[t('الرقم', 'Number'), t('الإصدار', 'Issued'), t('الاستحقاق', 'Due'), t('المبلغ', 'Amount'), t('المدفوع', 'Paid'), t('المتبقي', 'Balance'), t('الحالة', 'Status'), ''].map((h, i) => (
                    <th key={i} className="p-2 text-start">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {money_.invoices.map((i) => (
                  <React.Fragment key={i.id}>
                    <tr className="border-t border-surface-container-high">
                      <td className="p-2">{i.number}</td>
                      <td className="p-2" dir="ltr">{i.issued_at}</td>
                      <td className="p-2" dir="ltr">{i.due_at || '—'}</td>
                      <td className="p-2" dir="ltr">{money(i.amount)}</td>
                      <td className="p-2" dir="ltr">{money(i.paid)}</td>
                      <td className="p-2 font-semibold" dir="ltr">{money(i.balance)}</td>
                      <td className="p-2">{payBadge(i.payment_status)}</td>
                      <td className="p-2 whitespace-nowrap space-x-3 rtl:space-x-reverse">
                        {i.balance > 0 && (
                          <button type="button" className="text-primary font-semibold cursor-pointer" onClick={() => startPay(i.id)}>
                            {t('دفع', 'Pay')}
                          </button>
                        )}
                        <button type="button" className="text-primary font-semibold cursor-pointer" onClick={() => setOpenInvoice(openInvoice === i.id ? null : i.id)}>
                          {openInvoice === i.id ? t('إخفاء', 'Hide') : t('التفاصيل', 'Details')}
                        </button>
                        {i.printable && (
                          <button type="button" className="text-primary font-semibold cursor-pointer" onClick={() => openTaxInvoice(i.id)}>
                            {t('الفاتورة الضريبية / PDF', 'Tax invoice / PDF')}
                          </button>
                        )}
                        {i.has_file && (
                          <button type="button" className="text-primary font-semibold cursor-pointer" onClick={getFile(`invoices/${i.id}/file`, `${i.number}.pdf`)}>
                            {t('تنزيل الملف', 'Download file')}
                          </button>
                        )}
                      </td>
                    </tr>
                    {openInvoice === i.id && (
                      <tr className="bg-surface-container-lowest">
                        <td colSpan={8} className="p-3">
                          {i.items?.length > 0 ? (
                            <table className="w-full text-xs text-on-surface mb-2">
                              <thead>
                                <tr className="text-tertiary">
                                  {[t('الوصف', 'Description'), t('الكمية', 'Qty'), t('سعر الوحدة', 'Unit price'), t('الخصم', 'Discount'), t('قبل الضريبة', 'Before VAT'), t('الضريبة', 'VAT')].map((h, k) => (
                                    <th key={k} className="p-1 text-start">{h}</th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody>
                                {i.items.map((l: any, k: number) => (
                                  <tr key={k} className="border-t border-surface-container-high">
                                    <td className="p-1">{l.description}</td>
                                    <td className="p-1" dir="ltr">{l.quantity}</td>
                                    <td className="p-1" dir="ltr">{money(l.unit_price)}</td>
                                    <td className="p-1" dir="ltr">{money(l.discount)}</td>
                                    <td className="p-1" dir="ltr">{money(l.net)}</td>
                                    <td className="p-1" dir="ltr">{money(l.vat)}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          ) : (
                            <p className="text-xs text-tertiary mb-2">{t('لا توجد بنود تفصيلية لهذه الفاتورة.', 'No line details for this invoice.')}</p>
                          )}
                          {i.subtotal !== null && i.subtotal !== undefined && (
                            <div className="text-xs text-on-surface space-y-0.5" dir="ltr">
                              <div>{t('قبل الضريبة', 'Before VAT')}: {money(i.subtotal)} SAR</div>
                              <div>{t('ضريبة القيمة المضافة', 'VAT')} ({Number(i.vat_percent)}%): {money(i.vat_amount)} SAR</div>
                              <div className="font-bold">{t('الإجمالي', 'Total')}: {money(i.amount)} SAR</div>
                              <div>{t('تاريخ التوريد', 'Supply date')}: {i.supply_date}</div>
                            </div>
                          )}
                          {i.notes && <p className="text-xs text-tertiary mt-2 whitespace-pre-line">{i.notes}</p>}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
          <div className={card}>
            <h2 className="font-bold text-on-surface mb-2">{t('المدفوعات', 'Payments')}</h2>
            {money_.payments.length === 0 && <p className="text-sm text-tertiary">{t('لا توجد مدفوعات.', 'No payments yet.')}</p>}
            {money_.payments.map((p, i) => (
              <div key={i} className="flex flex-wrap justify-between gap-2 text-sm text-on-surface border-t border-surface-container-high py-2">
                <span>
                  <span dir="ltr">{p.paid_at}</span>
                  <span className="text-tertiary"> · {p.method || t('دفعة', 'Payment')} · {p.invoice ? <bdi dir="ltr">{p.invoice}</bdi> : t('دفعة مقدمة', 'Advance')}</span>
                </span>
                <span dir="ltr" className="font-semibold">{money(p.amount)} SAR</span>
              </div>
            ))}
          </div>
          <div className={card}>
            <h2 className="font-bold text-on-surface mb-2">{t('إشعارات الدفع المرسلة', 'Payment notices sent')}</h2>
            {(money_.notices || []).length === 0 && <p className="text-sm text-tertiary">{t('لم ترسلوا أي إشعار دفع بعد.', 'You have not sent any payment notices yet.')}</p>}
            {(money_.notices || []).map((n) => (
              <div key={n.id} className="border-t border-surface-container-high py-2 text-sm text-on-surface">
                <div className="flex flex-wrap justify-between gap-2">
                  <span>
                    <bdi dir="ltr" className="font-semibold">{n.reference}</bdi>
                    <span className="text-tertiary"> · <bdi dir="ltr">{n.transfer_date}</bdi>{n.invoices?.length ? <> · <bdi dir="ltr">{n.invoices.join(', ')}</bdi></> : null}</span>
                  </span>
                  <span className="flex items-center gap-2">
                    <bdi dir="ltr">{money(n.status === 'confirmed' ? n.confirmed_amount : n.amount)} SAR</bdi>
                    <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${n.status === 'confirmed' ? 'bg-green-100 text-green-800' : n.status === 'rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'}`}>
                      {n.status_label?.[lang]}
                    </span>
                  </span>
                </div>
                {n.staff_note && <div className="text-xs text-tertiary mt-1">{n.staff_note}</div>}
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'account' && (
        <div className={`${card} space-y-4 max-w-2xl`}>
          <p className="text-sm text-tertiary">
            {t('حدّث بيانات شركتك. تظهر في طلباتك وفواتيرك. البريد الإلكتروني والمنطقة تُدار من فريق HEX.', 'Keep your company details up to date. They appear on your orders and invoices. The sign-in email and territory are managed by the HEX team.')}
          </p>
          {([
            ['company_name', t('اسم الشركة', 'Company name')],
            ['contact_name', t('اسم المسؤول', 'Contact person')],
            ['phone', t('الجوال', 'Phone')],
            ['vat_number', t('الرقم الضريبي (15 رقماً)', 'VAT number (15 digits)')],
            ['cr_number', t('السجل التجاري', 'Commercial registration no.')],
            ['address', t('العنوان', 'Address')],
          ] as [string, string][]).map(([key, label]) => (
            <label key={key} className="block text-sm">
              <span className="font-semibold text-on-surface">{label}</span>
              <input
                value={profile[key] ?? ''}
                onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
                className="mt-1 w-full px-3 py-2.5 rounded-xl bg-surface-container text-on-surface border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40"
                dir={key === 'company_name' || key === 'contact_name' || key === 'address' ? 'auto' : 'ltr'}
              />
              {profileErrors[key] && <span className="text-xs text-primary">{profileErrors[key]}</span>}
            </label>
          ))}
          <label className="block text-sm">
            <span className="font-semibold text-on-surface">{t('البريد الإلكتروني (لا يمكن تغييره)', 'Email (cannot be changed)')}</span>
            <input value={profile.email ?? ''} readOnly dir="ltr" className="mt-1 w-full px-3 py-2.5 rounded-xl bg-surface-container-high text-tertiary border border-surface-container-high" />
          </label>
          <button type="button" disabled={savingProfile} onClick={saveProfile} className="px-6 py-2.5 rounded-full bg-primary-container text-white text-sm font-bold disabled:opacity-50 cursor-pointer">
            {savingProfile ? t('جارٍ الحفظ…', 'Saving…') : t('حفظ', 'Save')}
          </button>
        </div>
      )}

      {tab === 'support' && (
        <div className="space-y-3">
          <p className="text-sm text-tertiary">
            {t(
              'أرسل سؤالاً أو مشكلة لفريق HEX (طلبات، فواتير، منتجات، ضمان…) وتابع الردود هنا. تصلك رسالة بريد عند الرد.',
              'Send a question or problem to the HEX team (orders, invoices, products, warranty…) and follow the replies here. You get an email when we reply.'
            )}
          </p>
          <SupportCenter
            conversations={conversations}
            loading={loadingSupport}
            isArabic={isArabic}
            initialId={null}
            startNew={false}
            onChanged={refreshConversations}
            notify={(text, type) => showToast({ message: text, type })}
          />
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
