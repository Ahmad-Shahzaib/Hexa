'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';
import { customerResetPassword, pickLocalizedApiMessage } from '@/lib/customerAuth';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Loader2,
  Lock,
  Mail,
} from 'lucide-react';

function ResetPasswordContent() {
  const { isArabic } = useLanguage();
  const { showToast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();

  const token = searchParams.get('token') || '';
  const queryEmail = searchParams.get('email') || '';

  const [email, setEmail] = useState(queryEmail);
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  useEffect(() => {
    if (queryEmail) {
      setEmail(queryEmail);
    }
  }, [queryEmail]);

  useEffect(() => {
    if (!resetDone) return;
    const targetLogin = email.trim()
      ? `/login?email=${encodeURIComponent(email.trim())}`
      : '/login';
    const timer = setTimeout(() => {
      router.replace(targetLogin);
    }, 1400);
    return () => clearTimeout(timer);
  }, [resetDone, email, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!token) {
      showToast({
        message: isArabic
          ? 'رابط إعادة تعيين كلمة المرور غير صالح أو منتهي الصلاحية'
          : 'Password reset link is missing or invalid.',
        type: 'error',
      });
      return;
    }

    if (!email.trim() || !password || !passwordConfirmation) {
      showToast({
        message: isArabic
          ? 'يرجى تعبئة البريد الإلكتروني وكلمة المرور وتأكيدها'
          : 'Please enter your email, new password, and confirmation.',
        type: 'error',
      });
      return;
    }

    if (password.length < 6) {
      showToast({
        message: isArabic
          ? 'يجب أن لا تقل كلمة المرور عن 6 أحرف'
          : 'Password must be at least 6 characters.',
        type: 'error',
      });
      return;
    }

    if (password !== passwordConfirmation) {
      showToast({
        message: isArabic ? 'كلمتا المرور غير متطابقتين' : 'Passwords do not match.',
        type: 'error',
      });
      return;
    }

    setLoading(true);
    try {
      const res = await customerResetPassword({
        email: email.trim(),
        token,
        password,
        password_confirmation: passwordConfirmation,
      });
      const msg = pickLocalizedApiMessage(res.message, isArabic);

      if (res.success) {
        setResetDone(true);
        showToast({
          title: isArabic ? 'تم تحديث كلمة المرور' : 'Password Reset',
          message:
            msg ||
            (isArabic
              ? 'تم إعادة تعيين كلمة المرور بنجاح! يمكنك الآن تسجيل الدخول'
              : 'Password reset successfully! You can now sign in.'),
          type: 'success',
          duration: 6000,
        });
      } else {
        showToast({
          message:
            msg ||
            (isArabic ? 'تعذر إعادة تعيين كلمة المرور' : 'Unable to reset password.'),
          type: 'error',
          duration: 6000,
        });
      }
    } finally {
      setLoading(false);
    }
  };

  if (resetDone) {
    return (
      <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-surface-container-lowest via-surface-container-low to-surface-container-lowest">
        <div className="w-full max-w-md space-y-6 bg-surface-container-low/90 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-surface-container-high/80 shadow-[0_20px_50px_rgba(0,0,0,0.15)] text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/15 text-emerald-500 border border-emerald-500/25 mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-extrabold text-on-surface">
              {isArabic ? 'تم تغيير كلمة المرور بنجاح' : 'Password Reset Successfully'}
            </h1>
            <p className="text-sm text-on-surface-variant">
              {isArabic
                ? 'جاري تحويلك الآن إلى صفحة تسجيل الدخول...'
                : 'Redirecting you to sign in with your new password...'}
            </p>
          </div>
          <Link
            href={email.trim() ? `/login?email=${encodeURIComponent(email.trim())}` : '/login'}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-white font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all"
          >
            <span>{isArabic ? 'تسجيل الدخول الآن' : 'Sign In Now'}</span>
            {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          </Link>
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
            {isArabic ? 'تعيين كلمة مرور جديدة' : 'Reset Password'}
          </h1>
          <p className="text-sm text-on-surface-variant max-w-sm mx-auto">
            {isArabic
              ? 'أدخل كلمة المرور الجديدة لحسابك في بوابة عملاء HEX'
              : 'Choose a new password for your HEX customer account.'}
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

          <div>
            <label className="block text-xs sm:text-sm font-bold text-on-surface mb-2">
              {isArabic ? 'كلمة المرور الجديدة' : 'New Password'}
            </label>
            <div className="relative rounded-xl shadow-sm">
              <div className="absolute inset-y-0 start-0 ps-3.5 flex items-center pointer-events-none text-on-surface-variant">
                <Lock className="h-4 w-4" />
              </div>
              <input
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full ps-10 pe-4 py-3 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-all"
                autoComplete="new-password"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs sm:text-sm font-bold text-on-surface mb-2">
              {isArabic ? 'تأكيد كلمة المرور الجديدة' : 'Confirm New Password'}
            </label>
            <div className="relative rounded-xl shadow-sm">
              <div className="absolute inset-y-0 start-0 ps-3.5 flex items-center pointer-events-none text-on-surface-variant">
                <Lock className="h-4 w-4" />
              </div>
              <input
                type="password"
                name="password_confirmation"
                value={passwordConfirmation}
                onChange={(e) => setPasswordConfirmation(e.target.value)}
                placeholder="••••••••"
                className="w-full ps-10 pe-4 py-3 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-all"
                autoComplete="new-password"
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
                <span>{isArabic ? 'تحديث كلمة المرور' : 'Update Password'}</span>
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

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      }
    >
      <ResetPasswordContent />
    </Suspense>
  );
}
