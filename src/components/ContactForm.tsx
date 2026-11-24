'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { submitContactInquiry } from '@/redux/pages/contact';
import { useSiteContact } from '@/hooks/useSiteContact';
import { useCustomerAuth } from '@/context/CustomerAuthContext';
import {
  Loader2,
  CheckCircle2,
  Copy,
  Check,
  RotateCcw,
  Printer,
  FileText,
  Clock,
  Building2,
  Phone,
  Mail,
  User,
  MessageSquare,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  UploadCloud,
  Trash2,
} from 'lucide-react';

interface SubmittedData {
  referenceNumber: string;
  name: string;
  phone: string;
  email: string;
  projectType: string;
  projectTypeLabel: string;
  message: string;
  activeReference?: string | null;
  fileName?: string;
  fileSize?: string;
  submittedAt: string;
}

function ContactFormInner() {
  const { isArabic } = useLanguage();
  const { showToast } = useToast();
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const siteContact = useSiteContact();
  const { customer } = useCustomerAuth();

  const containerRef = useRef<HTMLDivElement | null>(null);

  // URL query params for context linking (e.g. from Projects or Products)
  const projectParam = searchParams.get('project') || searchParams.get('projectName') || '';
  const productParam = searchParams.get('product') || searchParams.get('productName') || '';
  const modelParam = searchParams.get('model') || '';
  const sectorParam = searchParams.get('sector') || '';
  const typeParam = searchParams.get('type') || '';

  // Read form configuration from Redux
  const reduxSections = useAppSelector((state) => state.contact.sections);
  const formConfigSec = useAppSelector((state) => state.contactForm.data) || reduxSections['contact_form_config'];

  const [activeReference, setActiveReference] = useState<string | null>(null);

  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<SubmittedData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // File Upload State
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const cmsProjectTypeKey = JSON.stringify(((formConfigSec?.meta?.input_fields?.project_type?.options as any[]) || []).map((o: any) => o?.value));

  // Initial mapped project type
  const mapInitialSector = (sec: string) => {
    const s = sec.toLowerCase();
    // A project type from the CMS that has the same name as the sector wins (this is how new sectors are linked)
    const cmsTypes = (formConfigSec?.meta?.input_fields?.project_type?.options as any[]) || [];
    const exact = cmsTypes.find((o: any) => String(o?.value || '').toLowerCase() === s);
    if (exact) return exact.value;
    if (s === 'residential') return 'villa';
    if (s.includes('commercial') || s.includes('retail') || s.includes('mall') || s.includes('office')) return 'commercial';
    if (s.includes('hosp') || s.includes('hotel') || s.includes('resort') || s.includes('dining') || s.includes('restaurant')) return 'hospitality';
    if (s.includes('indust') || s.includes('ware') || s.includes('plant') || s.includes('factory')) return 'industrial';
    return 'villa';
  };

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: 'villa',
    message: '',
  });

  // Keep project reference in sync after hydration
  useEffect(() => {
    const pParam = searchParams.get('project') || searchParams.get('projectName') || '';
    const prodParam = searchParams.get('product') || searchParams.get('productName') || '';
    const mParam = searchParams.get('model') || '';
    const sParam = searchParams.get('sector') || '';
    const tParam = searchParams.get('type') || '';

    if (pParam) {
      setActiveReference(pParam);
    } else if (prodParam) {
      setActiveReference(`${prodParam}${mParam ? ` (${mParam})` : ''}`);
    } else if (tParam === 'boq') {
      setActiveReference('BOQ Specification');
    }

    if (sParam) {
      setFormData((prev) => ({ ...prev, projectType: mapInitialSector(sParam) }));
    }
    // re-run once the CMS project types have arrived, so a custom sector finds its own type
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams, cmsProjectTypeKey]);

  // Pre-fill customer details if logged in
  useEffect(() => {
    if (customer) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || customer.name || '',
        email: prev.email || customer.email || '',
        phone: prev.phone || customer.phone || '',
      }));
    }
  }, [customer]);

  const defaultProjectOptions = [
    { value: 'villa', label_ar: 'فيلا سكنية خاصة', label_en: 'Private Villa' },
    { value: 'commercial', label_ar: 'مجمع تجاري / مطاعم', label_en: 'Commercial / Dining' },
    { value: 'hospitality', label_ar: 'فندقي أو سكني ضخم', label_en: 'Mega Hospitality' },
    { value: 'industrial', label_ar: 'مستودع أو منشأة صناعية', label_en: 'Industrial / Warehouse' },
  ];

  const projectOptions = (formConfigSec?.meta?.input_fields?.project_type?.options as any[]) || defaultProjectOptions;
  const nameLabel = isArabic
    ? formConfigSec?.meta?.input_fields?.name?.label_ar || 'الاسم الكامل أو اسم المنشأة'
    : formConfigSec?.meta?.input_fields?.name?.label_en || 'Full Name or Company';
  const phoneLabel = isArabic
    ? formConfigSec?.meta?.input_fields?.phone?.label_ar || 'رقم الجوال أو الواتساب'
    : formConfigSec?.meta?.input_fields?.phone?.label_en || 'Phone or WhatsApp Number';
  const emailLabel = isArabic
    ? formConfigSec?.meta?.input_fields?.email?.label_ar || 'البريد الإلكتروني المهني'
    : formConfigSec?.meta?.input_fields?.email?.label_en || 'Work Email';
  const projectTypeLabel = isArabic
    ? formConfigSec?.meta?.input_fields?.project_type?.label_ar || 'نوع المشروع أو قطاع الاستفسار'
    : formConfigSec?.meta?.input_fields?.project_type?.label_en || 'Project Sector / Topic';
  const messageLabel = isArabic
    ? formConfigSec?.meta?.input_fields?.message?.label_ar || 'تفاصيل الرسالة والمواصفات المطلوبة'
    : formConfigSec?.meta?.input_fields?.message?.label_en || 'Message Details & Specifications';
  const submitButtonText = isArabic
    ? formConfigSec?.meta?.submit_button?.label_ar || 'إرسال الرسالة وطلب الاستشارة الهندسية'
    : formConfigSec?.meta?.submit_button?.label_en || 'Send Message & Request Consultation';

  // File handlers
  const handleValidateAndSetFile = (file: File) => {
    const maxSizeBytes = 25 * 1024 * 1024; // 25 MB
    if (file.size > maxSizeBytes) {
      setFileError(
        isArabic
          ? 'حجم الملف يتجاوز الحد المسموح (25 ميجابايت)'
          : 'File size exceeds maximum allowed limit (25 MB)'
      );
      return;
    }
    setFileError(null);
    setAttachedFile(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleValidateAndSetFile(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleValidateAndSetFile(file);
    }
  };

  const handleRemoveFile = () => {
    setAttachedFile(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  };

  const handleCopyReference = () => {
    if (!submittedData?.referenceNumber) return;
    try {
      navigator.clipboard.writeText(submittedData.referenceNumber);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
      showToast({
        type: 'success',
        title: isArabic ? 'تم النسخ' : 'Copied',
        message: isArabic
          ? `تم نسخ الرقم المرجعي #${submittedData.referenceNumber} للحافظة.`
          : `Reference #${submittedData.referenceNumber} copied to clipboard.`,
        duration: 2000,
      });
    } catch {}
  };

  const handleResetForm = () => {
    setSubmitted(false);
    setSubmittedData(null);
    setSubmitError(null);
    setFormData({
      name: '',
      phone: '',
      email: '',
      projectType: 'villa',
      message: '',
    });
    setAttachedFile(null);
    setFileError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setActiveReference(null);
    try {
      if (typeof window !== 'undefined' && window.location.search) {
        window.history.replaceState({}, '', window.location.pathname);
      }
    } catch {}
    containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const sourceChannel = projectParam
        ? 'project_page'
        : productParam
        ? 'product_page'
        : typeParam === 'boq'
        ? 'boq_request'
        : 'contact_page';

      let combinedNotes = formData.message.trim();
      if (activeReference && !combinedNotes.includes(activeReference)) {
        combinedNotes = `[Reference: ${activeReference}]\n${combinedNotes}`;
      }

      const resultAction: any = await dispatch(
        submitContactInquiry({
          full_name: formData.name,
          phone: formData.phone,
          email: formData.email,
          project_type: formData.projectType,
          notes: combinedNotes,
          source: sourceChannel,
          document: attachedFile,
        })
      );

      const payload = resultAction?.payload;
      const quoteId = payload?.data?.id;
      const refNum = quoteId
        ? `HEX-QUOTE-${String(quoteId).padStart(5, '0')}`
        : `HEX-INQ-${Math.floor(10000 + Math.random() * 90000)}`;

      const currentOpt = projectOptions.find((opt: any) => opt.value === formData.projectType);
      const sectorLabel = currentOpt
        ? (isArabic ? currentOpt.label_ar : currentOpt.label_en)
        : formData.projectType;

      const dateStr = new Date().toLocaleDateString(isArabic ? 'ar-SA' : 'en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });

      setSubmittedData({
        referenceNumber: refNum,
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        projectType: formData.projectType,
        projectTypeLabel: sectorLabel,
        message: formData.message.trim(),
        activeReference: activeReference,
        fileName: attachedFile ? attachedFile.name : undefined,
        fileSize: attachedFile ? formatFileSize(attachedFile.size) : undefined,
        submittedAt: dateStr,
      });

      setSubmitted(true);

      // Clean URL query parameters
      try {
        if (typeof window !== 'undefined' && window.location.search) {
          window.history.replaceState({}, '', window.location.pathname);
        }
      } catch {}

      // Scroll smoothly to top of confirmation card
      setTimeout(() => {
        containerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 50);

      // Trigger high-trust toast notification
      showToast({
        type: 'success',
        title: isArabic ? 'شكراً لتواصلكم معنا' : 'Thank You for Contacting Us',
        message: isArabic
          ? `تم استلام رسالتكم بنجاح برقم مرجعي #${refNum}. سيتواصل معكم مهندس مختص خلال 24 ساعة.`
          : `Your inquiry has been received (Ref #${refNum}). A HEX engineer will contact you within 24 hours.`,
        duration: 4000,
      });
    } catch (err: any) {
      console.warn('Quote submission error notice:', err);
      const errMsg = isArabic
        ? 'حدث خطأ أثناء إرسال الطلب. يرجى التحقق من اتصال الشبكة والمحاولة مجدداً.'
        : 'An error occurred while submitting your request. Please check your connection and try again.';
      setSubmitError(errMsg);
      showToast({
        type: 'error',
        title: isArabic ? 'تعذر إرسال الطلب' : 'Submission Error',
        message: errMsg,
        duration: 3500,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      ref={containerRef}
      translate="no"
      suppressHydrationWarning
      data-gramm="false"
      data-gramm_editor="false"
      data-enable-grammarly="false"
      className="notranslate"
    >
      {/* ========================================================================= */}
      {/* 1. PROFESSIONAL SUCCESS CONFIRMATION VIEW (KEPT MOUNTED FOR STABILITY)    */}
      {/* ========================================================================= */}
      <div
        className={
          submitted && submittedData
            ? 'p-6 sm:p-9 rounded-2xl bg-surface-container-lowest border border-surface-container-high text-start space-y-6 shadow-xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-300'
            : 'hidden'
        }
      >
        {/* Subtle Top Red Accent Line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-primary via-emerald-500 to-primary rounded-full" />

        {/* Success Icon & Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-full bg-emerald-500/15 border-2 border-emerald-500/30 text-emerald-500 flex items-center justify-center shadow-[0_0_24px_rgba(16,185,129,0.22)]">
            <CheckCircle2 className="w-9 h-9 sm:w-11 sm:h-11" />
          </div>

          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 font-label-technical text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{isArabic ? 'تم استلام وتوثيق رسالتكم بنجاح' : 'Inquiry Successfully Received & Registered'}</span>
            </span>

            <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface">
              {isArabic ? 'شكراً لتواصلكم مع HEX Industrial KSA' : 'Thank You for Contacting HEX Industrial KSA'}
            </h3>

            <p className="font-body-md text-xs sm:text-sm text-tertiary max-w-lg mx-auto leading-relaxed">
              {isArabic
                ? `عزيزنا ${submittedData?.name || 'العميل الكريم'}، نشكركم على ثقتكم واهتمامكم بحلولنا الهندسية. تم تسجيل استفساركم وتوجيهه إلى الفريق الهندسي المختص، وسيتواصل معكم مهندس مشاريع خلال 24 ساعة عمل.`
                : `Dear ${submittedData?.name || 'Valued Client'}, thank you for reaching out to HEX Industrial KSA. Your inquiry has been routed to our project engineering department. A technical specialist will contact you within 24 business hours.`}
            </p>
          </div>
        </div>

        {/* Reference Number Card with 1-Click Copy */}
        <div className="p-4 sm:p-4.5 rounded-xl bg-surface-container border border-surface-container-high/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs">
          <div className="space-y-0.5">
            <span className="font-label-technical text-[11px] font-bold uppercase tracking-wider text-tertiary">
              {isArabic ? 'الرقم المرجعي المعتمد للطلب / Reference' : 'Official Inquiry Reference Number'}
            </span>
            <div className="font-mono text-base sm:text-lg font-extrabold text-primary tracking-wider">
              #{submittedData?.referenceNumber}
            </div>
            <p className="text-[11px] text-tertiary">
              {isArabic ? 'يرجى الاحتفاظ بهذا الرقم لأي متابعة لاحقة' : 'Keep this reference for any follow-up'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyReference}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-lowest hover:bg-surface-container-high border border-surface-container-high text-xs font-bold text-on-surface transition-all cursor-pointer shrink-0 shadow-2xs active:scale-95"
          >
            {copiedRef ? (
              <>
                <Check className="w-4 h-4 text-emerald-500" />
                <span className="text-emerald-500">{isArabic ? 'تم النسخ!' : 'Copied!'}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-primary" />
                <span>{isArabic ? 'نسخ الرقم المرجعي' : 'Copy Reference'}</span>
              </>
            )}
          </button>
        </div>

        {/* Email Dispatch Notice (If Email was Provided) */}
        {submittedData?.email && (
          <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 flex items-center gap-2.5 text-xs text-on-surface">
            <Mail className="w-4 h-4 text-primary shrink-0" />
            <p className="leading-relaxed">
              {isArabic ? (
                <>
                  تم إرسال رسالة تأكيد رسمية تفصيلية إلى بريدكم:{' '}
                  <strong className="text-primary font-mono">{submittedData.email}</strong>. يرجى التحقق من صندوق الوارد.
                </>
              ) : (
                <>
                  An official confirmation receipt has been dispatched to:{' '}
                  <strong className="text-primary font-mono">{submittedData.email}</strong>. Please check your inbox.
                </>
              )}
            </p>
          </div>
        )}

        {/* Inquiry Summary Checklist */}
        <div className="space-y-3 pt-1">
          <span className="font-label-technical text-[11.5px] font-bold uppercase tracking-wider text-tertiary block">
            {isArabic ? 'ملخص البيانات المسجلة:' : 'Submitted Inquiry Summary:'}
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div className="p-3 rounded-xl bg-surface-container/60 border border-surface-container-high/60 flex items-center gap-2.5">
              <User className="w-4 h-4 text-tertiary shrink-0" />
              <div className="min-w-0">
                <span className="text-[10.5px] text-tertiary block">{isArabic ? 'الاسم أو المنشأة' : 'Client / Company'}</span>
                <span className="font-semibold text-on-surface truncate block">{submittedData?.name}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-surface-container/60 border border-surface-container-high/60 flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-tertiary shrink-0" />
              <div className="min-w-0">
                <span className="text-[10.5px] text-tertiary block">{isArabic ? 'رقم الجوال' : 'Phone / WhatsApp'}</span>
                <span className="font-semibold text-on-surface truncate block" dir="ltr">{submittedData?.phone}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-surface-container/60 border border-surface-container-high/60 flex items-center gap-2.5">
              <Building2 className="w-4 h-4 text-tertiary shrink-0" />
              <div className="min-w-0">
                <span className="text-[10.5px] text-tertiary block">{isArabic ? 'قطاع المشروع' : 'Project Sector'}</span>
                <span className="font-semibold text-on-surface truncate block">{submittedData?.projectTypeLabel}</span>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-surface-container/60 border border-surface-container-high/60 flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-tertiary shrink-0" />
              <div className="min-w-0">
                <span className="text-[10.5px] text-tertiary block">{isArabic ? 'وقت الإرسال' : 'Submission Time'}</span>
                <span className="font-semibold text-on-surface truncate block">{submittedData?.submittedAt}</span>
              </div>
            </div>
          </div>

          {/* Attached Document Summary */}
          {submittedData?.fileName && (
            <div className="p-3 rounded-xl bg-surface-container/60 border border-surface-container-high/60 flex items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-4 h-4 text-primary shrink-0" />
                <span className="font-medium text-on-surface truncate">{submittedData.fileName}</span>
              </div>
              {submittedData.fileSize && (
                <span className="font-label-technical text-tertiary text-[11px] shrink-0 font-mono">
                  {submittedData.fileSize}
                </span>
              )}
            </div>
          )}

          {/* Submitted Message Blockquote */}
          {submittedData?.message && (
            <div className="p-3.5 rounded-xl bg-surface-container/60 border border-surface-container-high/60 space-y-1">
              <div className="flex items-center gap-1.5 text-tertiary text-[11px] font-label-technical uppercase tracking-wider">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{isArabic ? 'نص الرسالة أو المواصفات المقدمة:' : 'Your Message & Specs:'}</span>
              </div>
              <p className="text-xs text-on-surface leading-relaxed whitespace-pre-line">
                {submittedData.message}
              </p>
            </div>
          )}
        </div>

        {/* Process Steps (What to Expect Next) */}
        <div className="p-4 rounded-xl bg-surface-container border border-surface-container-high/80 space-y-3">
          <span className="font-label-technical text-[11.5px] font-bold uppercase tracking-wider text-tertiary flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-primary" />
            <span>{isArabic ? 'ما هي الخطوات القادمة؟' : 'What Happens Next?'}</span>
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                ✓
              </span>
              <div>
                <strong className="text-on-surface block">{isArabic ? '1. توثيق الطلب' : '1. Request Logged'}</strong>
                <span className="text-[11px] text-tertiary">{isArabic ? 'تم تسجيل البيانات والمرفقات' : 'Details saved to database'}</span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5 animate-pulse">
                2
              </span>
              <div>
                <strong className="text-on-surface block">{isArabic ? '2. المراجعة الهندسية' : '2. Technical Review'}</strong>
                <span className="text-[11px] text-tertiary">{isArabic ? 'دراسة الأحمال وتدفق CFM' : 'Airflow sizing & BOQ check'}</span>
              </div>
            </div>

            <div className="flex items-start gap-2">
              <span className="w-5 h-5 rounded-full bg-surface-container-high text-tertiary font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                3
              </span>
              <div>
                <strong className="text-on-surface block">{isArabic ? '3. التواصل والعرض' : '3. Direct Offer'}</strong>
                <span className="text-[11px] text-tertiary">{isArabic ? 'اتصال وعرض أسعار خلال 24h' : 'Direct contact within 24h'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Immediate Assistance Channels & Action Buttons */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-surface-container-high/60">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`https://wa.me/${siteContact.whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors cursor-pointer shadow-sm"
            >
              <span className="material-symbols-outlined text-[17px]">chat</span>
              <span>{isArabic ? 'محادثة فورية واتساب' : 'WhatsApp Support'}</span>
            </a>

            <a
              href={`tel:${siteContact.phoneRaw}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-surface-container hover:bg-surface-container-high border border-surface-container-high text-xs font-bold text-on-surface transition-colors cursor-pointer"
            >
              <Phone className="w-3.5 h-3.5 text-primary" />
              <span>{isArabic ? 'اتصال مباشر' : 'Call Hotline'}</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-tertiary hover:text-on-surface hover:bg-surface-container text-xs font-medium transition-colors cursor-pointer"
              title={isArabic ? 'طباعة ملخص الطلب' : 'Print Summary'}
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isArabic ? 'طباعة' : 'Print'}</span>
            </button>

            <button
              type="button"
              onClick={handleResetForm}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-primary/90 transition-all cursor-pointer shadow-sm active:scale-95"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{isArabic ? 'إرسال استفسار جديد' : 'Submit Another Message'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. FORM FIELDS VIEW (HIDDEN WHEN SUBMITTED)                                */}
      {/* ========================================================================= */}
      <form
        onSubmit={handleSubmit}
        autoComplete="off"
        className={submitted ? 'hidden' : 'space-y-4'}
      >
        {/* Target Project / Product Reference Badge */}
        {activeReference && (
          <div className="p-3 sm:p-3.5 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-between gap-3 text-sm animate-in fade-in duration-200">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="material-symbols-outlined text-primary text-xl shrink-0">
                {projectParam ? 'apartment' : productParam ? 'inventory_2' : 'description'}
              </span>
              <div className="min-w-0">
                <span className="text-[10.5px] font-label-technical font-bold uppercase tracking-wider text-primary block">
                  {projectParam
                    ? (isArabic ? 'طلب تسعير واعتماد مرتبط بمشروع' : 'Linked Project RFQ / Submittal')
                    : productParam
                    ? (isArabic ? 'طلب تسعيرة هندسية لمواصفة منتج' : 'Product Technical Quotation RFQ')
                    : (isArabic ? 'طلب دراسة وتسعير جدول كميات BOQ' : 'BOQ Schedule & Engineering Review')}
                </span>
                <span className="font-bold text-on-surface text-xs sm:text-sm truncate block">
                  <span>{activeReference}</span>
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActiveReference(null)}
              className="p-1 rounded-full text-tertiary hover:text-on-surface hover:bg-black/5 dark:hover:bg-white/5 transition-colors shrink-0 cursor-pointer"
              title={isArabic ? 'إلغاء الربط' : 'Clear Reference'}
              aria-label="Clear Reference"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>
          </div>
        )}

        {/* Name and Phone */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="font-body-sm text-xs sm:text-sm font-semibold text-on-surface flex items-center gap-1.5">
              <User className="w-4 h-4 text-primary shrink-0" />
              <span>{nameLabel}</span>
              <span className="text-primary">*</span>
            </label>
            <input
              required
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder={isArabic ? 'م. محمد القحطاني أو اسم المكتب / المقاول' : 'Eng. John Doe / Consulting Co.'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface font-body-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 border border-surface-container-high transition-all"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-body-sm text-xs sm:text-sm font-semibold text-on-surface flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <span>{phoneLabel}</span>
              <span className="text-primary">*</span>
            </label>
            <input
              required
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder={isArabic ? '05xxxxxxxx أو +966' : '+966 5x xxx xxxx'}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface font-body-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 border border-surface-container-high transition-all"
            />
          </div>
        </div>

        {/* Email and Project Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="font-body-sm text-xs sm:text-sm font-semibold text-on-surface flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Mail className="w-4 h-4 text-primary shrink-0" />
                <span>{emailLabel}</span>
              </span>
              <span className="text-[10.5px] font-label-technical text-emerald-600 dark:text-emerald-400">
                {isArabic ? 'سنرسل نسخة التأكيد لبريدك' : 'Confirmation sent here'}
              </span>
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="engineer@consultant.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface font-body-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 border border-surface-container-high transition-all"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="font-body-sm text-xs sm:text-sm font-semibold text-on-surface flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-primary shrink-0" />
              <span>{projectTypeLabel}</span>
              <span className="text-primary">*</span>
            </label>
            <select
              value={formData.projectType}
              onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface font-body-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 border border-surface-container-high transition-all cursor-pointer"
            >
              {projectOptions.map((opt: any) => (
                <option key={opt.value} value={opt.value}>
                  {isArabic ? opt.label_ar : opt.label_en}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Message and Requirements */}
        <div className="flex flex-col gap-1.5">
          <label className="font-body-sm text-xs sm:text-sm font-semibold text-on-surface flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-primary shrink-0" />
            <span>{messageLabel}</span>
          </label>
          <textarea
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            placeholder={
              isArabic
                ? 'يرجى كتابة تفاصيل استفساركم أو الأحمال الهندسية المطلوبة (حجم تدفق CFM، أبعاد المساحات، نوع الأجهزة المطلوبة)...'
                : 'Provide your inquiry details, required airflow capacity (CFM, space dimensions, specific system models)...'
            }
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface font-body-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 border border-surface-container-high transition-all leading-relaxed"
          />
        </div>

        {/* Document / BOQ / Specification Upload Field */}
        <div className="space-y-2 pt-1">
          <label className="font-body-sm text-xs sm:text-sm font-semibold text-on-surface flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <UploadCloud className="w-4 h-4 text-primary shrink-0" />
              <span>
                {isArabic
                  ? 'إرفاق كراسة المواصفات أو جدول الكميات (BOQ / PDF / DWG)'
                  : 'Attach Project Specs, Drawings, or BOQ (PDF / Excel / DWG)'}
              </span>
            </span>
            <span className="text-[11px] font-label-technical text-tertiary">
              <span>{isArabic ? 'اختياري • حتى 25MB' : 'Optional • Max 25MB'}</span>
            </span>
          </label>

          {/* Hidden Native File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,.doc,.docx,.xls,.xlsx,.zip,.dwg,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="hidden"
            id="contact-quote-document-input"
          />

          {/* Selected File State Card */}
          {attachedFile && (
            <div className="p-3 rounded-xl bg-surface-container border border-primary/40 flex items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-primary/15 text-primary flex items-center justify-center shrink-0 border border-primary/25">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-headline-sm text-xs sm:text-sm font-bold text-on-surface truncate">
                    <span>{attachedFile.name}</span>
                  </p>
                  <div className="font-label-technical text-[11px] text-tertiary flex items-center gap-1.5" translate="no">
                    <span>{formatFileSize(attachedFile.size)}</span>
                    <span>•</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                      {isArabic ? 'جاهز للإرسال' : 'Ready to upload'}
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRemoveFile}
                className="p-1.5 rounded-lg text-tertiary hover:text-rose-600 hover:bg-rose-500/10 transition-colors shrink-0 cursor-pointer"
                title={isArabic ? 'حذف المرفق' : 'Remove attachment'}
                aria-label="Remove attachment"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Dropzone Area */}
          {!attachedFile && (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-4 sm:p-5 text-center cursor-pointer transition-all ${
                isDragging
                  ? 'border-primary bg-primary/10 scale-[1.01]'
                  : 'border-surface-container-high/90 hover:border-primary/60 bg-surface-container-lowest/70 hover:bg-surface-container-lowest'
              }`}
            >
              <div className="flex flex-col items-center justify-center gap-2">
                <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary border border-surface-container-high">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <div className="space-y-0.5">
                  <p className="font-body-sm text-xs sm:text-sm font-semibold text-on-surface">
                    <span>{isArabic ? 'اضغط لاختيار ملف من جهازك أو اسحبه وأفلته هنا' : 'Click to browse or drag and drop your project file here'}</span>
                  </p>
                  <p className="font-label-technical text-[11px] text-tertiary">
                    <span>{isArabic ? 'يدعم ملفات: PDF, Excel, Word, DWG, ZIP (بحد أقصى 25 ميجابايت)' : 'Supports: PDF, Excel, Word, DWG, ZIP (up to 25 MB)'}</span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Validation Error */}
          {fileError && (
            <p className="text-xs text-primary font-medium flex items-center gap-1 pt-1">
              <span className="material-symbols-outlined text-sm">error</span>
              <span>{fileError}</span>
            </p>
          )}
        </div>

        {/* Submission Error Banner */}
        {submitError && (
          <div className="p-3 rounded-xl bg-primary/10 border border-primary/30 text-primary text-xs flex items-center gap-2 animate-in fade-in">
            <span className="material-symbols-outlined text-base shrink-0">warning</span>
            <span>{submitError}</span>
          </div>
        )}

        {/* Submit Button & Security Guarantee */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-primary-container text-white font-body-md text-sm font-bold shadow-[0_4px_18px_rgba(229,25,36,0.3)] hover:bg-inverse-primary hover:shadow-[0_6px_22px_rgba(229,25,36,0.4)] transition-all cursor-pointer disabled:opacity-75 disabled:cursor-wait active:scale-[0.98]"
          >
            {isSubmitting ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{isArabic ? 'جاري توثيق وإرسال الطلب...' : 'Encrypting & Submitting...'}</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">send</span>
                <span>{submitButtonText}</span>
                {isArabic ? (
                  <ArrowLeft className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </span>
            )}
          </button>

          <div className="inline-flex items-center justify-center sm:justify-start gap-1.5 text-[11px] font-label-technical text-tertiary">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              {isArabic
                ? 'بياناتك مشفرة ومحمية • استجابة خلال 24 ساعة عمل'
                : 'Encrypted & Confidential • Response within 24h'}
            </span>
          </div>
        </div>
      </form>
    </div>
  );
}

function ContactFormSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="h-12 bg-surface-container rounded-xl" />
        <div className="h-12 bg-surface-container rounded-xl" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="h-12 bg-surface-container rounded-xl" />
        <div className="h-12 bg-surface-container rounded-xl" />
      </div>
      <div className="h-24 bg-surface-container rounded-xl" />
      <div className="h-16 bg-surface-container rounded-xl" />
      <div className="h-12 w-48 bg-surface-container rounded-full" />
    </div>
  );
}

export default function ContactForm() {
  return (
    <div
      suppressHydrationWarning
      data-gramm="false"
      data-gramm_editor="false"
      data-enable-grammarly="false"
    >
      <Suspense fallback={<ContactFormSkeleton />}>
        <ContactFormInner />
      </Suspense>
    </div>
  );
}