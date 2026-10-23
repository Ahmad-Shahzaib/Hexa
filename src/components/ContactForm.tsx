'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { submitContactInquiry } from '@/redux/pages/contact';
import { Loader2 } from 'lucide-react';

export default function ContactForm() {
  const { isArabic } = useLanguage();
  const dispatch = useAppDispatch();

  // Read form configuration from Redux
  const reduxSections = useAppSelector((state) => state.contact.sections);
  const formConfigSec = useAppSelector((state) => state.contactForm.data) || reduxSections['contact_form_config'];

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    projectType: 'villa',
    message: '',
  });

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
    : formConfigSec?.meta?.input_fields?.message?.label_en || 'Specifications & Details';
  const submitButtonText = isArabic
    ? formConfigSec?.meta?.submit_button?.label_ar || 'إرسال طلب الاستشارة والتسعيرة'
    : formConfigSec?.meta?.submit_button?.label_en || 'Submit Consultation Request';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await dispatch(
        submitContactInquiry({
          full_name: formData.name,
          phone: formData.phone,
          email: formData.email,
          project_type: formData.projectType,
          notes: formData.message,
        })
      );
    } catch (err) {
      console.warn('Quote submission notice:', err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="p-space-lg rounded-xl bg-surface-container text-center space-y-3">
        <span className="material-symbols-outlined text-4xl text-primary-container">
          check_circle
        </span>
        <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">
          {isArabic ? 'تم استلام طلبكم بنجاح' : 'Consultation Request Received'}
        </h3>
        <p className="font-body-sm text-body-sm text-tertiary">
          {isArabic
            ? 'سيتواصل معكم مهندس مختص من HEX خلال 24 ساعة لتقديم عروض الأسعار والدراسة الهندسية.'
            : 'A specialized HEX MEP engineer will contact you within 24 hours with project calculations and quotation.'}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-space-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
        <div className="flex flex-col gap-1">
          <label className="font-body-sm text-body-sm text-tertiary">
            {nameLabel}
          </label>
          <input
            required
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder={isArabic ? 'محمد القحطاني' : 'John Doe'}
            className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container border border-surface-container-high"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-body-sm text-body-sm text-tertiary">
            {phoneLabel}
          </label>
          <input
            required
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder={isArabic ? '05xxxxxxxx' : '+966 5x xxx xxxx'}
            className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container border border-surface-container-high"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
        <div className="flex flex-col gap-1">
          <label className="font-body-sm text-body-sm text-tertiary">
            {emailLabel}
          </label>
          <input
            required
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="engineer@company.com"
            className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container border border-surface-container-high"
          />
        </div>
        <div className="flex flex-col gap-1">
          <label className="font-body-sm text-body-sm text-tertiary">
            {projectTypeLabel}
          </label>
          <select
            value={formData.projectType}
            onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
            className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container border border-surface-container-high"
          >
            {projectOptions.map((opt: any) => (
              <option key={opt.value} value={opt.value}>
                {isArabic ? opt.label_ar : opt.label_en}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label className="font-body-sm text-body-sm text-tertiary">
          {messageLabel}
        </label>
        <textarea
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder={
            isArabic
              ? 'يرجى تحديد الأنظمة المطلوبة: شفاطات مطابخ، مراوح أسطح، فلاتر مياه، صفايات ستانلس...'
              : 'Specify required systems: Kitchen hoods, roof fans, water booster pumps, 304 drains...'
          }
          className="w-full px-3 py-2.5 rounded bg-surface-container-lowest text-on-surface font-body-sm text-body-sm focus:outline-none focus:ring-1 focus:ring-primary-container border border-surface-container-high"
        ></textarea>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-body-md text-body-md font-bold shadow-md hover:bg-inverse-primary transition-all cursor-pointer disabled:opacity-75 disabled:cursor-wait"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>{isArabic ? 'جاري إرسال الطلب...' : 'Submitting Request...'}</span>
            </>
          ) : (
            <>
              <span>{submitButtonText}</span>
              <span className="material-symbols-outlined text-[18px]">
                {isArabic ? 'arrow_backward' : 'arrow_forward'}
              </span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
