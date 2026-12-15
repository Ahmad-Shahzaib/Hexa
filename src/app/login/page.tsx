'use client';

import React, { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCustomerAuth } from '@/context/CustomerAuthContext';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';
import { customerResendVerification, pickLocalizedApiMessage } from '@/lib/customerAuth';
import { getApiBaseUrl } from '@/lib/api';
import { Loader2, Lock, Mail, ArrowRight, ArrowLeft, ShieldCheck, RefreshCw } from 'lucide-react';

/** Distributors land on their portal; everyone else on their account page. An explicit returnUrl always wins. */
async function landingPage(explicit: string | null): Promise<string> {
  if (explicit) return explicit;
  try {
    const token = localStorage.getItem('hex_customer_token') || '';
    if (token) {
      const res = await fetch(`${getApiBaseUrl()}/distributor/me`, {
        cache: 'no-store',
        headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
      });
      if (res.ok) return '/distributor-portal';
    }
  } catch {
    // fall through to the account page
  }
  return '/account';
}

function LoginContent() {
  const { isArabic } = useLanguage();
  const { login, isAuthenticated, isLoading: authLoading } = useCustomerAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();

  const explicitReturnUrl = searchParams.get('returnUrl');
  const returnUrl = explicitReturnUrl || '/account';
  const queryEmail = searchParams.get('email') || '';
  const queryVerified = searchParams.get('verified') === '1';

  const [email, setEmail] = useState(queryEmail);
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [unverifiedEmail, setUnverifiedEmail] = useState<string | null>(null);
  const verifiedToastShownRef = useRef(false);

  useEffect(() => {
    if (queryEmail) {
      setEmail(queryEmail);
    }
  }, [queryEmail]);

  useEffect(() => {
    if (queryVerified && !verifiedToastShownRef.current) {
      verifiedToastShownRef.current = true;
      showToast({
        title: isArabic ? 'تم تفعيل الحساب بنجاح' : 'Email Verified',
        message: isArabic
          ? 'تم تفعيل بريدك الإلكتروني بنجاح! يمكنك الآن تسجيل الدخول إلى حسابك'
          : 'Your email has been verified! You can now sign in to your account.',
        type: 'success',
        duration: 6000,
      });
    }
  }, [queryVerified, isArabic, showToast]);

  useEffect(() => {
    if (isAuthenticated && !authLoading) {
      landingPage(explicitReturnUrl).then((url) => router.replace(url));
    }
  }, [isAuthenticated, authLoading, router, explicitReturnUrl]);

  const handleResendVerification = async () => {
    if (!unverifiedEmail || resending) return;
    setResending(true);
    try {
      const res = await customerResendVerification(unverifiedEmail);
      const msg = pickLocalizedApiMessage(res.message, isArabic);
      if (res.success) {
        showToast({
          title: isArabic ? 'تم الإرسال' : 'Verification Email Sent',
          message:
            msg ||
            (isArabic
              ? 'تم إرسال رابط التفعيل إلى بريدك الإلكتروني'
              : 'A new verification link has been sent to your inbox.'),
          type: 'success',
          duration: 6000,
        });
      } else {
        showToast({
          message: msg || (isArabic ? 'تعذر إرسال رابط التفعيل' : 'Unable to resend verification link'),
          type: 'error',
        });
      }
    } finally {
      setResending(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUnverifiedEmail(null);

    if (!email.trim() || !password) {
      showToast({
        message: isArabic ? 'يرجى إدخال البريد الإلكتروني وكلمة المرور' : 'Please enter your email and password',
        type: 'error',
      });
      return;
    }

    setLoading(true);
    try {
      const result = await login({ email: email.trim(), password });
      const msg = pickLocalizedApiMessage(result.message, isArabic);

      if (result.success) {
        showToast({
          message: isArabic ? 'مرحباً بك! تم تسجيل الدخول بنجاح' : 'Welcome back! Logged in successfully',
          type: 'success',
        });
        router.push(await landingPage(explicitReturnUrl));
      } else if (result.requires_verification) {
        setUnverifiedEmail(result.email || email.trim());
        showToast({
          title: isArabic ? 'تفعيل البريد مطلوب' : 'Email Verification Required',
          message:
            msg ||
            (isArabic
              ? 'يرجى تفعيل بريدك الإلكتروني أولاً عبر الرابط المرسل إليك'
              : 'Please verify your email address first via the link sent to your inbox.'),
          type: 'info',
          duration: 6500,
        });
      } else {
        showToast({
          message: msg || (isArabic ? 'فشل تسجيل الدخول' : 'Login failed'),
          type: 'error',
        });
      }
    } catch (err: any) {
      showToast({
        message: err?.message || (isArabic ? 'حدث خطأ في الاتصال بالخادم' : 'Server connection error'),
        type: 'error',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-surface-container-lowest via-surface-container-low to-surface-container-lowest">
      <div className="w-full max-w-md space-y-8 bg-surface-container-low/90 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-surface-container-high/80 shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
        
        {/* Brand / Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-primary/10 text-primary border border-primary/20 mb-2">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-on-surface">
            {isArabic ? 'تسجيل دخول العملاء' : 'Customer Portal Login'}
          </h1>
          <p className="text-sm text-on-surface-variant max-w-sm mx-auto">
            {isArabic
              ? 'مرحباً بك مجدداً في بوابة عملاء هيكسا لمتابعة استشاراتك وحسابات CFM'
              : 'Welcome back to your HEX customer account to track inquiries & CFM calculations'}
          </p>
        </div>

        {/* Login Form */}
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
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isArabic ? 'name@company.com' : 'name@company.com'}
                className="w-full ps-10 pe-4 py-3 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-all"
                autoComplete="email"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-2">
              <label className="block text-xs sm:text-sm font-bold text-on-surface">
                {isArabic ? 'كلمة المرور' : 'Password'}
              </label>
              <Link
                href={`/forgot-password${email.trim() ? `?email=${encodeURIComponent(email.trim())}` : ''}`}
                className="text-xs font-bold text-primary hover:underline"
              >
                {isArabic ? 'نسيت كلمة المرور؟' : 'Forgot Password?'}
              </Link>
            </div>
            <div className="relative rounded-xl shadow-sm">
              <div className="absolute inset-y-0 start-0 ps-3.5 flex items-center pointer-events-none text-on-surface-variant">
                <Lock className="h-4 w-4" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full ps-10 pe-4 py-3 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm transition-all"
                autoComplete="current-password"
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
                <span>{isArabic ? 'تسجيل الدخول' : 'Sign In'}</span>
                {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
              </>
            )}
          </button>

          {unverifiedEmail && (
            <button
              type="button"
              onClick={handleResendVerification}
              disabled={resending}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold bg-surface-container-lowest border border-surface-container-high text-on-surface hover:bg-surface-container transition-all disabled:opacity-60 cursor-pointer text-sm"
            >
              {resending ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
              <span>
                {isArabic
                  ? `إعادة إرسال رابط التفعيل إلى ${unverifiedEmail}`
                  : `Resend verification email to ${unverifiedEmail}`}
              </span>
            </button>
          )}
        </form>

        {/* Security badge */}
        <div className="flex items-center justify-center gap-2 text-xs text-on-surface-variant pt-2 border-t border-surface-container-high/40">
          <ShieldCheck className="w-4 h-4 text-primary" />
          <span>{isArabic ? 'اتصال مشفر وآمن وفق معايير الأمن السيبراني السعودي' : 'Encrypted & compliant with Saudi data security standards'}</span>
        </div>

        {/* Switch to Register */}
        <div className="text-center text-sm text-on-surface-variant">
          <span>{isArabic ? 'ليس لديك حساب عميل حتى الآن؟' : "Don't have a customer account?"} </span>
          <Link
            href={`/register${returnUrl !== '/account' ? `?returnUrl=${encodeURIComponent(returnUrl)}` : ''}`}
            className="font-bold text-primary hover:underline ms-1"
          >
            {isArabic ? 'إنشاء حساب جديد' : 'Register Now'}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-[70vh] flex items-center justify-center"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>}>
      <LoginContent />
    </Suspense>
  );
}
