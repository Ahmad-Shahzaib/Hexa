'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { Calendar, ChevronDown, Loader2, MessageSquare, ShieldCheck } from 'lucide-react';
import ConversationThread from './ConversationThread';
import InquiryProgress from './InquiryProgress';
import { CustomerInquiry, pickLocalizedApiMessage } from '@/lib/customerAuth';
import { SupportConversation, supportInquiryMessage, supportInquiryThread } from '@/lib/customerSupport';

interface Props {
  inquiry: CustomerInquiry;
  isArabic: boolean;
  unread: number;
  openThread?: boolean;
  onChanged: () => void;
}

/** One quote / inquiry: where it is (progress), what was asked, and a direct line to the team. */
export default function InquiryCard({ inquiry, isArabic, unread, openThread, onChanged }: Props) {
  const [open, setOpen] = useState<boolean>(Boolean(openThread));
  const [thread, setThread] = useState<SupportConversation | null>(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(
    async (silent = false) => {
      if (!silent) setLoading(true);
      const res = await supportInquiryThread(inquiry.id);
      if (res.success) setThread(res.data ?? null);
      if (!silent) {
        setLoading(false);
        onChanged(); // opening a thread marks it as read
      }
    },
    [inquiry.id, onChanged]
  );

  useEffect(() => {
    if (open) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const timer = window.setInterval(() => document.visibilityState === 'visible' && load(true), 20000);
    return () => window.clearInterval(timer);
  }, [open, load]);

  const send = async (text: string, files: File[]) => {
    const res = await supportInquiryMessage(inquiry.id, text, files);
    if (res.success && res.data) {
      setThread(res.data);
      onChanged();
      return { success: true };
    }
    return { success: false, message: pickLocalizedApiMessage(res.message, isArabic) };
  };

  return (
    <div className="rounded-2xl bg-surface-container-low border border-surface-container-high/80 hover:border-primary/40 transition-all shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-mono text-xs font-bold px-2.5 py-1 rounded bg-surface-container-high text-on-surface" dir="ltr">{inquiry.reference}</span>
            <span className="text-xs text-on-surface-variant flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(inquiry.created_at).toLocaleDateString(isArabic ? 'ar-SA' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' })}
            </span>
          </div>
        </div>

        <InquiryProgress status={inquiry.status} isArabic={isArabic} />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs sm:text-sm">
          <div>
            <span className="block text-on-surface-variant text-[11px] mb-0.5">{isArabic ? 'نوع المشروع' : 'Project type'}</span>
            <span className="font-bold text-on-surface capitalize">{inquiry.project_type || '—'}</span>
          </div>
          <div>
            <span className="block text-on-surface-variant text-[11px] mb-0.5">{isArabic ? 'التدفق المحسوب (CFM)' : 'Calculated airflow (CFM)'}</span>
            <span className="font-bold text-primary">{inquiry.calculated_cfm ? `${inquiry.calculated_cfm} CFM` : '—'}</span>
          </div>
          <div>
            <span className="block text-on-surface-variant text-[11px] mb-0.5">{isArabic ? 'الموديل المقترح' : 'Suggested model'}</span>
            <span className="font-bold text-on-surface">{inquiry.suggested_model || '—'}</span>
          </div>
          <div>
            <span className="block text-on-surface-variant text-[11px] mb-0.5">{isArabic ? 'المدينة' : 'City'}</span>
            <span className="font-medium text-on-surface">{inquiry.city || '—'}</span>
          </div>
        </div>

        {inquiry.message && (
          <div className="p-3 rounded-xl bg-surface-container-lowest border border-surface-container-high/40 text-xs text-on-surface-variant">
            <span className="font-bold text-on-surface block mb-1">{isArabic ? 'ما كتبته في طلبك:' : 'What you wrote:'}</span>
            {inquiry.message}
          </div>
        )}

        {inquiry.admin_notes && (
          <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 text-xs text-on-surface">
            <span className="font-bold text-primary mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              {isArabic ? 'ملاحظات فريق HEX' : 'Notes from the HEX team'}
            </span>
            <span className="whitespace-pre-line">{inquiry.admin_notes}</span>
          </div>
        )}

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
            open ? 'bg-surface-container-high text-on-surface' : 'bg-primary text-white shadow-md shadow-primary/20 hover:bg-primary/90'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>{open ? (isArabic ? 'إخفاء المراسلات' : 'Hide messages') : isArabic ? 'راسل فريقنا بخصوص هذا الطلب' : 'Message our team about this request'}</span>
          {unread > 0 && !open && (
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-white text-primary text-[11px] font-black inline-flex items-center justify-center">{unread}</span>
          )}
          <ChevronDown className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {open && (
        <div className="border-t border-surface-container-high/60 bg-surface-container/40 p-4 sm:p-5">
          {loading && !thread ? (
            <div className="py-8 flex justify-center">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : (
            <ConversationThread
              conversation={thread}
              isArabic={isArabic}
              compact
              placeholder={isArabic ? 'اكتب سؤالك أو معلومة إضافية عن هذا الطلب…' : 'Write your question or extra details about this request…'}
              onSend={send}
            />
          )}
        </div>
      )}
    </div>
  );
}
