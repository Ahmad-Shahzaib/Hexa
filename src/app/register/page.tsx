'use client';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCustomerAuth } from '@/context/CustomerAuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';
import { customerResendVerification, pickLocalizedApiMessage } from '@/lib/customerAuth';
import { Loader2, User, Mail, Building2, Phone, Lock, ArrowRight, ArrowLeft, ShieldCheck, MailCheck, RefreshCw } from 'lucide-react';

function RegisterContent() {
  const { isArabic } = useLanguage();
  const { register, isAuthenticated, isLoading: authLoading } = useCustomerAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();

  const returnUrl = searchParams.get('returnUrl') || '/account';

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    password: '',
    password_confirmation: '',
  });

  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      router.replace(returnUrl);
    }
  }, [isAuthenticated, authLoading, router, returnUrl]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleResendVerification = async () => {
    if (!pendingEmail || resending) return;
    setResending(true);
    try {
      const res = await customerResendVerification(pendingEmail);
      const msg = pickLocalizedApiMessage(res.message, isArabic);
      if (res.success) {
        showToast({
          title: isArabic ? 'تم الإرسال' : 'Email Sent',
          message: msg || (isArabic ? 'تم إعادة إرسال رابط التفعيل إلى بريدك الإلكتروني' : 'Verification link resent to your email'),
          type: 'success',
        });
      } else {
        showToast({
          message: msg || (isArabic ? 'تعذر إعادة إرسال رابط التفعيل' : 'Unable to resend verification email'),
          type: 'error',
        });
      }
    } finally {
      setResending(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.password) {
      showToast({
        message: isArabic
          ? 'يرجى تعبئة كافة الحقول المطلوبة (الاسم، البريد، الجوال، كلمة المرور)'
          : 'Please fill in all required fields (Name, Email, Phone, Password)',
        type: 'error',
      });
      return;
    }

    if (formData.password.length < 6) {
      showToast({
        message: isArabic ? 'يجب أن لا تقل كلمة المرور عن 6 أحرف' : 'Password must be at least 6 characters',
        type: 'error',
      });
      return;
    }

    if (formData.password !== formData.password_confirmation) {
      showToast({
        message: isArabic ? 'كلمتا المرور غير متطابقتين' : 'Passwords do not match',
        type: 'error',
      });
      return;
    }

    setLoading(true);
    try {
      const result = await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        company: formData.company.trim(),
        phone: formData.phone.trim(),
        password: formData.password,
      });

      const msg = pickLocalizedApiMessage(result.message, isArabic);

      if (result.success && result.requires_verification) {
        const registeredEmail = result.email || formData.email.trim().toLowerCase();
        setPendingEmail(registeredEmail);
        showToast({
          title: isArabic ? 'تحقق من بريدك الإلكتروني' : 'Verification Email Sent',
          message:
            msg ||
            (isArabic
              ? 'تم إنشاء حسابك! يرجى تفعيل بريدك الإلكتروني عبر الرابط المرسل ثم تسجيل الدخول'
              : 'Account created! Please check your inbox and verify your email before signing in.'),
          type: result.mail_sent === false ? 'info' : 'success',
          duration: 6500,
        });
      } else if (result.success) {
        showToast({
          message: msg || (isArabic ? 'تم إنشاء حسابك بنجاح! مرحباً بك في HEX' : 'Account created successfully! Welcome to HEX'),
          type: 'success',
        });
        router.push(returnUrl);
      } else {
        showToast({
          message: msg || (isArabic ? 'فشل إنشاء الحساب' : 'Registration failed'),
          type: 'error',
        });
      }
    } catch (err: any) {
      showToast({
        message: err?.message || (isArabic ? 'حدث خطأ غير متوقع' : 'An unexpected error occurred'),
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  if (pendingEmail) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-surface-container-lowest via-surface-container-low to-surface-container-lowest">
        <div className="w-full max-w-lg space-y-6 bg-surface-container-low/90 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-surface-container-high/80 shadow-[0_20px_50px_rgba(0,0,0,0.15)] text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary border border-primary/20 mx-auto">
            <MailCheck className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
              {isArabic ? 'تحقق من بريدك الإلكتروني' : 'Verify Your Email Address'}
            </h1>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {isArabic
                ? 'تم إرسال رابط التفعيل إلى البريد الإلكتروني التالي. يرجى فتح الرسالة والضغط على رابط التفعيل لتتمكن من تسجيل الدخول:'
                : 'We sent an activation link to your email address below. Click the link in your inbox to verify your account and sign in:'}
            </p>
            <div className="inline-block mt-2 px-4 py-2 rounded-xl bg-surface-container-lowest border border-surface-container-high text-sm font-bold text-on-surface" dir="ltr">
              {pendingEmail}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href={`/login?email=${encodeURIComponent(pendingEmail)}${returnUrl !== '/account' ? `&returnUrl=${encodeURIComponent(returnUrl)}` : ''}`}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-white font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all"
            >
              <span>{isArabic ? 'الانتقال لتسجيل الدخول' : 'Go to Sign In'}</span>
              {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </Link>

            <button
              type="button"
              onClick={handleResendVerification}
              disabled={resending}
              className="flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold bg-surface-container-lowest border border-surface-container-high text-on-surface hover:bg-surface-container transition-all disabled:opacity-60 cursor-pointer"
            >
              {resending ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
              <span>{isArabic ? 'إعادة إرسال الرابط' : 'Resend Email'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-surface-container-lowest via-surface-container-low to-surface-container-lowest">
      <div className="w-full max-w-lg space-y-8 bg-surface-container-low/90 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-surface-container-high/80 shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
        
        {/* Brand / Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary border border-primary/20 mb-2">
            <User className="w-7 h-7" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
            {isArabic ? 'إنشاء حساب عميل جديد' : 'New Customer Registration'}
          </h1>
          <p className="text-sm text-on-surface-variant max-w-md mx-auto">
            {isArabic
              ? 'سجل حسابك للوصول إلى لوحة المتابعة، حفظ حسابات حاسبة CFM، ومتابعة عروض الأسعار والاستشارات الهندسية'
              : 'Register to manage inquiries, save CFM airflow calculations, and request quotations seamlessly'}
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-xs sm:text-sm font-bold text-on-surface mb-1.5">
              {isArabic ? 'الاسم الكامل *' : 'Full Name *'}
            </label>
            <div className="relative rounded-xl shadow-sm">
              <div className="absolute inset-y-0 start-0 ps-3.5 flex items-center pointer-events-none text-on-surface-variant">
                <User className="h-4 w-4" />
              </div>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder={isArabic ? 'م. محمد الأحمد' : 'Eng. Mohammed Al-Ahmad'}
                className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-all"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs sm:text-sm font-bold text-on-surface mb-1.5">
              {isArabic ? 'البريد الإلكتروني المهني *' : 'Work Email Address *'}
            </label>
            <div className="relative rounded-xl shadow-sm">
              <div className="absolute inset-y-0 start-0 ps-3.5 flex items-center pointer-events-none text-on-surface-variant">
                <Mail className="h-4 w-4" />
              </div>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="name@company.com"
                className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-all"
              />
            </div>
          </div>

          {/* Company & Phone Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-on-surface mb-1.5">
                {isArabic ? 'الشركة / المؤسسة' : 'Company / Firm'}
              </label>
              <div className="relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 start-0 ps-3.5 flex items-center pointer-events-none text-on-surface-variant">
                  <Building2 className="h-4 w-4" />
                </div>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder={isArabic ? 'شركة المقاولات / الاستشارات' : 'Contracting / Engineering'}
                  className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-on-surface mb-1.5">
                {isArabic ? 'رقم الجوال *' : 'Phone / Mobile *'}
              </label>
              <div className="relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 start-0 ps-3.5 flex items-center pointer-events-none text-on-surface-variant">
                  <Phone className="h-4 w-4" />
                </div>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+966 50 000 0000"
                  className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-all"
                />
              </div>
            </div>
          </div>

          {/* Password & Confirm Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-bold text-on-surface mb-1.5">
                {isArabic ? 'كلمة المرور *' : 'Password *'}
              </label>
              <div className="relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 start-0 ps-3.5 flex items-center pointer-events-none text-on-surface-variant">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  name="password"
                  required
                  minLength={6}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs sm:text-sm font-bold text-on-surface mb-1.5">
                {isArabic ? 'تأكيد كلمة المرور *' : 'Confirm Password *'}
              </label>
              <div className="relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 start-0 ps-3.5 flex items-center pointer-events-none text-on-surface-variant">
                  <Lock className="h-4 w-4" />
                </div>
                <input
                  type="password"
                  name="password_confirmation"
                  required
                  minLength={6}
                  value={formData.password_confirmation}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full ps-10 pe-4 py-2.5 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-all"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-white font-bold bg-primary hover:bg-primary/90 focus:outline-none focus:ring-4 focus:ring-primary/20 shadow-lg shadow-primary/25 transition-all duration-200 disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <span>{isArabic ? 'إتمام التسجيل وبدء الاستخدام' : 'Complete Registration'}</span>
                {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </>
            )}
          </button>
        </form>

        {/* Security badge */}
        <div className="flex items-center justify-center gap-2 text-xs text-on-surface-variant pt-2 border-t border-surface-container-high/40">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <span>{isArabic ? 'بياناتكم محمية بالكامل وفق معايير الخصوصية السعودية' : 'Your data is strictly secured per Saudi data privacy regulations'}</span>
        </div>

        {/* Switch to Login */}
        <div className="text-center text-sm text-on-surface-variant">
          <span>{isArabic ? 'لديك حساب بالفعل؟' : 'Already have an account?'} </span>
          <Link
            href={`/login${returnUrl !== '/account' ? `?returnUrl=${encodeURIComponent(returnUrl)}` : ''}`}
            className="font-bold text-primary hover:underline ms-1"
          >
            {isArabic ? 'تسجيل الدخول' : 'Sign In'}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh] flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>}>
      <RegisterContent />
    </Suspense>
  );
}
