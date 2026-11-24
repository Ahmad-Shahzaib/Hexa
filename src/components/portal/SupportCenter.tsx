'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, FileText, LifeBuoy, Loader2, MessageSquarePlus, Paperclip, Send, X } from 'lucide-react';
import ConversationThread, { StatusChip } from './ConversationThread';
import {
  SUPPORT_CATEGORIES,
  SUPPORT_MAX_FILES,
  SUPPORT_MAX_MB,
  SupportConversation,
  checkFiles,
  supportCreate,
  supportGet,
  supportReply,
  supportResolve,
} from '@/lib/customerSupport';
import { pickLocalizedApiMessage } from '@/lib/customerAuth';

interface Props {
  conversations: SupportConversation[];
  loading: boolean;
  isArabic: boolean;
  initialId?: number | null;
  startNew?: boolean;
  onChanged: () => void;
  notify: (message: string, type: 'success' | 'error' | 'info') => void;
}

function relTime(iso: string, isArabic: boolean): string {
  const d = new Date(iso);
  const mins = Math.round((Date.now() - d.getTime()) / 60000);
  if (mins < 1) return isArabic ? 'الآن' : 'just now';
  if (mins < 60) return isArabic ? `منذ ${mins} د` : `${mins}m ago`;
  const hrs = Math.round(mins / 60);
  if (hrs < 24) return isArabic ? `منذ ${hrs} س` : `${hrs}h ago`;
  return d.toLocaleDateString(isArabic ? 'ar-SA' : 'en-GB', { day: 'numeric', month: 'short' });
}

