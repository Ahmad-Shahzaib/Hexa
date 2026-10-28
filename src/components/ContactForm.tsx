'use client';

import React, { useState, useRef, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { submitContactInquiry } from '@/redux/pages/contact';
import { Loader2 } from 'lucide-react';

function ContactFormInner() {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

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
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // File Upload State
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Initial mapped project type
  const mapInitialSector = (sec: string) => {
    const s = sec.toLowerCase();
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
  }, [searchParams]);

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
    ? formConfigSec?.meta?.input_fields?.phone?.label_ar || 'رقم الجوال'
    : formConfigSec?.meta?.input_fields?.phone?.label_en || 'Phone Number';
  const emailLabel = isArabic
    ? formConfigSec?.meta?.input_fields?.email?.label_ar || 'البريد الإلكتروني المهني'
    : formConfigSec?.meta?.input_fields?.email?.label_en || 'Work Email';
  const projectTypeLabel = isArabic
    ? formConfigSec?.meta?.input_fields?.project_type?.label_ar || 'نوع المشروع'
    : formConfigSec?.meta?.input_fields?.project_type?.label_en || 'Project Sector';
  const messageLabel = isArabic
    ? formConfigSec?.meta?.input_fields?.message?.label_ar || 'المواصفات والمتطلبات المطلوبة'
    : formConfigSec?.meta?.input_fields?.message?.label_en || 'Specifications & Requirements';
  const submitButtonText = isArabic
    ? formConfigSec?.meta?.submit_button?.label_ar || 'إرسال طلب الاستشارة والتسعيرة'
    : formConfigSec?.meta?.submit_button?.label_en || 'Submit Consultation Request';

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

      await dispatch(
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

      // Reset all form inputs to empty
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

      // Clean URL query parameters so linked product is unlinked cleanly
      try {
        if (typeof window !== 'undefined' && window.location.search) {
          window.history.replaceState({}, '', window.location.pathname);
        }
      } catch {}

      // Trigger success confirmation banner
      setSubmitted(true);
    } catch (err: any) {
      console.warn('Quote submission notice:', err);
      setSubmitError(
        isArabic
          ? 'حدث خطأ أثناء إرسال الطلب. يرجى التحقق من الاتصال والمحاولة مجدداً.'
          : 'An error occurred while submitting your request. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      translate="no"
      suppressHydrationWarning
      data-gramm="false"
      data-gramm_editor="false"
      data-enable-grammarly="false"
      autoComplete="off"
      className="space-y-4 notranslate"
    >
      {/* Success Notification Banner */}
      {submitted && (
        <div className="p-4 sm:p-5 rounded-2xl bg-emerald-500/10 dark:bg-emerald-950/30 border border-emerald-500/30 flex items-start justify-between gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
              <span className="material-symbols-outlined text-2xl">check_circle</span>
            </div>
            <div className="space-y-1">
              <h4 className="font-headline-sm text-sm sm:text-base font-bold text-emerald-800 dark:text-emerald-200">
                <span>{isArabic ? 'تم استلام طلبكم بنجاح!' : 'Your Request Has Been Submitted Successfully!'}</span>
              </h4>
              <p className="font-body-sm text-xs sm:text-sm text-emerald-700/90 dark:text-emerald-300/80 leading-relaxed">
                <span>
                  {isArabic
                    ? 'تم إرسال البيانات وتفريغ النموذج. سيتواصل معكم مهندس مختص من HEX خلال 24 ساعة لتقديم عروض الأسعار والدراسة الهندسية المعتمدة.'
                    : 'The form has been cleared. A specialized HEX MEP engineer will contact you within 24 hours with certified project calculations and official quotation.'}
                </span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="p-1 rounded-lg text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/15 transition-colors shrink-0 cursor-pointer"
            aria-label="Dismiss"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>
      )}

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
          <label className="font-body-sm text-xs sm:text-sm font-semibold text-on-surface flex items-center gap-1">
            <span>{nameLabel}</span>
            <span className="text-primary">*</span>
          </label>
          <input
            required
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder={isArabic ? 'محمد القحطاني أو اسم المكتب / المقاول' : 'Eng. John Doe / Construction Co.'}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface font-body-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 border border-surface-container-high transition-all"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="font-body-sm text-xs sm:text-sm font-semibold text-on-surface flex items-center gap-1">
            <span>{phoneLabel}</span>
            <span className="text-primary">*</span>
          </label>
          <input
            required
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder={isArabic ? '05xxxxxxxx' : '+966 5x xxx xxxx'}
            className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface font-body-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 border border-surface-container-high transition-all"
          />
        </div>
      </div>

      {/* Email and Project Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="font-body-sm text-xs sm:text-sm font-semibold text-on-surface flex items-center gap-1">
            <span>{emailLabel}</span>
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
          <label className="font-body-sm text-xs sm:text-sm font-semibold text-on-surface flex items-center gap-1">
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
        <label className="font-body-sm text-xs sm:text-sm font-semibold text-on-surface flex items-center gap-1">
          <span>{messageLabel}</span>
        </label>
        <textarea
          rows={3}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder={
            isArabic
              ? 'يرجى كتابة تفاصيل المشروع أو الأحمال الهندسية المطلوبة (CFM، أبعاد المساحات، نوع الأجهزة المطلوبة)...'
              : 'Provide project details, required equipment capacity (CFM, space dimensions, specific system models)...'
          }
          className="w-full px-3.5 py-2.5 rounded-xl bg-surface-container-lowest text-on-surface font-body-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 border border-surface-container-high transition-all leading-relaxed"
        />
      </div>

      {/* ========================================================================= */}
      {/* DOCUMENT / BOQ / SPECIFICATION UPLOAD FIELD (FRONTEND & BACKEND SYNCED) */}
      {/* ========================================================================= */}
      <div className="space-y-2 pt-1">
        <label className="font-body-sm text-xs sm:text-sm font-semibold text-on-surface flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary text-[18px]">upload_file</span>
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
          id="quote-document-input"
        />

        {/* Selected File State Card */}
        {attachedFile && (
          <div className="p-3 rounded-xl bg-surface-container border border-primary/40 flex items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-lg bg-primary/15 text-primary flex items-center justify-center shrink-0 border border-primary/25">
                <span className="material-symbols-outlined text-xl">
                  {attachedFile.name.endsWith('.pdf')
                    ? 'picture_as_pdf'
                    : attachedFile.name.endsWith('.dwg')
                    ? 'architecture'
                    : attachedFile.name.endsWith('.zip')
                    ? 'folder_zip'
                    : attachedFile.name.match(/\.(xls|xlsx)$/i)
                    ? 'table_view'
                    : 'description'}
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-headline-sm text-xs sm:text-sm font-bold text-on-surface truncate">
                  <span>{attachedFile.name}</span>
                </p>
                <div className="font-label-technical text-[11px] text-tertiary flex items-center gap-1.5" translate="no">
                  <span>{formatFileSize(attachedFile.size)}</span>
                  <span>•</span>
                  <span>{isArabic ? 'جاهز للإرسال' : 'Ready to upload'}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRemoveFile}
              className="p-1.5 rounded-lg text-tertiary hover:text-primary hover:bg-primary/10 transition-colors shrink-0 cursor-pointer"
              title={isArabic ? 'حذف المرفق' : 'Remove attachment'}
              aria-label="Remove attachment"
            >
              <span className="material-symbols-outlined text-[18px]">delete</span>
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
                <span className="material-symbols-outlined text-2xl">cloud_upload</span>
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
        <div className="p-3 rounded-xl bg-primary/10 border border-primary/30 text-primary text-xs flex items-center gap-2">
          <span className="material-symbols-outlined text-base shrink-0">warning</span>
          <span>{submitError}</span>
        </div>
      )}

      {/* Submit Button */}
      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-primary-container text-white font-body-md text-sm font-bold shadow-[0_4px_18px_rgba(229,25,36,0.3)] hover:bg-inverse-primary transition-all cursor-pointer disabled:opacity-75 disabled:cursor-wait active:scale-[0.98]"
        >
          {isSubmitting ? (
            <span className="inline-flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{isArabic ? 'جاري رفع الملف وإرسال الطلب...' : 'Uploading & Submitting...'}</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">send</span>
              <span>{submitButtonText}</span>
              <span className="material-symbols-outlined text-[18px]">
                {isArabic ? 'arrow_backward' : 'arrow_forward'}
              </span>
            </span>
          )}
        </button>

        <p className="text-[11px] font-label-technical text-tertiary text-center sm:text-start">
          <span>
            {isArabic
              ? 'مشفّر ومحمي • استجابة مهندسي المشاريع خلال 24 ساعة'
              : 'Encrypted & Confidential • Project engineer response within 24h'}
          </span>
        </p>
      </div>
    </form>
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
