'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';
import { customerForgotPassword, pickLocalizedApiMessage } from '@/lib/customerAuth';
import {
  ArrowLeft,
  ArrowRight,
  KeyRound,
  Loader2,
  Mail,
  MailCheck,
  RefreshCw,
} from 'lucide-react';

function ForgotPasswordContent() {
  const { isArabic } = useLanguage();
  const { showToast } = useToast();
  const searchParams = useSearchParams();

  const initialEmail = searchParams.get('email') || '';
  const [email, setEmail] = useState(initialEmail);
  const [loading, setLoading] = useState(false);
  const [sentEmail, setSentEmail] = useState<string | null>(null);

  useEffect(() => {
    if (initialEmail) {
      setEmail(initialEmail);
    }
  }, [initialEmail]);

  const sendResetLink = async (targetEmail: string) => {
    const trimmed = targetEmail.trim();
    if (!trimmed) {
      showToast({
        message: isArabic ? 'يرجى إدخال البريد الإلكتروني' : 'Please enter your email address',
        type: 'error',
      });
      return;
    }

    setLoading(true);
    try {
      const res = await customerForgotPassword(trimmed);
      const msg = pickLocalizedApiMessage(res.message, isArabic);
      if (res.success) {
        setSentEmail(res.email || trimmed.toLowerCase());
        showToast({
          title: isArabic ? 'تم إرسال الرابط' : 'Reset Link Sent',
          message:
            msg ||
            (isArabic
              ? 'تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني'
              : 'A password reset link has been sent to your email address.'),
          type: 'success',
          duration: 6000,
        });
      } else {
        showToast({
          message:
            msg ||
            (isArabic
              ? 'تعذر إرسال رابط إعادة تعيين كلمة المرور'
              : 'Unable to send password reset link'),
          type: 'error',
          duration: 6000,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await sendResetLink(email);
  };

  if (sentEmail) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-surface-container-lowest via-surface-container-low to-surface-container-lowest">
        <div className="w-full max-w-md space-y-6 bg-surface-container-low/90 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-surface-container-high/80 shadow-[0_20px_50px_rgba(0,0,0,0.15)] text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary border border-primary/20 mx-auto">
            <MailCheck className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
              {isArabic ? 'تحقق من بريدك الإلكتروني' : 'Check Your Email'}
            </h1>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {isArabic
                ? 'تم إرسال رابط إعادة تعيين كلمة المرور إلى البريد الإلكتروني التالي (صالح لمدة 60 دقيقة):'
                : 'We sent a password reset link (valid for 60 minutes) to:'}
            </p>
            <div
              className="inline-block mt-2 px-4 py-2 rounded-xl bg-surface-container-lowest border border-surface-container-high text-sm font-bold text-on-surface"
              dir="ltr"
            >
              {sentEmail}
            </div>
          </div>

          <div className="flex flex-col gap-3 pt-2">
            <button
              type="button"
              onClick={() => sendResetLink(sentEmail)}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-bold bg-surface-container-lowest border border-surface-container-high text-on-surface hover:bg-surface-container transition-all disabled:opacity-60 cursor-pointer text-sm"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
              <span>{isArabic ? 'إعادة إرسال رابط الاستعادة' : 'Resend Reset Link'}</span>
            </button>

            <Link
              href={`/login?email=${encodeURIComponent(sentEmail)}`}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-white font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all"
            >
              <span>{isArabic ? 'العودة إلى تسجيل الدخول' : 'Back to Sign In'}</span>
              {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-surface-container-lowest via-surface-container-low to-surface-container-lowest">
      <div className="w-full max-w-md space-y-8 bg-surface-container-low/90 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-surface-container-high/80 shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary border border-primary/20 mb-2">
            <KeyRound className="w-7 h-7" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
            {isArabic ? 'استعادة كلمة المرور' : 'Forgot Password'}
          </h1>
          <p className="text-sm text-on-surface-variant max-w-sm mx-auto">
            {isArabic
              ? 'أدخل بريدك الإلكتروني المسجل وسنرسل لك رابطاً لإعادة تعيين كلمة المرور'
              : 'Enter your registered email address and we will send you a password reset link.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label className="block text-xs sm:text-sm font-bold text-on-surface mb-2">
              {isArabic ? 'البريد الإلكتروني' : 'Email Address'}
            </label>
            <div className="relative rounded-xl shadow-sm">
              <div className="absolute inset-y-0 start-0 ps-3.5 flex items-center pointer-events-none text-on-surface-variant">
                <Mail className="h-4 w-4" />
              </div>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full ps-10 pe-4 py-3 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-all"
                autoComplete="email"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-white font-bold bg-primary hover:bg-primary/90 focus:outline-none focus:ring-4 focus:ring-primary/20 shadow-lg shadow-primary/25 transition-all duration-200 disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <span>{isArabic ? 'إرسال رابط إعادة التعيين' : 'Send Reset Link'}</span>
                {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </>
            )}
          </button>
        </form>

        <div className="text-center text-sm text-on-surface-variant pt-2 border-t border-surface-container-high/40">
          <Link href="/login" className="font-bold text-primary hover:underline">
            {isArabic ? 'العودة إلى تسجيل الدخول' : 'Back to Sign In'}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function ForgotPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      }
    >
      <ForgotPasswordContent />
    </Suspense>
  );
}
