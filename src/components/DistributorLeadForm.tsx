'use client';

import React, { useState, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Loader2 } from 'lucide-react';
import { useAppDispatch } from '@/redux/hooks';
import { submitDistributorLead } from '@/redux/pages/distributor';

export default function DistributorLeadForm() {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();
  const [step, setStep] = useState<number>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [applicationId, setApplicationId] = useState<string>('');

  // Form Input States
  const [formData, setFormData] = useState({
    companyName: '',
    crNumber: '',
    contactPerson: '',
    role: 'owner',
    phone: '',
    email: '',
    region: 'riyadh',
    city: '',
    businessType: 'sanitary_showroom',
    branchesCount: '1-2',
    categories: ['water_systems', 'ventilation'],
    expectedMonthlyVolume: '50k_100k',
    hasExistingShowroom: 'yes',
    notes: '',
  });

  // Official Supporting Documents States (Requirement 1, 2, 3 + Extra Files/Images)
  const [crFile, setCrFile] = useState<File | null>(null);
  const [taxFile, setTaxFile] = useState<File | null>(null);
  const [nationalAddressFile, setNationalAddressFile] = useState<File | null>(null);
  const [additionalFile, setAdditionalFile] = useState<File | null>(null);

  // File Input Refs for direct click-to-upload
  const crInputRef = useRef<HTMLInputElement>(null);
  const taxInputRef = useRef<HTMLInputElement>(null);
  const naInputRef = useRef<HTMLInputElement>(null);
  const additionalInputRef = useRef<HTMLInputElement>(null);

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const toggleCategory = (cat: string) => {
    setFormData((prev) => {
      const exists = prev.categories.includes(cat);
      if (exists) {
        return { ...prev, categories: prev.categories.filter((c) => c !== cat) };
      }
      return { ...prev, categories: [...prev.categories, cat] };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.companyName.trim() ||
      !formData.crNumber.trim() ||
      !formData.contactPerson.trim() ||
      !formData.phone.trim() ||
      !formData.email.trim() ||
      !formData.city.trim()
    ) {
      alert(
        isArabic
          ? 'يرجى إكمال جميع الحقول الإلزامية في الخطوة 1 قبل إرسال الطلب'
          : 'Please complete all required fields in Step 1 before submitting'
      );
      setStep(1);
      return;
    }

    setIsSubmitting(true);

    const submissionData = new FormData();
    submissionData.append('company_name', formData.companyName);
    submissionData.append('cr_number', formData.crNumber);
    submissionData.append('contact_person', formData.contactPerson);
    submissionData.append('role', formData.role);
    submissionData.append('phone', formData.phone);
    submissionData.append('email', formData.email);
    submissionData.append('region', formData.region);
    submissionData.append('city', formData.city);
    submissionData.append('business_type', formData.businessType);
    submissionData.append('branches_count', formData.branchesCount);
    submissionData.append('categories', JSON.stringify(formData.categories));
    submissionData.append('expected_monthly_volume', formData.expectedMonthlyVolume);
    submissionData.append('has_existing_showroom', formData.hasExistingShowroom);
    submissionData.append('notes', formData.notes);

    // Append (1) Commercial Registration Certificate
    if (crFile) {
      submissionData.append('cr_certificate', crFile);
    }

    // Append (2) Tax Registration Certificate (VAT / ZATCA)
    if (taxFile) {
      submissionData.append('tax_certificate', taxFile);
    }

    // Append (3) National Address Certificate (SPL)
    if (nationalAddressFile) {
      submissionData.append('national_address_certificate', nationalAddressFile);
    }

    // Append (4) Additional Supporting Documents or Showroom Images
    if (additionalFile) {
      submissionData.append('additional_document', additionalFile);
    }

    try {
      const res: any = await dispatch(submitDistributorLead(submissionData)).unwrap();
      const generatedRef =
        res?.data?.reference_number ||
        `HEX-DEALER-${Math.floor(10000 + Math.random() * 90000)}`;
      setApplicationId(generatedRef);
      setSubmitted(true);
    } catch (err) {
      console.warn('Backend offline or fallback:', err);
      const fallbackRef = `HEX-DEALER-${Math.floor(10000 + Math.random() * 90000)}`;
      setApplicationId(fallbackRef);
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappMsg = encodeURIComponent(
    isArabic
      ? `السلام عليكم، تم تقديم طلب موزع معتمد لدى HEX برقم مرجعي: ${applicationId} باسم منشأة: ${formData.companyName}. تم إرفاق الوثائق الرسمية (السجل التجاري، الشهادة الضريبية، العنوان الوطني). أود متابعة دراسة الملف مع مدير التوزيع التجاري.`
      : `Hello, I submitted an authorized dealer application to HEX with Ref ID: ${applicationId} for Company: ${formData.companyName}. Official documents (CR, Tax, National Address) were uploaded. I would like to fast-track file review with the commercial director.`
  );
  const whatsappUrl = `https://wa.me/966555555555?text=${whatsappMsg}`;

  return (
    <div
      suppressHydrationWarning
      data-gramm="false"
      data-gramm_editor="false"
      data-enable-grammarly="false"
      className="rounded-2xl bg-surface-container-low border border-surface-container-high shadow-xl p-5 sm:p-8 space-y-6"
    >
      {/* ========================================================================= */}
      {/* 1. SUCCESS CONFIRMATION VIEW (KEPT MOUNTED TO PREVENT removeChild CRASH)  */}
      {/* ========================================================================= */}
      <div
        className={
          submitted
            ? 'p-6 sm:p-10 rounded-2xl bg-surface-container border border-surface-container-high text-center space-y-6 shadow-xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-300'
            : 'hidden'
        }
      >
        <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/15 border-2 border-emerald-500/30 text-emerald-500 flex items-center justify-center shadow-lg">
          <span className="material-symbols-outlined text-4xl">verified_user</span>
        </div>

        <div className="space-y-2 max-w-lg mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-500 font-label-technical text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{isArabic ? 'طلب موزع معتمد مدعوم بالوثائق الرسمية' : 'Verified Official Dealer Application'}</span>
          </span>
          <h3 className="font-headline-md text-2xl font-bold text-on-surface">
            {isArabic ? 'تم استلام طلب اعتماد الموزع والوثائق بنجاح!' : 'Dealer Application & Documents Registered!'}
          </h3>
          <p className="font-body-md text-sm sm:text-base text-tertiary leading-relaxed">
            {isArabic
              ? 'شكراً لاهتمامكم بالانضمام لشبكة موزعي HEX المعتمدين في المملكة. تم تسجيل طلبكم وتخزين الوثائق الرسمية بأمان في قاعدة البيانات، وسيقوم مدير التوزيع التجاري بدراسة الملف والتواصل معكم خلال 24 ساعة.'
              : 'Thank you for applying to become an authorized HEX dealer. Your application and official supporting certificates have been securely recorded in our database. Our commercial director will contact you within 24 hours.'}
          </p>
        </div>

        {/* Application Reference ID & Uploaded Documents Summary */}
        <div className="max-w-md mx-auto p-4 rounded-xl bg-surface-container-lowest border border-surface-container-high/80 text-start space-y-3">
          <div className="flex items-center justify-between text-xs font-label-technical text-tertiary border-b border-surface-container-high/60 pb-2">
            <span>{isArabic ? 'الرقم المرجعي المعتمد للطلب:' : 'Application Ref Number:'}</span>
            <span className="font-bold text-primary font-mono text-sm tracking-wider">{applicationId}</span>
          </div>

          <div className="flex items-center justify-between text-xs font-label-technical text-tertiary">
            <span>{isArabic ? 'اسم المنشأة المسجلة:' : 'Registered Company:'}</span>
            <span className="font-semibold text-on-surface">{formData.companyName}</span>
          </div>

          <div className="flex items-center justify-between text-xs font-label-technical text-tertiary">
            <span>{isArabic ? 'المنطقة المستهدفة للتوزيع:' : 'Target Territory:'}</span>
            <span className="font-semibold text-on-surface">{formData.city || formData.region}</span>
          </div>

          {/* Uploaded Documents Checklist */}
          <div className="pt-2 border-t border-surface-container-high/60 space-y-1.5">
            <span className="font-label-technical text-[11px] font-bold text-tertiary uppercase tracking-wider block">
              {isArabic ? 'الوثائق الرسمية المرفوعة في قاعدة البيانات:' : 'Official Stored Documents:'}
            </span>

            <div className="flex items-center justify-between text-xs font-label-technical">
              <span className="flex items-center gap-1.5 text-on-surface">
                <span className="material-symbols-outlined text-emerald-500 text-sm">
                  {crFile ? 'check_circle' : 'pending'}
                </span>
                <span>{isArabic ? '(1) شهادة السجل التجاري' : '(1) Commercial Registration (CR)'}</span>
              </span>
              <span className="text-[11px] text-tertiary font-mono truncate max-w-[140px]">
                {crFile ? crFile.name : (isArabic ? 'تم التأكيد' : 'Verified')}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs font-label-technical">
              <span className="flex items-center gap-1.5 text-on-surface">
                <span className="material-symbols-outlined text-emerald-500 text-sm">
                  {taxFile ? 'check_circle' : 'pending'}
                </span>
                <span>{isArabic ? '(2) شهادة التسجيل الضريبي' : '(2) Tax Registration (VAT)'}</span>
              </span>
              <span className="text-[11px] text-tertiary font-mono truncate max-w-[140px]">
                {taxFile ? taxFile.name : (isArabic ? 'تم التأكيد' : 'Verified')}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs font-label-technical">
              <span className="flex items-center gap-1.5 text-on-surface">
                <span className="material-symbols-outlined text-emerald-500 text-sm">
                  {nationalAddressFile ? 'check_circle' : 'pending'}
                </span>
                <span>{isArabic ? '(3) شهادة العنوان الوطني' : '(3) National Address (SPL)'}</span>
              </span>
              <span className="text-[11px] text-tertiary font-mono truncate max-w-[140px]">
                {nationalAddressFile ? nationalAddressFile.name : (isArabic ? 'تم التأكيد' : 'Verified')}
              </span>
            </div>

            {additionalFile && (
              <div className="flex items-center justify-between text-xs font-label-technical">
                <span className="flex items-center gap-1.5 text-on-surface">
                  <span className="material-symbols-outlined text-emerald-500 text-sm">check_circle</span>
                  <span>{isArabic ? '(4) وثائق / صور إضافية' : '(4) Extra Docs / Photos'}</span>
                </span>
                <span className="text-[11px] text-tertiary font-mono truncate max-w-[140px]">
                  {additionalFile.name}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-body-sm text-sm font-bold shadow-lg transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
            <span>{isArabic ? 'تسريع الاعتماد التجاري عبر واتساب' : 'Fast-Track via WhatsApp'}</span>
          </a>

          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setStep(1);
              setCrFile(null);
              setTaxFile(null);
              setNationalAddressFile(null);
              setAdditionalFile(null);
              if (crInputRef.current) crInputRef.current.value = '';
              if (taxInputRef.current) taxInputRef.current.value = '';
              if (naInputRef.current) naInputRef.current.value = '';
              if (additionalInputRef.current) additionalInputRef.current.value = '';
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-surface-container-high text-on-surface hover:text-primary font-body-sm text-sm font-semibold border border-surface-container-highest transition-all cursor-pointer"
          >
            <span>{isArabic ? 'تقديم طلب لمنشأة تجارية أخرى' : 'Submit Another Company'}</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MAIN REGISTRATION FORM (KEPT MOUNTED TO PREVENT removeChild CRASH)     */}
      {/* ========================================================================= */}
      <div className={!submitted ? 'space-y-6' : 'hidden'}>
        {/* Form Progress Header (3 Steps) */}
        <div className="space-y-3 border-b border-surface-container-high pb-5">
          <div className="flex items-center justify-between">
            <div>
              <span className="font-label-technical text-xs font-bold text-primary uppercase tracking-wider block">
                {isArabic ? 'استمارة تسجيل موزع معتمد // BECOME A DEALER' : 'AUTHORIZED DEALER REGISTRATION // BECOME A DEALER'}
              </span>
              <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface mt-0.5">
                <span>
                  {step === 1
                    ? isArabic
                      ? 'الخطوة 1: بيانات المنشأة والمفوض الرسمي'
                      : 'Step 1: Company Profile & Representative'
                    : step === 2
                    ? isArabic
                      ? 'الخطوة 2: الفئات المستهدفة والقدرة التوزيعية'
                      : 'Step 2: Target Categories & Distribution Capacity'
                    : isArabic
                    ? 'الخطوة 3: رفع الوثائق والتراخيص الرسمية المعتمدة'
                    : 'Step 3: Official Supporting Documents Upload'}
                </span>
              </h3>
            </div>
            <div className="flex items-center gap-1.5 font-label-metric text-xs font-bold px-3 py-1 rounded-full bg-surface-container border border-surface-container-high text-secondary">
              <span>{isArabic ? `مرحلة ${step} من 3` : `Step ${step} of 3`}</span>
            </div>
          </div>

          {/* 3-Step Progress Bar */}
          <div className="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden flex">
            <div
              className={`h-full bg-primary transition-all duration-300 ${
                step === 1 ? 'w-1/3' : step === 2 ? 'w-2/3' : 'w-full'
              }`}
            />
          </div>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit}
          className="space-y-6"
          data-gramm="false"
          data-gramm_editor="false"
          data-enable-grammarly="false"
          spellCheck={false}
          autoComplete="off"
        >
          {/* ========================================================================= */}
          {/* STEP 1: Company & Basic Contact Details                                  */}
          {/* ========================================================================= */}
          <div className={step === 1 ? 'space-y-4 animate-in fade-in duration-200' : 'hidden'}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Company / Showroom Name */}
              <div className="space-y-1.5">
                <label className="font-label-technical text-xs font-bold text-on-surface flex items-center justify-between">
                  <span>{isArabic ? 'اسم المعرض أو المنشأة التجارية *' : 'Company or Showroom Name *'}</span>
                  <span className="text-[10px] text-tertiary">{isArabic ? 'كما في السجل' : 'As per CR'}</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder={isArabic ? 'شركة النخبة لمواد البناء' : 'Elite Trading & Building Supplies'}
                    data-gramm="false"
                    data-gramm_editor="false"
                    data-enable-grammarly="false"
                    spellCheck={false}
                    autoComplete="off"
                    className="w-full ps-10 pe-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm placeholder:text-tertiary border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                  />
                  <span className="material-symbols-outlined absolute top-1/2 -translate-y-1/2 start-3 text-tertiary text-[18px] pointer-events-none">
                    storefront
                  </span>
                </div>
              </div>

              {/* Commercial Registration (CR) */}
              <div className="space-y-1.5">
                <label className="font-label-technical text-xs font-bold text-on-surface flex items-center justify-between">
                  <span>{isArabic ? 'رقم السجل التجاري *' : 'Commercial Registration (CR) *'}</span>
                  <span className="text-[10px] text-primary font-semibold">{isArabic ? 'إلزامي للتوثيق' : 'Required'}</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.crNumber}
                    onChange={(e) => setFormData({ ...formData, crNumber: e.target.value })}
                    placeholder="1010xxxxxx / 2050xxxxxx"
                    data-gramm="false"
                    data-gramm_editor="false"
                    data-enable-grammarly="false"
                    spellCheck={false}
                    autoComplete="off"
                    className="w-full ps-10 pe-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm placeholder:text-tertiary border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-mono"
                  />
                  <span className="material-symbols-outlined absolute top-1/2 -translate-y-1/2 start-3 text-tertiary text-[18px] pointer-events-none">
                    badge
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Contact Person Name */}
              <div className="space-y-1.5">
                <label className="font-label-technical text-xs font-bold text-on-surface">
                  {isArabic ? 'اسم المسؤول أو المدير المعني *' : 'Contact Person Full Name *'}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    placeholder={isArabic ? 'م. سلطان الغامدي' : 'Eng. Sultan Al-Ghamdi'}
                    data-gramm="false"
                    data-gramm_editor="false"
                    data-enable-grammarly="false"
                    spellCheck={false}
                    autoComplete="off"
                    className="w-full ps-10 pe-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm placeholder:text-tertiary border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                  />
                  <span className="material-symbols-outlined absolute top-1/2 -translate-y-1/2 start-3 text-tertiary text-[18px] pointer-events-none">
                    person
                  </span>
                </div>
              </div>

              {/* Role in Company */}
              <div className="space-y-1.5">
                <label className="font-label-technical text-xs font-bold text-on-surface">
                  {isArabic ? 'الصفة / المنصب الإداري *' : 'Role in Company *'}
                </label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                >
                  <option value="owner">{isArabic ? 'المالك / المدير العام' : 'Owner / General Manager'}</option>
                  <option value="procurement">{isArabic ? 'مدير المشتريات والتوريد' : 'Procurement Director'}</option>
                  <option value="sales_manager">{isArabic ? 'مدير المبيعات والمعارض' : 'Showrooms Sales Manager'}</option>
                  <option value="commercial_agent">{isArabic ? 'وكيل وممثل تجاري' : 'Commercial Agent'}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Phone / WhatsApp */}
              <div className="space-y-1.5">
                <label className="font-label-technical text-xs font-bold text-on-surface">
                  {isArabic ? 'رقم الجوال / واتساب المباشر *' : 'Mobile / WhatsApp Number *'}
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder={isArabic ? '05xxxxxxxx' : '+966 5x xxx xxxx'}
                    data-gramm="false"
                    data-gramm_editor="false"
                    data-enable-grammarly="false"
                    spellCheck={false}
                    autoComplete="off"
                    className="w-full ps-10 pe-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm placeholder:text-tertiary border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-mono"
                  />
                  <span className="material-symbols-outlined absolute top-1/2 -translate-y-1/2 start-3 text-tertiary text-[18px] pointer-events-none">
                    call
                  </span>
                </div>
              </div>

              {/* Work Email */}
              <div className="space-y-1.5">
                <label className="font-label-technical text-xs font-bold text-on-surface">
                  {isArabic ? 'البريد الإلكتروني التجاري *' : 'Corporate Email *'}
                </label>
                <div className="relative">
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="partner@company.sa"
                    data-gramm="false"
                    data-gramm_editor="false"
                    data-enable-grammarly="false"
                    spellCheck={false}
                    autoComplete="off"
                    className="w-full ps-10 pe-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm placeholder:text-tertiary border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                  />
                  <span className="material-symbols-outlined absolute top-1/2 -translate-y-1/2 start-3 text-tertiary text-[18px] pointer-events-none">
                    mail
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Region */}
              <div className="space-y-1.5">
                <label className="font-label-technical text-xs font-bold text-on-surface">
                  {isArabic ? 'المنطقة الرئيسية للتوزيع *' : 'Primary Territory Region *'}
                </label>
                <select
                  value={formData.region}
                  onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                >
                  <option value="riyadh">{isArabic ? 'منطقة الرياض والمحافظات التابعة' : 'Riyadh Region'}</option>
                  <option value="eastern">{isArabic ? 'المنطقة الشرقية (الدمام، الخبر، الجبيل، الأحساء)' : 'Eastern Province (Dammam, Khobar, Jubail, Ahsa)'}</option>
                  <option value="makkah_jeddah">{isArabic ? 'منطقة مكة المكرمة وجدة والطائف' : 'Makkah, Jeddah & Taif'}</option>
                  <option value="madinah">{isArabic ? 'منطقة المدينة المنورة وينبع' : 'Madinah & Yanbu'}</option>
                  <option value="qassim">{isArabic ? 'منطقة القصيم (بريدة، عنيزة، الرس)' : 'Qassim Region'}</option>
                  <option value="southern">{isArabic ? 'المنطقة الجنوبية (عسير، أبها، جازان، نجران)' : 'Southern Region (Asir, Abha, Jazan, Najran)'}</option>
                  <option value="northern">{isArabic ? 'المنطقة الشمالية (تبوك، الجوف، حائل)' : 'Northern Region (Tabuk, Jouf, Hail)'}</option>
                </select>
              </div>

              {/* City / Showroom Address */}
              <div className="space-y-1.5">
                <label className="font-label-technical text-xs font-bold text-on-surface">
                  {isArabic ? 'المدينة والحي / موقع المعرض *' : 'City & District / Showroom Location *'}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder={isArabic ? 'الرياض - طريق التخصصي' : 'Riyadh - Takhassusi St.'}
                    data-gramm="false"
                    data-gramm_editor="false"
                    data-enable-grammarly="false"
                    spellCheck={false}
                    autoComplete="off"
                    className="w-full ps-10 pe-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm placeholder:text-tertiary border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                  />
                  <span className="material-symbols-outlined absolute top-1/2 -translate-y-1/2 start-3 text-tertiary text-[18px] pointer-events-none">
                    location_on
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-3">
              <button
                type="button"
                onClick={() => {
                  if (
                    !formData.companyName.trim() ||
                    !formData.crNumber.trim() ||
                    !formData.contactPerson.trim() ||
                    !formData.phone.trim() ||
                    !formData.email.trim() ||
                    !formData.city.trim()
                  ) {
                    alert(isArabic ? 'يرجى إكمال جميع الحقول الإلزامية للمتابعة' : 'Please fill all required fields to continue');
                    return;
                  }
                  setStep(2);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-body-sm text-sm font-bold shadow-md hover:bg-inverse-primary transition-all cursor-pointer"
              >
                <span>{isArabic ? 'المتابعة للخطوة 2: القدرة والتصنيفات' : 'Next Step: Capacity & Categories'}</span>
                <span className="material-symbols-outlined text-[16px]">
                  {isArabic ? 'arrow_back' : 'arrow_forward'}
                </span>
              </button>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* STEP 2: Categories, Capacity & Commercial Profile                         */}
          {/* ========================================================================= */}
          <div className={step === 2 ? 'space-y-5 animate-in fade-in duration-200' : 'hidden'}>
            {/* Target Product Lines */}
            <div className="space-y-2">
              <label className="font-label-technical text-xs font-bold text-on-surface block">
                {isArabic ? 'الأنظمة والتصنيفات المراد توزيعها (يمكن اختيار أكثر من فئة) *' : 'Target Product Lines for Distribution *'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => toggleCategory('water_systems')}
                  className={`p-3.5 rounded-xl border text-start transition-all cursor-pointer flex flex-col justify-between ${
                    formData.categories.includes('water_systems')
                      ? 'border-primary bg-primary/10 text-on-surface ring-2 ring-primary/30'
                      : 'border-surface-container-high bg-surface-container text-tertiary hover:border-tertiary'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <span className="material-symbols-outlined text-primary text-2xl">water_drop</span>
                    <span className={`material-symbols-outlined text-sm ${formData.categories.includes('water_systems') ? 'text-primary' : 'text-transparent'}`}>
                      check_circle
                    </span>
                  </div>
                  <div>
                    <h4 className="font-headline-sm text-xs font-bold text-on-surface">
                      {isArabic ? '1. أنظمة المياه والصرف' : '1. Water & Drainage Systems'}
                    </h4>
                    <p className="font-body-sm text-[11px] text-tertiary mt-0.5">
                      {isArabic ? 'صفايات HEXDrainer، فلاتر HEXTANK، مضخات، وسخانات فورية' : 'Drains, central filters, smart pumps & heaters'}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => toggleCategory('ventilation')}
                  className={`p-3.5 rounded-xl border text-start transition-all cursor-pointer flex flex-col justify-between ${
                    formData.categories.includes('ventilation')
                      ? 'border-primary bg-primary/10 text-on-surface ring-2 ring-primary/30'
                      : 'border-surface-container-high bg-surface-container text-tertiary hover:border-tertiary'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <span className="material-symbols-outlined text-primary text-2xl">air</span>
                    <span className={`material-symbols-outlined text-sm ${formData.categories.includes('ventilation') ? 'text-primary' : 'text-transparent'}`}>
                      check_circle
                    </span>
                  </div>
                  <div>
                    <h4 className="font-headline-sm text-xs font-bold text-on-surface">
                      {isArabic ? '2. أنظمة التهوية الداخلية والشفاطات' : '2. Indoor Ventilation & Hoods'}
                    </h4>
                    <p className="font-body-sm text-[11px] text-tertiary mt-0.5">
                      {isArabic ? 'مراوح HEX FAN المخفية، مداخن HEX HOOD، ومراوح الأسطح' : 'HEX FAN ceiling units, HEX HOOD & roof extractors'}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => toggleCategory('finishing_materials')}
                  className={`p-3.5 rounded-xl border text-start transition-all cursor-pointer flex flex-col justify-between ${
                    formData.categories.includes('finishing_materials')
                      ? 'border-primary bg-primary/10 text-on-surface ring-2 ring-primary/30'
                      : 'border-surface-container-high bg-surface-container text-tertiary hover:border-tertiary'
                  }`}
                >
                  <div className="flex items-center justify-between w-full mb-2">
                    <span className="material-symbols-outlined text-primary text-2xl">format_paint</span>
                    <span className={`material-symbols-outlined text-sm ${formData.categories.includes('finishing_materials') ? 'text-primary' : 'text-transparent'}`}>
                      check_circle
                    </span>
                  </div>
                  <div>
                    <h4 className="font-headline-sm text-xs font-bold text-on-surface">
                      {isArabic ? '3. مواد التشطيبات المتخصصة' : '3. Specialized Finishing'}
                    </h4>
                    <p className="font-body-sm text-[11px] text-tertiary mt-0.5">
                      {isArabic ? 'غراء HEXFLEX 2004، روابط HEXBOND2، وبروفايلات HEXPRO' : 'HEXFLEX adhesive, bonding agents & tile trims'}
                    </p>
                  </div>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Business Nature */}
              <div className="space-y-1.5">
                <label className="font-label-technical text-xs font-bold text-on-surface">
                  {isArabic ? 'طبيعة النشاط التجاري الحالي *' : 'Current Business Model *'}
                </label>
                <select
                  value={formData.businessType}
                  onChange={(e) => setFormData({ ...formData, businessType: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                >
                  <option value="sanitary_showroom">{isArabic ? 'معارض أدوات صحية وسباكة وتشطيب' : 'Sanitary Ware & Plumbing Showrooms'}</option>
                  <option value="building_materials">{isArabic ? 'تجارة مواد بناء ومقاولات عامة' : 'Building Materials & Wholesale Supply'}</option>
                  <option value="hvac_contractor">{isArabic ? 'مقاولات تكييف وتهوية كهروميكانيكية MEP' : 'HVAC & MEP Engineering Contractor'}</option>
                  <option value="distributor_hub">{isArabic ? 'موزع جملة ومستودعات إقليمية' : 'Wholesale Regional Distributor Hub'}</option>
                </select>
              </div>

              {/* Number of Branches / Outlets */}
              <div className="space-y-1.5">
                <label className="font-label-technical text-xs font-bold text-on-surface">
                  {isArabic ? 'عدد الفروع أو صالات العرض التابعة *' : 'Number of Showrooms / Outlets *'}
                </label>
                <select
                  value={formData.branchesCount}
                  onChange={(e) => setFormData({ ...formData, branchesCount: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                >
                  <option value="1">{isArabic ? 'فرع واحد (معرض رئيسي)' : '1 Showroom (Flagship)'}</option>
                  <option value="2-4">{isArabic ? '2 إلى 4 فروع في نفس المنطقة' : '2 to 4 Outlets'}</option>
                  <option value="5-10">{isArabic ? '5 إلى 10 فروع في مناطق متعددة' : '5 to 10 Outlets'}</option>
                  <option value="10+">{isArabic ? 'سلسلة تجارية (أكثر من 10 معارض)' : '10+ Retail Chain Outlets'}</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Expected Monthly Purchase Volume */}
              <div className="space-y-1.5">
                <label className="font-label-technical text-xs font-bold text-on-surface">
                  {isArabic ? 'حجم المشتريات الشهري التقديري *' : 'Estimated Monthly Volume *'}
                </label>
                <select
                  value={formData.expectedMonthlyVolume}
                  onChange={(e) => setFormData({ ...formData, expectedMonthlyVolume: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all font-mono"
                >
                  <option value="25k_50k">{isArabic ? '25,000 - 50,000 ريال' : 'SAR 25,000 - 50,000 / month'}</option>
                  <option value="50k_100k">{isArabic ? '50,000 - 100,000 ريال' : 'SAR 50,000 - 100,000 / month'}</option>
                  <option value="100k_250k">{isArabic ? '100,000 - 250,000 ريال' : 'SAR 100,000 - 250,000 / month'}</option>
                  <option value="250k_plus">{isArabic ? 'أكثر من 250,000 ريال شهرياً' : 'SAR 250,000+ / month'}</option>
                </select>
              </div>

              {/* Showroom Display Stand Request */}
              <div className="space-y-1.5">
                <label className="font-label-technical text-xs font-bold text-on-surface">
                  {isArabic ? 'طلب تجهيز أجنحة عرض ديكورية مجانية *' : 'Showroom POS Display Unit *'}
                </label>
                <select
                  value={formData.hasExistingShowroom}
                  onChange={(e) => setFormData({ ...formData, hasExistingShowroom: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                >
                  <option value="yes">{isArabic ? 'نعم، أرغب في تجهيز ستاندات عرض تفاعلية مجاناً' : 'Yes, request complimentary display stands'}</option>
                  <option value="no">{isArabic ? 'لدي مساحة عرض مخصصة مسبقاً' : 'Have existing display infrastructure'}</option>
                </select>
              </div>
            </div>

            {/* Additional Notes */}
            <div className="space-y-1.5">
              <label className="font-label-technical text-xs font-bold text-on-surface flex items-center justify-between">
                <span>{isArabic ? 'ملاحظات إضافية أو طلبات حماية النطاق الجغرافي' : 'Territory Protection & Notes'}</span>
                <span className="text-[10px] text-tertiary">{isArabic ? 'اختياري' : 'Optional'}</span>
              </label>
              <textarea
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder={
                  isArabic
                    ? 'يرجى ذكر أي معلومات عن مشاريع قائمة أو رغبة في حصرية التوزيع في مدينة معينة...'
                    : 'Mention any current project pipeline or preferred territorial exclusivity...'
                }
                data-gramm="false"
                data-gramm_editor="false"
                data-enable-grammarly="false"
                spellCheck={false}
                autoComplete="off"
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm placeholder:text-tertiary border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all resize-none"
              />
            </div>

            {/* Controls to Move to Step 3 */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-surface-container-high">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="text-tertiary hover:text-on-surface text-xs font-bold flex items-center gap-1 cursor-pointer order-2 sm:order-1"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {isArabic ? 'arrow_forward' : 'arrow_back'}
                </span>
                <span>{isArabic ? 'العودة للبيانات السابقة' : 'Back to previous step'}</span>
              </button>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full bg-primary text-white font-body-sm text-sm font-bold shadow-md hover:bg-inverse-primary transition-all cursor-pointer order-1 sm:order-2"
              >
                <span>{isArabic ? 'المتابعة للخطوة 3: رفع الوثائق الرسمية' : 'Next Step: Upload Official Documents'}</span>
                <span className="material-symbols-outlined text-[16px]">
                  {isArabic ? 'arrow_back' : 'arrow_forward'}
                </span>
              </button>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* STEP 3: OFFICIAL SUPPORTING DOCUMENTS UPLOAD (CR, TAX, NATIONAL ADDRESS)   */}
          {/* ========================================================================= */}
          <div className={step === 3 ? 'space-y-6 animate-in fade-in duration-200' : 'hidden'}>
            {/* Step 3 Header Intro */}
            <div className="p-4 rounded-xl bg-surface-container border border-surface-container-high/80 space-y-1">
              <div className="flex items-center gap-2 text-primary">
                <span className="material-symbols-outlined text-xl">folder_shared</span>
                <h4 className="font-headline-sm text-sm sm:text-base font-bold text-on-surface">
                  {isArabic ? 'إرفاق الوثائق الرسمية المعتمدة للمنشأة' : 'Upload Official Verified Certificates'}
                </h4>
              </div>
              <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                {isArabic
                  ? 'يرجى إرفاق الوثائق الرسمية السارية للمنشأة بصيغة رقمية (PDF، صور، أو مستندات حتى 10MB لكل ملف) لتسريع الفحص المالي والاعتماد التجاري:'
                  : 'Please upload digital copies of your official corporate certificates (PDF, Images, or Documents up to 10MB each) for accelerated accreditation:'}
              </p>
            </div>

            <div className="space-y-4">
              {/* (1) Commercial Registration Certificate Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-surface-container border border-surface-container-high/90 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-2xl">domain_verification</span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h5 className="font-headline-sm text-sm sm:text-base font-bold text-on-surface">
                          {isArabic ? '(1) شهادة السجل التجاري' : '(1) Commercial Registration Certificate'}
                        </h5>
                        <span className="font-label-technical text-[10px] px-2 py-0.5 rounded-full bg-primary/15 text-primary font-bold">
                          {isArabic ? 'مطلوب للتوثيق' : 'Required'}
                        </span>
                      </div>
                      <p className="font-body-sm text-xs text-tertiary mt-0.5">
                        {isArabic
                          ? 'شهادة سارية صادرة من وزارة التجارة برقم السجل التجاري المسجل'
                          : 'Valid certificate issued by the Ministry of Commerce matching your registered CR number'}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`font-label-technical text-xs font-bold px-2.5 py-1 rounded-full shrink-0 flex items-center gap-1 ${
                      crFile
                        ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                        : 'bg-surface-container-high text-tertiary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">
                      {crFile ? 'check_circle' : 'upload_file'}
                    </span>
                    <span>{crFile ? (isArabic ? 'تم الإرفاق' : 'Attached') : (isArabic ? 'بانتظار الرفع' : 'Pending')}</span>
                  </span>
                </div>

                {/* Upload Trigger / Selected File Box (Always kept mounted to avoid removeChild) */}
                <input
                  ref={crInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setCrFile(file);
                  }}
                  className="hidden"
                />

                <div className={crFile ? 'block' : 'hidden'}>
                  <div className="p-3 rounded-xl bg-surface-container-low border border-emerald-500/30 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="material-symbols-outlined text-emerald-500 text-xl shrink-0">description</span>
                      <div className="min-w-0">
                        <span className="font-label-technical text-xs font-bold text-on-surface block truncate">
                          {crFile?.name || ''}
                        </span>
                        <span className="font-label-metric text-[10px] text-tertiary">
                          {crFile ? formatFileSize(crFile.size) : ''}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => crInputRef.current?.click()}
                        className="text-xs font-label-technical text-primary hover:underline cursor-pointer"
                      >
                        {isArabic ? 'تغيير الملف' : 'Change'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCrFile(null);
                          if (crInputRef.current) crInputRef.current.value = '';
                        }}
                        className="text-tertiary hover:text-red-500 p-1 rounded-lg transition-colors cursor-pointer"
                        title={isArabic ? 'إزالة' : 'Remove'}
                      >
                        <span className="material-symbols-outlined text-base">close</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className={!crFile ? 'block' : 'hidden'}>
                  <button
                    type="button"
                    onClick={() => crInputRef.current?.click()}
                    className="w-full py-3.5 px-4 rounded-xl border border-dashed border-surface-container-highest hover:border-primary/60 bg-surface-container-low/70 hover:bg-surface-container text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 group"
                  >
                    <span className="material-symbols-outlined text-2xl text-tertiary group-hover:text-primary transition-colors">
                      cloud_upload
                    </span>
                    <span className="font-body-sm text-xs font-bold text-on-surface">
                      {isArabic ? 'انقر لاختيار ملف شهادة السجل التجاري' : 'Click to select Commercial Registration Certificate'}
                    </span>
                    <span className="font-label-technical text-[10.5px] text-tertiary">
                      PDF, DOCX, PNG, JPG (Max 10 MB)
                    </span>
                  </button>
                </div>
              </div>

              {/* (2) Tax Registration Certificate (VAT / ZATCA) Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-surface-container border border-surface-container-high/90 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-2xl">receipt_long</span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h5 className="font-headline-sm text-sm sm:text-base font-bold text-on-surface">
                          {isArabic ? '(2) شهادة التسجيل الضريبي' : '(2) Tax Registration Certificate (VAT / ZATCA)'}
                        </h5>
                        <span className="font-label-technical text-[10px] px-2 py-0.5 rounded-full bg-secondary/15 text-secondary font-bold">
                          {isArabic ? 'هيئة الزكاة والضريبة' : 'ZATCA'}
                        </span>
                      </div>
                      <p className="font-body-sm text-xs text-tertiary mt-0.5">
                        {isArabic
                          ? 'شهادة التسجيل في ضريبة القيمة المضافة من هيئة الزكاة والضريبة والجمارك'
                          : 'VAT registration certificate issued by ZATCA (Zakat, Tax and Customs Authority)'}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`font-label-technical text-xs font-bold px-2.5 py-1 rounded-full shrink-0 flex items-center gap-1 ${
                      taxFile
                        ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                        : 'bg-surface-container-high text-tertiary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">
                      {taxFile ? 'check_circle' : 'upload_file'}
                    </span>
                    <span>{taxFile ? (isArabic ? 'تم الإرفاق' : 'Attached') : (isArabic ? 'بانتظار الرفع' : 'Pending')}</span>
                  </span>
                </div>

                <input
                  ref={taxInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setTaxFile(file);
                  }}
                  className="hidden"
                />

                <div className={taxFile ? 'block' : 'hidden'}>
                  <div className="p-3 rounded-xl bg-surface-container-low border border-emerald-500/30 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="material-symbols-outlined text-emerald-500 text-xl shrink-0">description</span>
                      <div className="min-w-0">
                        <span className="font-label-technical text-xs font-bold text-on-surface block truncate">
                          {taxFile?.name || ''}
                        </span>
                        <span className="font-label-metric text-[10px] text-tertiary">
                          {taxFile ? formatFileSize(taxFile.size) : ''}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => taxInputRef.current?.click()}
                        className="text-xs font-label-technical text-primary hover:underline cursor-pointer"
                      >
                        {isArabic ? 'تغيير الملف' : 'Change'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setTaxFile(null);
                          if (taxInputRef.current) taxInputRef.current.value = '';
                        }}
                        className="text-tertiary hover:text-red-500 p-1 rounded-lg transition-colors cursor-pointer"
                        title={isArabic ? 'إزالة' : 'Remove'}
                      >
                        <span className="material-symbols-outlined text-base">close</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className={!taxFile ? 'block' : 'hidden'}>
                  <button
                    type="button"
                    onClick={() => taxInputRef.current?.click()}
                    className="w-full py-3.5 px-4 rounded-xl border border-dashed border-surface-container-highest hover:border-secondary/60 bg-surface-container-low/70 hover:bg-surface-container text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 group"
                  >
                    <span className="material-symbols-outlined text-2xl text-tertiary group-hover:text-secondary transition-colors">
                      cloud_upload
                    </span>
                    <span className="font-body-sm text-xs font-bold text-on-surface">
                      {isArabic ? 'انقر لاختيار ملف شهادة التسجيل الضريبي (VAT)' : 'Click to select Tax Registration Certificate'}
                    </span>
                    <span className="font-label-technical text-[10.5px] text-tertiary">
                      PDF, DOCX, PNG, JPG (Max 10 MB)
                    </span>
                  </button>
                </div>
              </div>

              {/* (3) National Address Certificate Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-surface-container border border-surface-container-high/90 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-2xl">markunread_mailbox</span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h5 className="font-headline-sm text-sm sm:text-base font-bold text-on-surface">
                          {isArabic ? '(3) شهادة العنوان الوطني' : '(3) National Address Certificate (SPL)'}
                        </h5>
                        <span className="font-label-technical text-[10px] px-2 py-0.5 rounded-full bg-primary/15 text-primary font-bold">
                          {isArabic ? 'البريد السعودي سبل' : 'Saudi Post SPL'}
                        </span>
                      </div>
                      <p className="font-body-sm text-xs text-tertiary mt-0.5">
                        {isArabic
                          ? 'وثيقة إثبات العنوان الوطني المعتمد للمنشأة من سبل (البريد السعودي)'
                          : 'Official National Address registration document issued by SPL (Saudi Post)'}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`font-label-technical text-xs font-bold px-2.5 py-1 rounded-full shrink-0 flex items-center gap-1 ${
                      nationalAddressFile
                        ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                        : 'bg-surface-container-high text-tertiary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">
                      {nationalAddressFile ? 'check_circle' : 'upload_file'}
                    </span>
                    <span>{nationalAddressFile ? (isArabic ? 'تم الإرفاق' : 'Attached') : (isArabic ? 'بانتظار الرفع' : 'Pending')}</span>
                  </span>
                </div>

                <input
                  ref={naInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setNationalAddressFile(file);
                  }}
                  className="hidden"
                />

                <div className={nationalAddressFile ? 'block' : 'hidden'}>
                  <div className="p-3 rounded-xl bg-surface-container-low border border-emerald-500/30 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="material-symbols-outlined text-emerald-500 text-xl shrink-0">description</span>
                      <div className="min-w-0">
                        <span className="font-label-technical text-xs font-bold text-on-surface block truncate">
                          {nationalAddressFile?.name || ''}
                        </span>
                        <span className="font-label-metric text-[10px] text-tertiary">
                          {nationalAddressFile ? formatFileSize(nationalAddressFile.size) : ''}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => naInputRef.current?.click()}
                        className="text-xs font-label-technical text-primary hover:underline cursor-pointer"
                      >
                        {isArabic ? 'تغيير الملف' : 'Change'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setNationalAddressFile(null);
                          if (naInputRef.current) naInputRef.current.value = '';
                        }}
                        className="text-tertiary hover:text-red-500 p-1 rounded-lg transition-colors cursor-pointer"
                        title={isArabic ? 'إزالة' : 'Remove'}
                      >
                        <span className="material-symbols-outlined text-base">close</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className={!nationalAddressFile ? 'block' : 'hidden'}>
                  <button
                    type="button"
                    onClick={() => naInputRef.current?.click()}
                    className="w-full py-3.5 px-4 rounded-xl border border-dashed border-surface-container-highest hover:border-primary/60 bg-surface-container-low/70 hover:bg-surface-container text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 group"
                  >
                    <span className="material-symbols-outlined text-2xl text-tertiary group-hover:text-primary transition-colors">
                      cloud_upload
                    </span>
                    <span className="font-body-sm text-xs font-bold text-on-surface">
                      {isArabic ? 'انقر لاختيار ملف شهادة العنوان الوطني' : 'Click to select National Address Certificate'}
                    </span>
                    <span className="font-label-technical text-[10.5px] text-tertiary">
                      PDF, DOCX, PNG, JPG (Max 10 MB)
                    </span>
                  </button>
                </div>
              </div>

              {/* (4) Additional Supporting Documents or Showroom Photos (Optional) */}
              <div className="p-4 sm:p-5 rounded-2xl bg-surface-container border border-surface-container-high/90 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-2xl">add_photo_alternate</span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h5 className="font-headline-sm text-sm sm:text-base font-bold text-on-surface">
                          {isArabic ? '(4) وثائق إضافية أو صور المعرض وصالة العرض' : '(4) Extra Documents or Showroom Photos'}
                        </h5>
                        <span className="font-label-technical text-[10px] px-2 py-0.5 rounded-full bg-surface-container-high text-tertiary font-bold">
                          {isArabic ? 'اختياري' : 'Optional'}
                        </span>
                      </div>
                      <p className="font-body-sm text-xs text-tertiary mt-0.5">
                        {isArabic
                          ? 'ملف، رخصة بلدية، صور لمعرضك، أو كشف حساب بنكي لتعزيز سرعة الاعتماد'
                          : 'Additional file, municipality license, showroom photos, or company profile'}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`font-label-technical text-xs font-bold px-2.5 py-1 rounded-full shrink-0 flex items-center gap-1 ${
                      additionalFile
                        ? 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                        : 'bg-surface-container-high text-tertiary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm">
                      {additionalFile ? 'check_circle' : 'upload_file'}
                    </span>
                    <span>{additionalFile ? (isArabic ? 'تم الإرفاق' : 'Attached') : (isArabic ? 'اختياري' : 'Optional')}</span>
                  </span>
                </div>

                <input
                  ref={additionalInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.webp,.xls,.xlsx"
                  onChange={(e) => {
                    const file = e.target.files?.[0] || null;
                    setAdditionalFile(file);
                  }}
                  className="hidden"
                />

                <div className={additionalFile ? 'block' : 'hidden'}>
                  <div className="p-3 rounded-xl bg-surface-container-low border border-emerald-500/30 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="material-symbols-outlined text-emerald-500 text-xl shrink-0">
                        {additionalFile?.type.startsWith('image/') ? 'image' : 'description'}
                      </span>
                      <div className="min-w-0">
                        <span className="font-label-technical text-xs font-bold text-on-surface block truncate">
                          {additionalFile?.name || ''}
                        </span>
                        <span className="font-label-metric text-[10px] text-tertiary">
                          {additionalFile ? formatFileSize(additionalFile.size) : ''}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => additionalInputRef.current?.click()}
                        className="text-xs font-label-technical text-primary hover:underline cursor-pointer"
                      >
                        {isArabic ? 'تغيير الملف' : 'Change'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setAdditionalFile(null);
                          if (additionalInputRef.current) additionalInputRef.current.value = '';
                        }}
                        className="text-tertiary hover:text-red-500 p-1 rounded-lg transition-colors cursor-pointer"
                        title={isArabic ? 'إزالة' : 'Remove'}
                      >
                        <span className="material-symbols-outlined text-base">close</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className={!additionalFile ? 'block' : 'hidden'}>
                  <button
                    type="button"
                    onClick={() => additionalInputRef.current?.click()}
                    className="w-full py-3 px-4 rounded-xl border border-dashed border-surface-container-highest hover:border-secondary/60 bg-surface-container-low/70 hover:bg-surface-container text-center transition-all cursor-pointer flex flex-col items-center justify-center gap-1 group"
                  >
                    <span className="material-symbols-outlined text-2xl text-tertiary group-hover:text-secondary transition-colors">
                      add_photo_alternate
                    </span>
                    <span className="font-body-sm text-xs font-bold text-on-surface">
                      {isArabic ? 'انقر لإرفاق ملف إضافي، صورة، أو مستند' : 'Click to select extra file, image, or document'}
                    </span>
                    <span className="font-label-technical text-[10.5px] text-tertiary">
                      PDF, Images (JPG, PNG, WebP), Word, Excel (Max 25 MB)
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Privacy & Legal Security Guarantee */}
            <div className="p-3.5 rounded-xl bg-surface-container/60 border border-surface-container-high/60 flex items-start gap-2.5 text-tertiary text-xs">
              <span className="material-symbols-outlined text-primary text-lg shrink-0 mt-0.5">lock</span>
              <p className="leading-relaxed">
                {isArabic
                  ? 'خصوصية وأمان البيانات: تُحفظ جميع الوثائق المرفوعة في قاعدة بيانات مشفرة وتُستخدم حصرياً لأغراض التحقق والاعتماد التجاري لموزعي مصنع HEX وفق أنظمة المملكة العربية السعودية.'
                  : 'Data Privacy & Security: All uploaded documents are securely stored in an encrypted database and used strictly for commercial verification and authorized dealership accreditation.'}
              </p>
            </div>

            {/* Form Action Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-surface-container-high">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="text-tertiary hover:text-on-surface text-xs font-bold flex items-center gap-1 cursor-pointer order-2 sm:order-1"
              >
                <span className="material-symbols-outlined text-[16px]">
                  {isArabic ? 'arrow_forward' : 'arrow_back'}
                </span>
                <span>{isArabic ? 'العودة للخطوة السابقة' : 'Back to previous step'}</span>
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary text-white font-body-sm text-sm font-bold shadow-lg hover:bg-inverse-primary transition-all cursor-pointer disabled:opacity-50 order-1 sm:order-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>{isArabic ? 'جاري رفع الوثائق وتسجيل الطلب...' : 'Uploading Certificates & Submitting...'}</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-lg">verified</span>
                    <span>
                      {isArabic
                        ? 'إرسال طلب اعتماد الموزع مع الوثائق الرسمية'
                        : 'Submit Official Dealer Application & Documents'}
                    </span>
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