export default function SupportCenter({ conversations, loading, isArabic, initialId, startNew, onChanged, notify }: Props) {
  const [selectedId, setSelectedId] = useState<number | null>(initialId ?? null);
  const [detail, setDetail] = useState<SupportConversation | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [creating, setCreating] = useState<boolean>(Boolean(startNew));

  // new request form
  const [category, setCategory] = useState('product_question');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const openConversation = useCallback(
    async (id: number, silent = false) => {
      if (!silent) setLoadingDetail(true);
      const res = await supportGet(id);
      if (res.success && res.data) {
        setDetail(res.data);
        if (!silent) onChanged(); // the server marked it as read
      }
      if (!silent) setLoadingDetail(false);
    },
    [onChanged]
  );

  useEffect(() => {
    if (selectedId) openConversation(selectedId);
    else setDetail(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  // new replies from the team show up without a reload
  useEffect(() => {
    if (!selectedId) return;
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') openConversation(selectedId, true);
    }, 20000);
    return () => window.clearInterval(timer);
  }, [selectedId, openConversation]);

  const select = (id: number) => {
    setCreating(false);
    setSelectedId(id);
  };

  const handleSend = async (text: string, attachments: File[]) => {
    if (!detail) return { success: false };
    const res = await supportReply(detail.id, text, attachments);
    if (res.success && res.data) {
      setDetail(res.data);
      onChanged();
      return { success: true };
    }
    return { success: false, message: pickLocalizedApiMessage(res.message, isArabic) };
  };

  const handleResolve = async () => {
    if (!detail) return;
    const res = await supportResolve(detail.id);
    if (res.success && res.data) {
      setDetail(res.data);
      onChanged();
      notify(isArabic ? 'شكراً لك! تم وضع علامة «محلولة»' : 'Thank you! Marked as solved', 'success');
    }
  };

  const submitNew = async () => {
    setFormError(null);
    if (subject.trim().length < 3) {
      setFormError(isArabic ? 'اكتب موضوعاً قصيراً (3 أحرف على الأقل)' : 'Please write a short subject (at least 3 characters)');
      return;
    }
    if (message.trim().length < 3) {
      setFormError(isArabic ? 'اكتب تفاصيل طلبك' : 'Please describe your request');
      return;
    }
    setSubmitting(true);
    const res = await supportCreate({ subject: subject.trim(), category, message: message.trim() }, files);
    setSubmitting(false);
    if (res.success && res.data) {
      notify(isArabic ? 'تم إرسال طلبك. سنرد عليك قريباً.' : 'Request sent. We will reply soon.', 'success');
      setSubject('');
      setMessage('');
      setFiles([]);
      setCreating(false);
      onChanged();
      setSelectedId(res.data.id);
    } else {
      setFormError(pickLocalizedApiMessage(res.message, isArabic));
    }
  };

  const showRightPane = creating || selectedId !== null;

  return (
    <div className="space-y-4">
      {/* friendly intro */}
      <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <span className="mt-0.5 w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
            <LifeBuoy className="w-5 h-5" />
          </span>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-on-surface">{isArabic ? 'الدعم والمراسلات' : 'Support & messages'}</h2>
            <p className="text-xs sm:text-sm text-on-surface-variant">
              {isArabic
                ? 'اسأل فريق HEX عن منتج أو طلب أو ضمان. نرد عادةً خلال يوم عمل، وستصلك الردود هنا وعلى بريدك.'
                : 'Ask the HEX team about a product, an order or your warranty. We usually reply within one business day, here and by email.'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setCreating(true);
            setSelectedId(null);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white font-bold text-sm shadow-md shadow-primary/20 hover:bg-primary/90 transition-colors cursor-pointer"
        >
          <MessageSquarePlus className="w-4 h-4" />
          {isArabic ? 'طلب دعم جديد' : 'New support request'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[minmax(250px,340px)_1fr] gap-4 items-start">
        {/* list */}
        <div className={`${showRightPane ? 'hidden md:block' : ''} space-y-2`}>
          {loading ? (
            <div className="py-10 flex justify-center">
              <Loader2 className="w-7 h-7 animate-spin text-primary" />
            </div>
          ) : conversations.length === 0 ? (
            <div className="p-6 text-center rounded-2xl bg-surface-container-low border border-surface-container-high/60 space-y-2">
              <p className="font-bold text-sm text-on-surface">{isArabic ? 'لا توجد رسائل بعد' : 'No messages yet'}</p>
              <p className="text-xs text-on-surface-variant">
                {isArabic ? 'اضغط «طلب دعم جديد» لتكتب لنا.' : 'Press “New support request” to write to us.'}
              </p>
            </div>
          ) : (
            conversations.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => select(c.id)}
                className={`w-full text-start p-3.5 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                  selectedId === c.id
                    ? 'bg-primary/5 border-primary/50 shadow-sm'
                    : 'bg-surface-container-low border-surface-container-high/80 hover:border-primary/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 min-w-0">
                    {c.unread > 0 && <span className="w-2.5 h-2.5 rounded-full bg-primary shrink-0" aria-label="unread" />}
                    <span className={`text-sm truncate ${c.unread > 0 ? 'font-black' : 'font-bold'} text-on-surface`}>{c.subject}</span>
                  </span>
                  <span className="text-[10.5px] text-on-surface-variant shrink-0">{relTime(c.last_message_at, isArabic)}</span>
                </div>
                {c.last_message_preview && <p className="text-xs text-on-surface-variant line-clamp-2">{c.last_message_preview}</p>}
                <div className="flex items-center gap-2 flex-wrap">
                  <StatusChip conversation={c} isArabic={isArabic} />
                  <span className="font-mono text-[10px] text-on-surface-variant" dir="ltr">{c.reference}</span>
                  {c.type === 'inquiry' && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-on-surface-variant">
                      <FileText className="w-3 h-3" />
                      {isArabic ? 'عرض سعر' : 'Quote'}
                    </span>
                  )}
                </div>
              </button>
            ))
          )}
        </div>

        {/* right pane */}
        <div className={`${showRightPane ? '' : 'hidden md:block'} min-w-0`}>
          {creating ? (
            <div className="rounded-2xl bg-surface-container-low border border-surface-container-high/80 p-4 sm:p-5 space-y-4">
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => setCreating(false)} className="md:hidden p-1.5 rounded-lg hover:bg-surface-container-high cursor-pointer" aria-label="back">
                  <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                </button>
                <h3 className="font-bold text-base text-on-surface">{isArabic ? 'طلب دعم جديد' : 'New support request'}</h3>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-on-surface">{isArabic ? '1. ما نوع طلبك؟' : '1. What is it about?'}</label>
                <div className="flex flex-wrap gap-2">
                  {SUPPORT_CATEGORIES.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setCategory(c.value)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                        category === c.value ? 'bg-primary text-white border-primary' : 'bg-surface-container-lowest text-on-surface border-surface-container-high hover:border-primary/50'
                      }`}
                    >
                      {isArabic ? c.ar : c.en}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-on-surface" htmlFor="support-subject">
                  {isArabic ? '2. موضوع قصير' : '2. A short subject'}
                </label>
                <input
                  id="support-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  maxLength={150}
                  placeholder={isArabic ? 'مثال: أحتاج كتالوج مروحة AHS 120' : 'e.g. I need the datasheet for fan AHS 120'}
                  className="w-full rounded-xl bg-surface-container-lowest border border-surface-container-high px-3 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-on-surface" htmlFor="support-message">
                  {isArabic ? '3. اشرح طلبك' : '3. Tell us more'}
                </label>
                <textarea
                  id="support-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  maxLength={5000}
                  placeholder={isArabic ? 'اكتب التفاصيل: ماذا تحتاج؟ ما رقم الطلب أو الموديل؟' : 'Write the details: what do you need? Which order or model?'}
                  className="w-full resize-y rounded-xl bg-surface-container-lowest border border-surface-container-high px-3 py-2.5 text-sm text-on-surface focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>

              <div className="space-y-2">
                <input
                  ref={fileRef}
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    const res = checkFiles(files, Array.from(e.target.files || []), isArabic);
                    setFiles(res.files);
                    setFormError(res.error ?? null);
                    if (fileRef.current) fileRef.current.value = '';
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-xs font-bold text-on-surface transition-colors cursor-pointer"
                >
                  <Paperclip className="w-3.5 h-3.5" />
                  {isArabic ? 'إرفاق صور أو مخططات (اختياري)' : 'Attach photos or drawings (optional)'}
                </button>
                <span className="ms-2 text-[11px] text-on-surface-variant">
                  {isArabic ? `حتى ${SUPPORT_MAX_FILES} ملفات، ${SUPPORT_MAX_MB} ميجابايت لكل ملف` : `Up to ${SUPPORT_MAX_FILES} files, ${SUPPORT_MAX_MB} MB each`}
                </span>
                {files.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {files.map((f, i) => (
                      <span key={`${f.name}-${i}`} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container text-[11px] font-semibold text-on-surface">
                        <Paperclip className="w-3 h-3 text-primary" />
                        <span className="max-w-[10rem] truncate" dir="ltr">{f.name}</span>
                        <button type="button" onClick={() => setFiles(files.filter((_, idx) => idx !== i))} className="text-on-surface-variant hover:text-error cursor-pointer" aria-label="remove">
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {formError && <p className="text-xs font-semibold text-error">{formError}</p>}

              <div className="flex items-center justify-end gap-2">
                <button type="button" onClick={() => setCreating(false)} className="px-4 py-2 rounded-xl text-sm font-bold text-on-surface-variant hover:bg-surface-container-high cursor-pointer">
                  {isArabic ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={submitNew}
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white font-bold text-sm shadow-md shadow-primary/20 hover:bg-primary/90 transition-colors cursor-pointer disabled:opacity-60"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 rtl:-scale-x-100" />}
                  {isArabic ? 'إرسال الطلب' : 'Send request'}
                </button>
              </div>
            </div>
          ) : selectedId ? (
            <div className="rounded-2xl bg-surface-container-low border border-surface-container-high/80 p-4 sm:p-5 space-y-3">
              {loadingDetail && !detail ? (
                <div className="py-12 flex justify-center">
                  <Loader2 className="w-7 h-7 animate-spin text-primary" />
                </div>
              ) : detail ? (
                <>
                  <div className="flex items-start gap-2">
                    <button type="button" onClick={() => setSelectedId(null)} className="md:hidden mt-0.5 p-1.5 rounded-lg hover:bg-surface-container-high cursor-pointer" aria-label="back">
                      <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                    </button>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-base sm:text-lg text-on-surface break-words">{detail.subject}</h3>
                      <div className="flex items-center gap-2 flex-wrap mt-1">
                        <StatusChip conversation={detail} isArabic={isArabic} />
                        <span className="font-mono text-[11px] text-on-surface-variant" dir="ltr">{detail.reference}</span>
                        <span className="text-[11px] text-on-surface-variant">{isArabic ? detail.category_ar : detail.category_en}</span>
                        {detail.assignee && (
                          <span className="text-[11px] text-on-surface-variant">
                            · {isArabic ? 'المسؤول:' : 'Handled by'} {detail.assignee}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <ConversationThread
                    conversation={detail}
                    isArabic={isArabic}
                    onSend={handleSend}
                    onResolve={detail.type === 'ticket' ? handleResolve : undefined}
                  />
                </>
              ) : null}
            </div>
          ) : (
            <div className="hidden md:flex flex-col items-center justify-center text-center rounded-2xl border border-dashed border-surface-container-high p-10 text-on-surface-variant gap-2">
              <LifeBuoy className="w-8 h-8 text-primary/60" />
              <p className="text-sm font-semibold">{isArabic ? 'اختر محادثة من القائمة أو ابدأ طلب دعم جديد' : 'Pick a conversation from the list or start a new request'}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
