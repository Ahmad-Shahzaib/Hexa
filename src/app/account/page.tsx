'use client';

import React, { useState, useEffect, Suspense, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCustomerAuth } from '@/context/CustomerAuthContext';
import { useLanguage } from '@/context/LanguageContext';
import PortalOverview, { PortalTab } from '@/components/portal/PortalOverview';
import SupportCenter from '@/components/portal/SupportCenter';
import InquiryCard from '@/components/portal/InquiryCard';
import { SupportConversation, supportList } from '@/lib/customerSupport';
import { useToast } from '@/context/ToastContext';
import {
  CustomerInquiry,
  CustomerNotification,
  CustomerPdfExport,
  SavedCfmCalculation,
  customerGetInquiries,
  customerGetNotifications,
  customerMarkNotificationRead,
  customerMarkAllNotificationsRead,
  customerGetPdfExports,
  customerFetchPdfFileBlob,
  customerDeletePdfExport,
  customerGetSavedCfm,
  customerDeleteSavedCfm,
} from '@/lib/customerAuth';
import {
  buildPdfPropsFromExportRecord,
  generateCfmPdfBlob,
  triggerPdfBlobDownload,
} from '@/lib/pdfReportGenerator';
import {
  User,
  Building2,
  Mail,
  Phone,
  Calendar,
  LogOut,
  FileText,
  FileDown,
  Calculator,
  PlusCircle,
  ExternalLink,
  Trash2,
  CheckCircle2,
  Clock,
  AlertCircle,
  Loader2,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Eye,
  Download,
  X,
  LifeBuoy,
  LayoutDashboard,
} from 'lucide-react';

