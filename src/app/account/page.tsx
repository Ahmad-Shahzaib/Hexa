'use client';

import React, { useState, useEffect, Suspense, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCustomerAuth } from '@/context/CustomerAuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';
import {
  CustomerInquiry,
  CustomerPdfExport,
  SavedCfmCalculation,
  customerGetInquiries,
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
} from 'lucide-react';

function CustomerPortalInner() {
  const { isArabic } = useLanguage();
  const { customer, isAuthenticated, isLoading: authLoading, logout } = useCustomerAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();

  const tabParam = searchParams.get('tab');
  const initialTab = tabParam === 'cfm' ? 'cfm' : 'inquiries';
  const [activeTab, setActiveTab] = useState<'inquiries' | 'cfm' | 'profile'>(initialTab);

  const [inquiries, setInquiries] = useState<CustomerInquiry[]>([]);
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

  useEffect(() => {
    if (tabParam === 'cfm') {
      setActiveTab('cfm');
    } else if (tabParam === 'inquiries') {
      setActiveTab('inquiries');
    }
  }, [tabParam]);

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
      const [inquiriesRes, pdfRes, cfmRes] = await Promise.all([
        customerGetInquiries(),
        customerGetPdfExports(),
        customerGetSavedCfm(),
      ]);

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
      <div className="flex items-center gap-2 border-b border-surface-container-high/60 pb-3">
        <button
          onClick={() => setActiveTab('inquiries')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
            activeTab === 'inquiries'
              ? 'bg-primary text-white shadow-md shadow-primary/20'
              : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>{isArabic ? 'متابعة استشاراتي وعروض الأسعار' : 'My Inquiries & Quotes'}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${
            activeTab === 'inquiries' ? 'bg-white/20 text-white' : 'bg-surface-container-high text-on-surface-variant'
          }`}>
            {inquiries.length + pdfExports.length}
          </span>
        </button>

        <button
          onClick={() => setActiveTab('cfm')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer ${
            activeTab === 'cfm'
              ? 'bg-primary text-white shadow-md shadow-primary/20'
              : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
          }`}
        >
          <Calculator className="w-4 h-4" />
          <span>{isArabic ? 'حسابات CFM المحفوظة' : 'Saved CFM Calculations'}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${
            activeTab === 'cfm' ? 'bg-white/20 text-white' : 'bg-surface-container-high text-on-surface-variant'
          }`}>
            {calculations.length}
          </span>
        </button>
      </div>

      {/* Tab 1: Inquiries & Quotes */}
      {activeTab === 'inquiries' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-on-surface">
              {isArabic ? 'سجل الطلبات والاستشارات الفنية الواردة في CRM' : 'CRM Consultation Quotes & Leads'}
            </h2>
            <Link
              href="/contact"
              className="text-xs sm:text-sm font-bold text-primary hover:underline inline-flex items-center gap-1"
            >
              <span>{isArabic ? 'إرسال استفسار جديد' : 'Submit New Inquiry'}</span>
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
                <div
                  key={inquiry.id}
                  className="p-5 sm:p-6 rounded-2xl bg-surface-container-low border border-surface-container-high/80 hover:border-primary/40 transition-all space-y-4 shadow-sm"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-surface-container-high/40 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-surface-container-high text-on-surface">
                        {inquiry.reference}
                      </span>
                      <span className="text-xs text-on-surface-variant flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(inquiry.created_at).toLocaleDateString(isArabic ? 'ar-SA' : 'en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    </div>
                    <div>{getStatusBadge(inquiry.status)}</div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs sm:text-sm">
                    <div>
                      <span className="block text-on-surface-variant text-[11px] mb-0.5">
                        {isArabic ? 'القطاع / نوع المشروع' : 'Project Sector'}
                      </span>
                      <span className="font-bold text-on-surface capitalize">
                        {inquiry.project_type}
                      </span>
                    </div>

                    <div>
                      <span className="block text-on-surface-variant text-[11px] mb-0.5">
                        {isArabic ? 'التدفق المحسوب (CFM)' : 'Calculated CFM'}
                      </span>
                      <span className="font-bold text-primary">
                        {inquiry.calculated_cfm ? `${inquiry.calculated_cfm} CFM` : '—'}
                      </span>
                    </div>

                    <div>
                      <span className="block text-on-surface-variant text-[11px] mb-0.5">
                        {isArabic ? 'الموديل المقترح' : 'Suggested Model'}
                      </span>
                      <span className="font-bold text-on-surface">
                        {inquiry.suggested_model || '—'}
                      </span>
                    </div>

                    <div>
                      <span className="block text-on-surface-variant text-[11px] mb-0.5">
                        {isArabic ? 'المدينة' : 'City'}
                      </span>
                      <span className="font-medium text-on-surface">
                        {inquiry.city || '—'}
                      </span>
                    </div>
                  </div>

                  {inquiry.message && (
                    <div className="p-3 rounded-xl bg-surface-container-lowest border border-surface-container-high/40 text-xs text-on-surface-variant">
                      <span className="font-bold text-on-surface block mb-1">
                        {isArabic ? 'تفاصيل الاستفسار:' : 'Inquiry details:'}
                      </span>
                      {inquiry.message}
                    </div>
                  )}

                  {inquiry.admin_notes && (
                    <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 text-xs text-on-surface">
                      <span className="font-bold text-primary block mb-1 flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                        {isArabic ? 'إفادة مهندس المبيعات (HEX Sales Response):' : 'HEX Engineering / Sales Update:'}
                      </span>
                      {inquiry.admin_notes}
                    </div>
                  )}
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

      {/* Tab 2: Saved CFM Calculations */}
      {activeTab === 'cfm' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-on-surface">
              {isArabic ? 'نتائج وحسابات التهوية المحفوظة وفق كود البناء السعودي SBC' : 'Saved SBC Compliant CFM Calculations'}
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
                  ? 'عند استخدام حاسبة تدفق الهواء (CFM Calculator)، اضغط زر "حفظ في حسابي" لحفظ أبعاد الفراغ والموديل الموصى به والرجوع إليه في أي وقت.'
                  : 'When calculating airflow in the CFM Calculator, click "Save to Account" to store room dimensions & model recommendations.'}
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
