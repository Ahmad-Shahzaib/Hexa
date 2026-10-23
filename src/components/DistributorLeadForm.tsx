'use client';

import React, { useState } from 'react';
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
    setIsSubmitting(true);

    const generatedId = `HEX-DIST-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      // Send lead to backend quote/lead endpoint via Redux Thunk
      await dispatch(
        submitDistributorLead({
          full_name: formData.contactPerson,
          company_name: formData.companyName,
          phone: formData.phone,
          email: formData.email,
          project_type: `DISTRIBUTOR_LEAD: ${formData.businessType}`,
          project_city: `${formData.region} - ${formData.city}`,
          required_systems: formData.categories,
          notes: `[LEAD ID: ${generatedId}] CR: ${formData.crNumber || 'N/A'}, Role: ${formData.role}, Branches: ${formData.branchesCount}, Expected Volume: ${formData.expectedMonthlyVolume}, Existing Showroom: ${formData.hasExistingShowroom}. Additional Notes: ${formData.notes}`,
        })
      );
    } catch {
      // Fallback grace
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setApplicationId(generatedId);
      setSubmitted(true);
    }, 700);
  };

  if (submitted) {
    const whatsappMsg = encodeURIComponent(
      isArabic
        ? `السلام عليكم، تم تقديم طلب موزع معتمد لدى HEX برقم مرجعي: ${applicationId} باسم منشأة: ${formData.companyName}. أود متابعة الطلب مع مسؤول التوزيع التجاري.`
        : `Hello, I submitted an authorized distributor application to HEX with Ref ID: ${applicationId} for Company: ${formData.companyName}. I would like to follow up with the commercial partnership manager.`
    );
    const whatsappUrl = `https://wa.me/966555555555?text=${whatsappMsg}`;

    return (
      <div className="p-6 sm:p-10 rounded-2xl bg-surface-container border border-surface-container-high text-center space-y-6 shadow-xl relative overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        <div className="w-20 h-20 mx-auto rounded-full bg-primary/10 border-2 border-primary/20 text-primary flex items-center justify-center shadow-lg">
          <span className="material-symbols-outlined text-4xl">verified_user</span>
        </div>

        <div className="space-y-2 max-w-lg mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/15 text-secondary font-label-technical text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
            <span>{isArabic ? 'طلب تجاري ذو أولوية عالية' : 'High Priority Partner Lead'}</span>
          </span>
          <h3 className="font-headline-md text-2xl font-bold text-on-surface">
            {isArabic ? 'تم استلام طلب اعتماد الموزع بنجاح!' : 'Distributor Application Received!'}
          </h3>
          <p className="font-body-md text-sm sm:text-base text-tertiary leading-relaxed">
            {isArabic
              ? `شكراً لاهتمامكم بالشراكة مع مصنع HEX. تم تسجيل طلبكم برقم مرجعي معتمد، وسيتواصل معكم مدير قطاع التوزيع في منطقتكم خلال 24 ساعة لدراسة الملف وتزويدكم بعروض الأسعار وأجنحة العرض.`
              : `Thank you for choosing to partner with HEX. Your commercial dossier has been assigned to our regional distribution director who will contact you within 24 hours.`}
          </p>
        </div>

        {/* Application Reference ID Box */}
        <div className="max-w-md mx-auto p-4 rounded-xl bg-surface-container-lowest border border-surface-container-high/80 text-start space-y-2">
          <div className="flex items-center justify-between text-xs font-label-technical text-tertiary">
            <span>{isArabic ? 'الرقم المرجعي للطلب:' : 'Application Ref Number:'}</span>
            <span className="font-bold text-primary font-mono text-sm tracking-wider">{applicationId}</span>
          </div>
          <div className="flex items-center justify-between text-xs font-label-technical text-tertiary">
            <span>{isArabic ? 'اسم المنشأة المسجلة:' : 'Registered Company:'}</span>
            <span className="font-semibold text-on-surface">{formData.companyName}</span>
          </div>
          <div className="flex items-center justify-between text-xs font-label-technical text-tertiary">
            <span>{isArabic ? 'المنطقة المستهدفة:' : 'Target Territory:'}</span>
            <span className="font-semibold text-on-surface">{formData.city || formData.region}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-body-sm text-sm font-bold shadow-lg transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">chat</span>
            <span>{isArabic ? 'تسريع الاعتماد عبر واتساب الشركاء' : 'Fast-Track via Partner WhatsApp'}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setStep(1);
            }}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-surface-container-high text-on-surface hover:text-primary font-body-sm text-sm font-semibold border border-surface-container-highest transition-all"
          >
            <span>{isArabic ? 'تقديم طلب لمنشأة أخرى' : 'Submit Another Company'}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-surface-container-low border border-surface-container-high shadow-xl p-5 sm:p-8 space-y-6">
      {/* Form Progress Header */}
      <div className="space-y-3 border-b border-surface-container-high pb-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-label-technical text-xs font-bold text-primary uppercase tracking-wider block">
              {isArabic ? 'استمارة تسجيل موزع معتمد' : 'Authorized Distributor Application'}
            </span>
            <h3 className="font-headline-md text-xl sm:text-2xl font-bold text-on-surface mt-0.5">
              {step === 1 && (isArabic ? 'الخطوة 1: بيانات المنشأة والنشاط التجاري' : 'Step 1: Company & Business Activity')}
              {step === 2 && (isArabic ? 'الخطوة 2: الفئات المستهدفة والقدرة التوزيعية' : 'Step 2: Target Categories & Distribution Capacity')}
            </h3>
          </div>
          <div className="flex items-center gap-1.5 font-label-metric text-xs font-bold px-3 py-1 rounded-full bg-surface-container border border-surface-container-high text-secondary">
            <span>{isArabic ? `مرحلة ${step} من 2` : `Step ${step} of 2`}</span>
          </div>
        </div>

        {/* 2-Step Progress Bar */}
        <div className="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden flex">
          <div
            className={`h-full bg-primary transition-all duration-300 ${
              step === 1 ? 'w-1/2' : 'w-full'
            }`}
          />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* STEP 1: Company & Basic Contact */}
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Company / Showroom Name */}
              <div className="space-y-1.5">
                <label className="font-label-technical text-xs font-bold text-on-surface flex items-center justify-between">
                  <span>{isArabic ? 'اسم المعرض أو المنشأة التجارية *' : 'Company or Showroom Name *'}</span>
                  <span className="text-[10px] text-tertiary">{isArabic ? 'كما في السجل' : 'As per CR'}</span>
                </label>
                <div className="relative">
                  <input
                    required
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder={isArabic ? 'شركة النخبة لمواد البناء' : 'Elite Trading & Building Supplies'}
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
                  <span>{isArabic ? 'رقم السجل التجاري' : 'Commercial Registration (CR)'}</span>
                  <span className="text-[10px] text-tertiary">{isArabic ? 'اختياري للتأكيد' : 'Optional'}</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={formData.crNumber}
                    onChange={(e) => setFormData({ ...formData, crNumber: e.target.value })}
                    placeholder="1010xxxxxx / 2050xxxxxx"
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
                    required
                    type="text"
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    placeholder={isArabic ? 'م. سلطان الغامدي' : 'Eng. Sultan Al-Ghamdi'}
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
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder={isArabic ? '05xxxxxxxx' : '+966 5x xxx xxxx'}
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
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="partner@company.sa"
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
                    required
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder={isArabic ? 'الرياض - طريق التخصصي' : 'Riyadh - Takhassusi St.'}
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
                  if (!formData.companyName || !formData.contactPerson || !formData.phone || !formData.email || !formData.city) {
                    alert(isArabic ? 'يرجى إكمال الحقول الإلزامية للمتابعة' : 'Please fill all required fields to continue');
                    return;
                  }
                  setStep(2);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-body-sm text-sm font-bold shadow-md hover:bg-inverse-primary transition-all cursor-pointer"
              >
                <span>{isArabic ? 'المتابعة للخطوة التالية: القدرة والتصنيفات' : 'Next Step: Capacity & Categories'}</span>
                <span className="material-symbols-outlined text-[16px]">
                  {isArabic ? 'arrow_back' : 'arrow_forward'}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Categories, Capacity & Submission */}
        {step === 2 && (
          <div className="space-y-5 animate-in fade-in duration-300">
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
                className="w-full px-3 py-2.5 rounded-xl bg-surface-container text-on-surface font-body-sm text-sm placeholder:text-tertiary border border-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all resize-none"
              />
            </div>

            {/* Form Action Controls */}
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
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-primary text-white font-body-sm text-sm font-bold shadow-lg hover:bg-inverse-primary transition-all cursor-pointer disabled:opacity-50 order-1 sm:order-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>{isArabic ? 'جاري تسجيل الطلب وإرساله...' : 'Submitting Partner Dossier...'}</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-lg">verified</span>
                    <span>{isArabic ? 'إرسال طلب اعتماد الموزع رسمياً' : 'Submit Official Distributor Application'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
