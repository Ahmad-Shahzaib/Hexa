'use client';

import React from 'react';
import { Check, XCircle } from 'lucide-react';

type InquiryStatus = 'new' | 'contacted' | 'boq_sent' | 'closed' | 'cancelled';

const STEPS: Array<{ key: Exclude<InquiryStatus, 'cancelled'>; en: string; ar: string; hintEn: string; hintAr: string }> = [
  { key: 'new', en: 'Received', ar: 'تم الاستلام', hintEn: 'We received your request and our engineers are looking at it.', hintAr: 'استلمنا طلبك ويقوم مهندسونا بمراجعته.' },
  { key: 'contacted', en: 'Under review', ar: 'قيد المراجعة', hintEn: 'Our team has contacted you or is preparing your answer.', hintAr: 'تواصل معك فريقنا أو يجهّز الرد على طلبك.' },
  { key: 'boq_sent', en: 'Quotation sent', ar: 'تم إرسال العرض', hintEn: 'Your quotation is ready and has been sent to you. Please review it.', hintAr: 'عرض السعر جاهز وتم إرساله إليك. نرجو مراجعته.' },
  { key: 'closed', en: 'Completed', ar: 'مكتمل', hintEn: 'This request is completed. Thank you for choosing HEX.', hintAr: 'اكتمل هذا الطلب. شكراً لاختياركم HEX.' },
];

/** A four-step tracker so a new customer sees where their request is and what happens next. */
export default function InquiryProgress({ status, isArabic, compact }: { status: InquiryStatus; isArabic: boolean; compact?: boolean }) {
  if (status === 'cancelled') {
    return (
      <div className="flex items-center gap-2 rounded-xl bg-error/10 border border-error/20 px-3 py-2 text-xs font-bold text-error">
        <XCircle className="w-4 h-4" />
        {isArabic ? 'تم إلغاء هذا الطلب' : 'This request was cancelled'}
      </div>
    );
  }

  const current = Math.max(0, STEPS.findIndex((s) => s.key === status));

  return (
    <div className="space-y-2">
      <ol className="flex items-start">
        {STEPS.map((s, i) => {
          const done = i < current || status === 'closed';
          const active = i === current && status !== 'closed';
          return (
            <li key={s.key} className="flex-1 flex flex-col items-center text-center relative">
              {i > 0 && (
                <span
                  className={`absolute top-3.5 -z-0 h-0.5 ${isArabic ? 'right-1/2 left-[-50%]' : 'left-[-50%] right-1/2'} ${i <= current || status === 'closed' ? 'bg-primary' : 'bg-surface-container-high'}`}
                  aria-hidden
                />
              )}
              <span
                className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-black border-2 transition-colors ${
                  done
                    ? 'bg-primary border-primary text-white'
                    : active
                    ? 'bg-white border-primary text-primary ring-4 ring-primary/15'
                    : 'bg-surface-container-lowest border-surface-container-high text-on-surface-variant'
                }`}
              >
                {done ? <Check className="w-3.5 h-3.5" /> : i + 1}
              </span>
              <span className={`mt-1.5 text-[10.5px] sm:text-xs leading-tight font-bold px-0.5 ${active || done ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                {isArabic ? s.ar : s.en}
              </span>
            </li>
          );
        })}
      </ol>
      {!compact && (
        <p className="text-xs text-on-surface-variant text-center sm:text-start">
          <span className="font-bold text-on-surface">{isArabic ? 'الآن: ' : 'Right now: '}</span>
          {isArabic ? STEPS[current].hintAr : STEPS[current].hintEn}
        </p>
      )}
    </div>
  );
}
