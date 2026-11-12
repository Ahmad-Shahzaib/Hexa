'use client';

import React, { Suspense, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLanguage } from '@/context/LanguageContext';
import { useToast } from '@/context/ToastContext';
import {
  customerResendVerification,
  customerVerifyEmail,
  pickLocalizedApiMessage,
} from '@/lib/customerAuth';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  RefreshCw,
  ShieldAlert,
} from 'lucide-react';

type VerificationState = 'verifying' | 'verified' | 'error';

function VerifyEmailContent() {
  const { isArabic } = useLanguage();
  const { showToast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();

  const id = searchParams.get('id') || '';
  const hash = searchParams.get('hash') || '';
  const expires = searchParams.get('expires') || '';
  const signature = searchParams.get('signature') || '';

  const [status, setStatus] = useState<VerificationState>('verifying');
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [resolvedEmail, setResolvedEmail] = useState<string>('');
  const [resendEmail, setResendEmail] = useState<string>('');
  const [resending, setResending] = useState(false);

  const startedKeyRef = useRef<string>('');
  const isArabicRef = useRef<boolean>(isArabic);
  isArabicRef.current = isArabic;
  const showToastRef = useRef(showToast);
  showToastRef.current = showToast;

  useEffect(() => {
    const verificationKey = `${id}|${hash}|${expires}|${signature}`;
    if (startedKeyRef.current === verificationKey) return;
    startedKeyRef.current = verificationKey;

    if (!id || !hash || !expires || !signature) {
      const invalidMsg = isArabicRef.current
        ? 'رابط التفعيل غير مكتمل أو غير صالح'
        : 'Verification link is incomplete or invalid';
      setStatus('error');
      setStatusMessage(invalidMsg);
      showToastRef.current({ message: invalidMsg, type: 'error', duration: 6000 });
      return;
    }

    (async () => {
      const res = await customerVerifyEmail({ id, hash, expires, signature });
      const arabic = isArabicRef.current;
      const msg = pickLocalizedApiMessage(res.message, arabic);

      if (res.email) {
        setResolvedEmail(res.email);
        setResendEmail(res.email);
      }

      if (res.success) {
        const successMsg =
          msg ||
          (arabic
            ? 'تم تفعيل بريدك الإلكتروني بنجاح! يمكنك الآن تسجيل الدخول'
            : 'Email verified successfully! You can now sign in.');
        setStatus('verified');
        setStatusMessage(successMsg);
        showToastRef.current({
          title: arabic ? 'تم تفعيل البريد الإلكتروني' : 'Email Verified',
          message: successMsg,
          type: 'success',
          duration: 6000,
        });
      } else {
        const failMsg =
          msg ||
          (arabic
            ? 'تعذر تفعيل البريد الإلكتروني. يرجى طلب رابط جديد'
            : 'Unable to verify your email address. Please request a new link.');
        setStatus('error');
        setStatusMessage(failMsg);
        showToastRef.current({
          message: failMsg,
          type: 'error',
          duration: 6500,
        });
      }
    })();
  }, [id, hash, expires, signature]);

  useEffect(() => {
    if (status !== 'verified') return;
    const targetLogin = resolvedEmail
      ? `/login?email=${encodeURIComponent(resolvedEmail)}`
      : '/login';
    const timer = setTimeout(() => {
      router.replace(targetLogin);
    }, 1400);
    return () => clearTimeout(timer);
  }, [status, resolvedEmail, router]);

  const handleResend = async (e: React.FormEvent) => {
    e.preventDefault();
    const target = resendEmail.trim();
    if (!target) {
      showToast({
        message: isArabic ? 'يرجى إدخال البريد الإلكتروني أولاً' : 'Please enter your email address first',
        type: 'error',
      });
      return;
    }

    setResending(true);
    try {
      const res = await customerResendVerification(target);
      const msg = pickLocalizedApiMessage(res.message, isArabic);
      if (res.success) {
        showToast({
          title: isArabic ? 'تم الإرسال' : 'Verification Link Sent',
          message:
            msg ||
            (isArabic
              ? 'تم إرسال رابط تفعيل جديد إلى بريدك الإلكتروني'
              : 'A new verification link has been sent to your email.'),
          type: 'success',
          duration: 6000,
        });
      } else {
        showToast({
          message: msg || (isArabic ? 'تعذر إرسال رابط التفعيل' : 'Could not resend verification link'),
          type: 'error',
        });
      }
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-surface-container-lowest via-surface-container-low to-surface-container-lowest">
      <div className="w-full max-w-md space-y-6 bg-surface-container-low/90 backdrop-blur-xl p-6 sm:p-10 rounded-3xl border border-surface-container-high/80 shadow-[0_20px_50px_rgba(0,0,0,0.15)] text-center">
        {status === 'verifying' && (
          <>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 text-primary border border-primary/20 mx-auto">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold text-on-surface">
                {isArabic ? 'جاري تفعيل البريد الإلكتروني...' : 'Verifying Your Email...'}
              </h1>
              <p className="text-sm text-on-surface-variant">
                {isArabic
                  ? 'لحظة واحدة بينما نتحقق من صحة رابط التفعيل الخاص بحسابك'
                  : 'One moment while we confirm your verification link.'}
              </p>
            </div>
          </>
        )}

        {status === 'verified' && (
          <>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-emerald-500/15 text-emerald-500 border border-emerald-500/25 mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold text-on-surface">
                {isArabic ? 'تم تفعيل حسابك بنجاح!' : 'Email Verified!'}
              </h1>
              <p className="text-sm text-on-surface-variant leading-relaxed">{statusMessage}</p>
            </div>
            <Link
              href={resolvedEmail ? `/login?email=${encodeURIComponent(resolvedEmail)}` : '/login'}
              className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-white font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all"
            >
              <span>{isArabic ? 'تسجيل الدخول الآن' : 'Sign In Now'}</span>
              {isArabic ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
            </Link>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-error/10 text-error border border-error/25 mx-auto">
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl font-extrabold text-on-surface">
                {isArabic ? 'تعذر تفعيل الحساب' : 'Verification Failed'}
              </h1>
              <p className="text-sm text-on-surface-variant leading-relaxed">{statusMessage}</p>
            </div>

            <form onSubmit={handleResend} noValidate className="space-y-3 text-start pt-2">
              <div className="relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 start-0 ps-3.5 flex items-center pointer-events-none text-on-surface-variant">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  type="email"
                  value={resendEmail}
                  onChange={(e) => setResendEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full ps-10 pe-4 py-3 rounded-xl bg-surface-container-lowest border border-surface-container-high text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={resending}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/25 transition-all disabled:opacity-60 cursor-pointer text-sm"
              >
                {resending ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
                <span>{isArabic ? 'إعادة إرسال رابط التفعيل' : 'Resend Verification Email'}</span>
              </button>
            </form>

            <div className="text-sm text-on-surface-variant pt-2">
              <Link href="/login" className="font-bold text-primary hover:underline">
                {isArabic ? 'العودة إلى تسجيل الدخول' : 'Back to Sign In'}
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      }
    >
      <VerifyEmailContent />
    </Suspense>
  );
}