function CustomerPortalInner() {
  const { isArabic } = useLanguage();
  const { customer, isAuthenticated, isLoading: authLoading, logout } = useCustomerAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();

  const tabParam = searchParams.get('tab');
  const convParam = Number(searchParams.get('c')) || null;
  const validTabs: PortalTab[] = ['overview', 'inquiries', 'support', 'cfm'];
  const initialTab: PortalTab = validTabs.includes(tabParam as PortalTab) ? (tabParam as PortalTab) : 'overview';
  const [activeTab, setActiveTab] = useState<PortalTab>(initialTab);
  const [conversations, setConversations] = useState<SupportConversation[]>([]);
  const [openConversationId, setOpenConversationId] = useState<number | null>(convParam);
  const [startNewTicket, setStartNewTicket] = useState(false);

  const [inquiries, setInquiries] = useState<CustomerInquiry[]>([]);
  const [notifications, setNotifications] = useState<CustomerNotification[]>([]);
  const [pdfExports, setPdfExports] = useState<CustomerPdfExport[]>([]);
  const [calculations, setCalculations] = useState<SavedCfmCalculation[]>([]);
  const [loadingData, setLoadingData] = useState<boolean>(true);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [deletingPdfId, setDeletingPdfId] = useState<number | null>(null);
  const [downloadingPdfId, setDownloadingPdfId] = useState<number | null>(null);
  const [viewingPdfId, setViewingPdfId] = useState<number | null>(null);
  const [previewPdf, setPreviewPdf] = useState<{
    record: CustomerPdfExport;
    objectUrl: string;
    blob: Blob;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (previewPdf?.objectUrl) {
        URL.revokeObjectURL(previewPdf.objectUrl);
      }
    };
  }, [previewPdf]);

  // The address (?tab=...) decides which tab is open, so header links such as "Saved CFM" always work.
  useEffect(() => {
    setActiveTab(validTabs.includes(tabParam as PortalTab) ? (tabParam as PortalTab) : 'overview');
    setOpenConversationId(convParam);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabParam, convParam]);

  // Protect route: redirect to /login if not authenticated
  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      router.replace('/login?returnUrl=/account');
    }
  }, [authLoading, isAuthenticated, router]);

  const loadData = useCallback(async () => {
    if (!isAuthenticated) return;
    setLoadingData(true);
    try {
      const [inquiriesRes, pdfRes, cfmRes, notifRes, supportRes] = await Promise.all([
        customerGetInquiries(),
        customerGetPdfExports(),
        customerGetSavedCfm(),
        customerGetNotifications(),
        supportList(),
      ]);

      if (supportRes.success) {
        setConversations(supportRes.data ?? []);
      }

      if (notifRes.success) {
        setNotifications(notifRes.data);
      }
      if (inquiriesRes.success) {
        setInquiries(inquiriesRes.data);
      }
      if (pdfRes.success) {
        setPdfExports(pdfRes.data);
      }
      if (cfmRes.success) {
        setCalculations(cfmRes.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingData(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated, loadData]);

  const handleDeleteCfm = async (id: number) => {
    if (!window.confirm(isArabic ? 'هل أنت متأكد من حذف هذا الحساب؟' : 'Are you sure you want to delete this calculation?')) {
      return;
    }

    setDeletingId(id);
    try {
      const res = await customerDeleteSavedCfm(id);
      if (res.success) {
        setCalculations((prev) => prev.filter((item) => item.id !== id));
        showToast({
          message: isArabic ? 'تم حذف الحساب بنجاح' : 'Calculation deleted successfully',
          type: 'success',
        });
      } else {
        showToast({
          message: res.message || (isArabic ? 'فشل الحذف' : 'Failed to delete'),
          type: 'error',
        });
      }
    } catch {
      showToast({
        message: isArabic ? 'حدث خطأ أثناء الحذف' : 'Error deleting calculation',
        type: 'error',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const resolvePdfBlob = async (pdf: CustomerPdfExport): Promise<Blob> => {
    if (pdf.has_pdf_file) {
      const fetched = await customerFetchPdfFileBlob(pdf.id);
      if (fetched.success && fetched.blob) {
        return fetched.blob;
      }
    }
    return generateCfmPdfBlob(buildPdfPropsFromExportRecord(pdf, isArabic));
  };

  const handleDownloadPdf = async (pdf: CustomerPdfExport) => {
    setDownloadingPdfId(pdf.id);
    try {
      const blob = await resolvePdfBlob(pdf);
      triggerPdfBlobDownload(blob, pdf.report_title || pdf.reference);
      showToast({
        message: isArabic ? 'تم تنزيل تقرير PDF بنجاح' : 'PDF report downloaded successfully',
        type: 'success',
      });
    } catch {
      showToast({
        message: isArabic ? 'تعذر تنزيل تقرير PDF' : 'Failed to download PDF report',
        type: 'error',
      });
    } finally {
      setDownloadingPdfId(null);
    }
  };

  const handleViewPdf = async (pdf: CustomerPdfExport) => {
    setViewingPdfId(pdf.id);
    try {
      const blob = await resolvePdfBlob(pdf);
      const objectUrl = URL.createObjectURL(blob);
      setPreviewPdf({ record: pdf, objectUrl, blob });
    } catch {
      showToast({
        message: isArabic ? 'تعذر عرض تقرير PDF' : 'Failed to load PDF preview',
        type: 'error',
      });
    } finally {
      setViewingPdfId(null);
    }
  };

  const handleDeletePdfExport = async (id: number) => {
    setDeletingPdfId(id);
    try {
      const res = await customerDeletePdfExport(id);
      if (res.success) {
        setPdfExports((prev) => prev.filter((item) => item.id !== id));
        showToast({
          message: isArabic ? 'تم حذف سجل تقرير PDF بنجاح' : 'PDF report record deleted successfully',
          type: 'success',
        });
      } else {
        showToast({
          message: res.message || (isArabic ? 'فشل الحذف' : 'Failed to delete PDF report'),
          type: 'error',
        });
      }
    } catch {
      showToast({
        message: isArabic ? 'حدث خطأ أثناء حذف السجل' : 'Error deleting PDF report',
        type: 'error',
      });
    } finally {
      setDeletingPdfId(null);
    }
  };

  const handleLogout = async () => {
    await logout();
    showToast({
      message: isArabic ? 'تم تسجيل الخروج بنجاح' : 'Logged out successfully',
      type: 'info',
    });
    router.push('/');
  };

  // Refresh status updates while the portal is open, so the customer sees changes without reloading.
  useEffect(() => {
    if (!isAuthenticated) return;
    const refresh = async () => {
      if (document.visibilityState === 'hidden') return;
      const [n, i, c] = await Promise.all([customerGetNotifications(), customerGetInquiries(), supportList()]);
      if (n.success) setNotifications(n.data);
      if (i.success) setInquiries(i.data);
      if (c.success) setConversations(c.data ?? []);
    };
    const timer = window.setInterval(refresh, 30000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [isAuthenticated]);

  const unreadCount = notifications.filter((n) => !n.is_read).length;
  const unreadMessages = conversations.reduce((sum, c) => sum + (c.unread > 0 ? 1 : 0), 0);

  const refreshConversations = useCallback(async () => {
    const res = await supportList();
    if (res.success) setConversations(res.data ?? []);
  }, []);

  const goTab = (tab: PortalTab, opts?: { conversationId?: number; newTicket?: boolean }) => {
    setActiveTab(tab);
    setOpenConversationId(opts?.conversationId ?? null);
    setStartNewTicket(Boolean(opts?.newTicket));
    // keep the address in step with the tab, so it can be shared, refreshed and re-used by the header menu
    const params = new URLSearchParams(searchParams.toString());
    params.set('tab', tab);
    if (opts?.conversationId) params.set('c', String(opts.conversationId));
    else params.delete('c');
    router.replace(`/account?${params.toString()}`, { scroll: false });
    if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkRead = async (id: number) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, is_read: true } : n)));
    await customerMarkNotificationRead(id);
  };

  const handleMarkAllRead = async () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    await customerMarkAllNotificationsRead();
  };

  if (authLoading || (!customer && isAuthenticated)) {
    return (
      <div className="min-h-[75vh] flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 animate-spin text-primary" />
        <p className="text-sm text-on-surface-variant font-medium">
          {isArabic ? 'جارٍ تحميل بوابة العميل...' : 'Loading customer portal...'}
        </p>
      </div>
    );
  }

  if (!customer) {
    return null;
  }

  const getStatusBadge = (status: CustomerInquiry['status']) => {
    switch (status) {
      case 'new':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/10 text-amber-500 border border-amber-500/20">
            <Clock className="w-3.5 h-3.5" />
            {isArabic ? 'قيد المراجعة الهندسية' : 'Under Review'}
          </span>
        );
      case 'contacted':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-500 border border-blue-500/20">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isArabic ? 'تم التواصل من الفريق' : 'Contacted'}
          </span>
        );
      case 'boq_sent':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            {isArabic ? 'تم إرسال عرض السعر / BOQ' : 'BOQ Sent'}
          </span>
        );
      case 'closed':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-zinc-500/10 text-zinc-400 border border-zinc-500/20">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {isArabic ? 'طلب مكتمل' : 'Completed'}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-surface-container-high text-on-surface-variant">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
      
      {/* Top Banner / Welcome Card */}
      <div className="relative overflow-hidden rounded-3xl bg-surface-container-low border border-surface-container-high/80 p-6 sm:p-8 shadow-xl">
        <div className="absolute top-0 end-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-4 sm:gap-6">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-primary to-primary-container text-white flex items-center justify-center font-extrabold text-2xl shadow-lg shadow-primary/25 shrink-0">
              {customer.name?.charAt(0)?.toUpperCase() || 'H'}
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black text-on-surface">
                  {customer.name}
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-primary/10 text-primary border border-primary/20">
                  {isArabic ? 'عميل معتمد لدى HEX' : 'Verified HEX Client'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-on-surface-variant flex items-center gap-3 flex-wrap">
                {customer.company && (
                  <span className="inline-flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-primary" />
                    {customer.company}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" />
                  {customer.email}
                </span>
                {customer.phone && (
                  <span className="inline-flex items-center gap-1">
                    <Phone className="w-3.5 h-3.5" />
                    {customer.phone}
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <Link
              href="/contact?source=customer_portal"
              className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-bold text-sm shadow-md shadow-primary/20 hover:bg-primary/90 transition-all cursor-pointer whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{isArabic ? 'طلب تسعيرة جديد' : 'New Quote Request'}</span>
            </Link>

            <button
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-medium text-sm transition-colors cursor-pointer"
              title={isArabic ? 'تسجيل الخروج' : 'Logout'}
            >
              <LogOut className="w-4 h-4 text-on-surface-variant" />
              <span className="hidden sm:inline">{isArabic ? 'خروج' : 'Logout'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-surface-container-high/60 pb-3 overflow-x-auto" role="tablist">
        {([
          { id: 'overview', icon: LayoutDashboard, en: 'Overview', ar: 'نظرة عامة', count: 0, dot: unreadCount + unreadMessages },
          { id: 'inquiries', icon: FileText, en: 'My Quotes', ar: 'طلباتي وعروضي', count: inquiries.length, dot: unreadCount },
          { id: 'support', icon: LifeBuoy, en: 'Support & Messages', ar: 'الدعم والمراسلات', count: 0, dot: unreadMessages },
          { id: 'cfm', icon: Calculator, en: 'CFM & Reports', ar: 'حسابات CFM والتقارير', count: calculations.length + pdfExports.length, dot: 0 },
        ] as const).map((t) => {
          const Icon = t.icon;
          const active = activeTab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              onClick={() => goTab(t.id as PortalTab)}
              className={`flex items-center gap-2 px-3.5 sm:px-4 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer whitespace-nowrap ${
                active ? 'bg-primary text-white shadow-md shadow-primary/20' : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{isArabic ? t.ar : t.en}</span>
              {t.dot > 0 && (
                <span className={`min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold inline-flex items-center justify-center ${active ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
                  {t.dot}
                </span>
              )}
              {t.count > 0 && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${active ? 'bg-white/20 text-white' : 'bg-surface-container-high text-on-surface-variant'}`}>{t.count}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Overview: what can I do, what needs me */}
      {activeTab === 'overview' && (
        <PortalOverview
          name={customer.name}
          isArabic={isArabic}
          loading={loadingData}
          inquiries={inquiries}
          conversations={conversations}
          notifications={notifications}
          goTab={goTab}
        />
      )}

      {/* Support & messages */}
      {activeTab === 'support' && (
        <SupportCenter
          key={`${openConversationId ?? 'x'}-${startNewTicket ? 'n' : 'l'}`}
          conversations={conversations}
          loading={loadingData}
          isArabic={isArabic}
          initialId={openConversationId}
          startNew={startNewTicket}
          onChanged={refreshConversations}
          notify={(message, type) => showToast({ message, type })}
        />
      )}

      {/* My quotes & inquiries */}
      {activeTab === 'inquiries' && (
        <div className="space-y-4">
                    {notifications.length > 0 && (
            <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm sm:text-base font-bold text-on-surface flex items-center gap-2">
                  <span className="relative inline-flex">
                    <AlertCircle className="w-5 h-5 text-primary" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1.5 -end-1.5 min-w-[16px] h-4 px-1 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </span>
                  {isArabic ? 'آخر تحديثات طلباتك' : 'Latest updates on your inquiries'}
                </h3>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAllRead}
                    className="text-xs font-bold text-primary hover:underline"
                  >
                    {isArabic ? 'تحديد الكل كمقروء' : 'Mark all as read'}
                  </button>
                )}
              </div>
              <ul className="space-y-2">
                {notifications.slice(0, 6).map((n) => (
                  <li
                    key={n.id}
                    onClick={() => !n.is_read && handleMarkRead(n.id)}
                    className={`rounded-xl border p-3 text-sm cursor-default ${
                      n.is_read
                        ? 'bg-surface-container-lowest border-surface-container-high/60'
                        : 'bg-white dark:bg-surface-container border-primary/40 shadow-sm cursor-pointer'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-bold text-on-surface">
                        {isArabic ? n.title_ar : n.title_en}
                      </span>
                      <span className="text-[11px] font-mono text-on-surface-variant" dir="ltr">
                        {n.reference} · {new Date(n.created_at).toLocaleDateString(isArabic ? 'ar-SA' : 'en-GB')}
                      </span>
                    </div>
                    <p className="mt-1 text-on-surface-variant">{isArabic ? n.body_ar : n.body_en}</p>
                    {n.message && (
                      <p className="mt-2 rounded-lg bg-amber-50 text-amber-900 border border-amber-200 px-3 py-2 text-[13px] whitespace-pre-line">
                        {n.message}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}


<div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-on-surface">
              {isArabic ? 'طلبات التسعير والاستشارات الخاصة بي' : 'My quote requests & inquiries'}
            </h2>
            <Link
              href="/contact"
              className="text-xs sm:text-sm font-bold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>{isArabic ? 'طلب جديد' : 'New request'}</span>
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </Link>
          </div>

          {loadingData ? (
            <div className="py-12 flex justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : inquiries.length === 0 ? (
            <div className="p-8 sm:p-12 text-center rounded-2xl bg-surface-container-low border border-surface-container-high/60 space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
                <FileText className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-base text-on-surface">
                {isArabic ? 'لا توجد طلبات تسعير أو استشارات حتى الآن' : 'No inquiry records found yet'}
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto">
                {isArabic
                  ? 'يمكنك الآن إرسال طلب استشارة هندسية أو طلب تسعيرة لمنتجات التهوية الميكانيكية ليتم ربطها مباشرة بحسابك في الـ CRM.'
                  : 'Submit a new quote request or engineering consultation to track its status live from your account.'}
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-bold text-sm shadow hover:bg-primary/90 transition-colors"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{isArabic ? 'طلب استشارة أو تسعيرة' : 'Request a Quote Now'}</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {inquiries.map((inquiry) => (
                <InquiryCard
                  key={inquiry.id}
                  inquiry={inquiry}
                  isArabic={isArabic}
                  unread={conversations.find((c) => c.consultation_quote_id === inquiry.id)?.unread ?? 0}
                  onChanged={refreshConversations}
                />
              ))}
            </div>
          )}

        </div>
      )}

      {/* CFM calculations & PDF reports */}
      {activeTab === 'cfm' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-on-surface">
              {isArabic ? 'حسابات التهوية المحفوظة وتقارير PDF' : 'Saved airflow calculations & PDF reports'}
            </h2>
            <Link
              href="/cfm-calculator"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white font-bold text-xs sm:text-sm shadow-md hover:bg-primary/90 transition-colors"
            >
              <Calculator className="w-4 h-4" />
              <span>{isArabic ? 'فتح حاسبة CFM الآن' : 'Open CFM Calculator'}</span>
            </Link>
          </div>

          {loadingData ? (
            <div className="py-12 flex justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : calculations.length === 0 ? (
            <div className="p-8 sm:p-12 text-center rounded-2xl bg-surface-container-low border border-surface-container-high/60 space-y-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
                <Calculator className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-base text-on-surface">
                {isArabic ? 'لا توجد حسابات CFM محفوظة بعد' : 'No CFM calculations saved yet'}
              </h3>
              <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto">
                {isArabic
                  ? 'في حاسبة تدفق الهواء، بعد ظهور النتيجة اضغط زر «حفظ نتيجة الحساب في حسابي» (أسفل قائمة الموديلات) لتجدها هنا في أي وقت.'
                  : 'In the CFM Calculator, once your result appears, press “Save Calculation to My Account” (below the model list) and it will be kept here.'}
              </p>
              <Link
                href="/cfm-calculator"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-bold text-sm shadow hover:bg-primary/90 transition-colors"
              >
                <Calculator className="w-4 h-4" />
                <span>{isArabic ? 'الانتقال إلى حاسبة تدفق الهواء' : 'Go to CFM Calculator'}</span>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {calculations.map((item) => (
                <div
                  key={item.id}
                  className="p-5 sm:p-6 rounded-2xl bg-surface-container-low border border-surface-container-high/80 hover:border-primary/40 transition-all space-y-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3 border-b border-surface-container-high/40 pb-3">
                    <div>
                      <h3 className="font-bold text-base text-on-surface">
                        {item.room_name || item.room_type}
                      </h3>
                      <span className="text-xs text-on-surface-variant">
                        {item.room_type}
                      </span>
                    </div>

                    <div className="text-end">
                      <span className="font-black text-xl text-primary block leading-none">
                        {item.calculated_cfm} CFM
                      </span>
                      <span className="text-[10px] text-on-surface-variant">
                        {new Date(item.created_at).toLocaleDateString(isArabic ? 'ar-SA' : 'en-US')}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center py-2 px-3 rounded-xl bg-surface-container-lowest border border-surface-container-high/40 text-xs">
                    <div>
                      <span className="text-[10px] text-on-surface-variant block">{isArabic ? 'الطول' : 'Length'}</span>
                      <span className="font-bold text-on-surface">{item.length} m</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block">{isArabic ? 'العرض' : 'Width'}</span>
                      <span className="font-bold text-on-surface">{item.width} m</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-on-surface-variant block">{isArabic ? 'الارتفاع' : 'Height'}</span>
                      <span className="font-bold text-on-surface">{item.height} m</span>
                    </div>
                  </div>

                  {item.suggested_model && (
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-success/10 border border-success/20 text-xs text-success font-bold">
                      <span>{isArabic ? 'الموديل الموصى به:' : 'Recommended model:'}</span>
                      <span>{item.suggested_model}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <Link
                      href={`/cfm-calculator?length=${item.length}&width=${item.width}&height=${item.height}&roomType=${encodeURIComponent(item.room_type)}`}
                      className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{isArabic ? 'إعادة الحساب في الحاسبة' : 'Recalculate in Engine'}</span>
                    </Link>

                    <button
                      onClick={() => handleDeleteCfm(item.id)}
                      disabled={deletingId === item.id}
                      className="text-xs text-error hover:bg-error/10 p-1.5 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
                      title={isArabic ? 'حذف هذا الحساب' : 'Delete calculation'}
                    >
                      {deletingId === item.id ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <Trash2 className="w-3.5 h-3.5" />
                      )}
                      <span>{isArabic ? 'حذف' : 'Delete'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="pt-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <h3 className="text-lg font-bold text-on-surface flex items-center gap-2">
                  <FileDown className="w-5 h-5 text-primary" />
                  <span>
                    {isArabic ? 'تقارير PDF المُصدّرة (حاسبة CFM)' : 'Exported CFM PDF Reports'}
                  </span>
                </h3>
                <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-surface-container-high text-on-surface-variant">
                  {pdfExports.length}
                </span>
              </div>
              <Link
                href="/cfm-calculator"
                className="text-xs sm:text-sm font-bold text-primary hover:underline inline-flex items-center gap-1"
              >
                <span>{isArabic ? 'إنشاء وتصدير تقرير PDF جديد' : 'Open CFM Calculator'}</span>
                <ChevronRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>

            {loadingData ? (
              <div className="py-8 flex justify-center">
                <Loader2 className="w-7 h-7 animate-spin text-primary" />
              </div>
            ) : pdfExports.length === 0 ? (
              <div className="p-6 sm:p-8 text-center rounded-2xl bg-surface-container-low border border-surface-container-high/60 space-y-3">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
                  <FileDown className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-sm sm:text-base text-on-surface">
                  {isArabic ? 'لا توجد تقارير PDF مُصدّرة بعد' : 'No exported PDF reports yet'}
                </h4>
                <p className="text-xs sm:text-sm text-on-surface-variant max-w-md mx-auto">
                  {isArabic
                    ? 'عند تصدير تقرير PDF من حاسبة تدفق الهواء (CFM Calculator) أثناء تسجيل الدخول، سيتم حفظ نسخة من التقرير هنا لعرضها وتنزيلها في أي وقت.'
                    : 'Whenever you export a PDF report from the CFM Calculator while signed in, the PDF will appear here to view and download anytime.'}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {pdfExports.map((pdf) => (
                  <div
                    key={pdf.id}
                    className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high/80 hover:border-primary/40 transition-all space-y-3.5 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-3 border-b border-surface-container-high/40 pb-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                            {pdf.reference}
                          </span>
                          <span className="text-[11px] text-on-surface-variant flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(pdf.created_at).toLocaleDateString(isArabic ? 'ar-SA' : 'en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                            })}
                          </span>
                        </div>
                        <h4 className="font-bold text-sm sm:text-base text-on-surface truncate">
                          {pdf.room_name || pdf.room_type}
                        </h4>
                        <p className="text-[11px] font-mono text-on-surface-variant truncate" dir="ltr">
                          {pdf.report_title}.pdf
                        </p>
                      </div>

                      <div className="text-end shrink-0">
                        <span className="font-black text-lg sm:text-xl text-primary block leading-none">
                          {pdf.calculated_cfm} CFM
                        </span>
                        {pdf.suggested_model && (
                          <span className="text-[11px] font-bold text-emerald-500 mt-1 inline-block">
                            {pdf.suggested_model}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-4 gap-2 text-center py-2 px-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high/40 text-xs">
                      <div>
                        <span className="text-[10px] text-on-surface-variant block">{isArabic ? 'الطول' : 'L'}</span>
                        <span className="font-bold text-on-surface">{pdf.length}m</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-on-surface-variant block">{isArabic ? 'العرض' : 'W'}</span>
                        <span className="font-bold text-on-surface">{pdf.width}m</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-on-surface-variant block">{isArabic ? 'الارتفاع' : 'H'}</span>
                        <span className="font-bold text-on-surface">{pdf.height}m</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-on-surface-variant block">ACH</span>
                        <span className="font-bold text-on-surface">{pdf.required_ach ?? '—'}</span>
                      </div>
                    </div>

                    {pdf.matched_models && pdf.matched_models.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-bold text-on-surface-variant">
                          {isArabic ? 'الموديلات المطابقة:' : 'Models:'}
                        </span>
                        {pdf.matched_models.map((m) => (
                          <span
                            key={m}
                            className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-surface-container-high text-on-surface"
                          >
                            {m}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Primary PDF View & Download Actions */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleViewPdf(pdf)}
                        disabled={viewingPdfId === pdf.id}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high border border-surface-container-high text-on-surface text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {viewingPdfId === pdf.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Eye className="w-3.5 h-3.5 text-primary" />
                        )}
                        <span>{isArabic ? 'عرض PDF' : 'View PDF'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDownloadPdf(pdf)}
                        disabled={downloadingPdfId === pdf.id}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {downloadingPdfId === pdf.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Download className="w-3.5 h-3.5" />
                        )}
                        <span>{isArabic ? 'تحميل PDF' : 'Download PDF'}</span>
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <Link
                        href={`/cfm-calculator?length=${pdf.length}&width=${pdf.width}&height=${pdf.height}&roomType=${encodeURIComponent(pdf.room_type)}`}
                        className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1.5"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>{isArabic ? 'فتح في الحاسبة' : 'Open in Calculator'}</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => handleDeletePdfExport(pdf.id)}
                        disabled={deletingPdfId === pdf.id}
                        className="text-xs text-error hover:bg-error/10 p-1.5 rounded-lg transition-colors inline-flex items-center gap-1 cursor-pointer"
                        title={isArabic ? 'حذف سجل التقرير' : 'Delete report record'}
                      >
                        {deletingPdfId === pdf.id ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                        <span>{isArabic ? 'حذف' : 'Delete'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Embedded PDF Document Preview Modal */}
      {previewPdf && (
        <div
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setPreviewPdf(null)}
        >
          <div
            className="w-full max-w-4xl bg-surface-container-low border border-surface-container-high rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-surface-container-high bg-surface-container">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                    {previewPdf.record.reference}
                  </span>
                  <span className="text-xs font-bold text-on-surface truncate" dir="ltr">
                    {previewPdf.record.report_title}.pdf
                  </span>
                </div>
                <p className="text-[11px] text-on-surface-variant truncate mt-0.5">
                  {previewPdf.record.room_name || previewPdf.record.room_type} — {previewPdf.record.calculated_cfm} CFM
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    triggerPdfBlobDownload(
                      previewPdf.blob,
                      previewPdf.record.report_title || previewPdf.record.reference
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs font-bold shadow-sm transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{isArabic ? 'تحميل PDF' : 'Download PDF'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewPdf(null)}
                  className="p-2 rounded-xl bg-surface-container-high hover:bg-surface-container-highest text-on-surface transition-colors cursor-pointer"
                  aria-label={isArabic ? 'إغلاق معاينة PDF' : 'Close PDF preview'}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-neutral-100 p-2 sm:p-4 overflow-hidden">
              <iframe
                src={previewPdf.objectUrl}
                title={previewPdf.record.report_title}
                className="w-full h-[72vh] rounded-xl border border-surface-container-high bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AccountPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh] flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>}>
      <CustomerPortalInner />
    </Suspense>
  );
}
