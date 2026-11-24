'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Download, Loader2, Paperclip, Send, X } from 'lucide-react';
import {
  SUPPORT_MAX_FILES,
  SUPPORT_MAX_MB,
  SupportAttachment,
  SupportConversation,
  checkFiles,
  supportDownloadAttachment,
} from '@/lib/customerSupport';

export function statusStyle(status: string): string {
  switch (status) {
    case 'open':
      return 'bg-sky-500/10 text-sky-600 border-sky-500/25';
    case 'in_progress':
      return 'bg-amber-500/10 text-amber-600 border-amber-500/25';
    case 'waiting_customer':
      return 'bg-primary/10 text-primary border-primary/25';
    case 'resolved':
      return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/25';
    default:
      return 'bg-surface-container-high text-on-surface-variant border-surface-container-high';
  }
}

export function StatusChip({ conversation, isArabic }: { conversation: Pick<SupportConversation, 'status' | 'status_ar' | 'status_en'>; isArabic: boolean }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${statusStyle(conversation.status)}`}>
      {isArabic ? conversation.status_ar : conversation.status_en}
    </span>
  );
}

interface Props {
  conversation: SupportConversation | null; // null: an inquiry nobody has written to yet
  isArabic: boolean;
  placeholder?: string;
  onSend: (message: string, files: File[]) => Promise<{ success: boolean; message?: string }>;
  onResolve?: () => Promise<void>;
  compact?: boolean;
}

/** The messages of one conversation + the reply box. */
export default function ConversationThread({ conversation, isArabic, placeholder, onSend, onResolve, compact }: Props) {
  const [text, setText] = useState('');
  const [files, setFiles] = useState<File[]>([]);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resolving, setResolving] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const messages = conversation?.messages ?? [];

  // keep the newest message in view
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'nearest' });
  }, [messages.length, conversation?.id]);

  const fmt = (iso: string) =>
    new Date(iso).toLocaleString(isArabic ? 'ar-SA' : 'en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

  const pickFiles = (list: FileList | null) => {
    if (!list) return;
    const res = checkFiles(files, Array.from(list), isArabic);
    setFiles(res.files);
    setError(res.error ?? null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const send = async () => {
    const body = text.trim();
    if (!body || sending) return;
    setSending(true);
    setError(null);
    const res = await onSend(body, files);
    setSending(false);
    if (res.success) {
      setText('');
      setFiles([]);
    } else {
      setError(res.message || (isArabic ? 'تعذر الإرسال، حاول مرة أخرى' : 'Could not send. Please try again.'));
    }
  };

  const download = async (att: SupportAttachment) => {
    if (!conversation) return;
    const ok = await supportDownloadAttachment(conversation.id, att);
    if (!ok) setError(isArabic ? 'تعذر تنزيل الملف' : 'Could not download the file');
  };

  const closed = conversation?.status === 'resolved' || conversation?.status === 'closed';

  return (
    <div className="flex flex-col gap-3">
      <div className={`flex flex-col gap-2.5 rounded-2xl bg-surface-container-lowest border border-surface-container-high/60 p-3 sm:p-4 overflow-y-auto ${compact ? 'max-h-72' : 'max-h-[26rem]'}`}>
        {messages.length === 0 ? (
          <p className="text-center text-xs sm:text-sm text-on-surface-variant py-6">
            {isArabic ? 'لا توجد رسائل بعد. اكتب رسالتك أدناه وسيرد عليك فريقنا قريباً.' : 'No messages yet. Write your message below and our team will reply soon.'}
          </p>
        ) : (
          messages.map((m) => {
            if (m.sender_type === 'system') {
              return (
                <p key={m.id} className="self-center text-[11px] text-on-surface-variant bg-surface-container-high/50 rounded-full px-3 py-1 text-center">
                  {m.body}
                </p>
              );
            }
            const mine = m.sender_type === 'customer';
            return (
              <div key={m.id} className={`max-w-[86%] sm:max-w-[75%] flex flex-col gap-1 ${mine ? 'self-end items-end' : 'self-start items-start'}`}>
                <span className="text-[10.5px] text-on-surface-variant px-1">
                  <strong className="text-on-surface">{mine ? (isArabic ? 'أنت' : 'You') : m.sender_name || 'HEX'}</strong> · {fmt(m.created_at)}
                  {m.via === 'email' && (isArabic ? ' · عبر البريد' : ' · via email')}
                </span>
                <div
                  className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap break-words ${
                    mine
                      ? 'bg-primary text-white rounded-te-md'
                      : 'bg-surface-container-high text-on-surface rounded-ts-md'
                  }`}
                >
                  {m.body}
                </div>
                {m.attachments.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {m.attachments.map((a) => (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => download(a)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container border border-surface-container-high text-[11px] font-semibold text-on-surface hover:border-primary/50 transition-colors cursor-pointer"
                      >
                        <Download className="w-3 h-3 text-primary" />
                        <span className="max-w-[10rem] truncate" dir="ltr">{a.name}</span>
                        <span className="text-on-surface-variant">{a.size_label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })
        )}
        <div ref={endRef} />
      </div>

      {closed && (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-3 py-2 text-xs text-emerald-700">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <CheckCircle2 className="w-4 h-4" />
            {isArabic ? 'تم حل هذا الطلب. إذا احتجت شيئاً آخر فاكتب رداً وسيُعاد فتحه تلقائياً.' : 'This request is marked as resolved. Write a reply if you need more help and it reopens automatically.'}
          </span>
        </div>
      )}

      {/* reply box */}
      <div className="rounded-2xl border border-surface-container-high bg-surface-container-low p-3 space-y-2.5">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') send();
          }}
          rows={compact ? 2 : 3}
          maxLength={5000}
          placeholder={placeholder || (isArabic ? 'اكتب رسالتك هنا…' : 'Write your message here…')}
          className="w-full resize-y rounded-xl bg-surface-container-lowest border border-surface-container-high px-3 py-2.5 text-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
        />

        {files.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {files.map((f, i) => (
              <span key={`${f.name}-${i}`} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface-container text-[11px] font-semibold text-on-surface">
                <Paperclip className="w-3 h-3 text-primary" />
                <span className="max-w-[9rem] truncate" dir="ltr">{f.name}</span>
                <button type="button" onClick={() => setFiles(files.filter((_, idx) => idx !== i))} aria-label="remove" className="text-on-surface-variant hover:text-error cursor-pointer">
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {error && <p className="text-xs font-semibold text-error">{error}</p>}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <input ref={fileRef} type="file" multiple className="hidden" onChange={(e) => pickFiles(e.target.files)} />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-container hover:bg-surface-container-high text-xs font-bold text-on-surface transition-colors cursor-pointer"
            >
              <Paperclip className="w-3.5 h-3.5" />
              {isArabic ? 'إرفاق ملف' : 'Attach file'}
            </button>
            <span className="hidden sm:inline text-[11px] text-on-surface-variant">
              {isArabic ? `حتى ${SUPPORT_MAX_FILES} ملفات، ${SUPPORT_MAX_MB} ميجابايت لكل ملف` : `Up to ${SUPPORT_MAX_FILES} files, ${SUPPORT_MAX_MB} MB each`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {onResolve && conversation && !closed && (
              <button
                type="button"
                disabled={resolving}
                onClick={async () => {
                  setResolving(true);
                  await onResolve();
                  setResolving(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-emerald-500/40 text-emerald-700 hover:bg-emerald-500/10 text-xs font-bold transition-colors cursor-pointer disabled:opacity-60"
              >
                {resolving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                {isArabic ? 'تم حل مشكلتي' : 'Mark as solved'}
              </button>
            )}
            <button
              type="button"
              onClick={send}
              disabled={sending || !text.trim()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-white text-xs sm:text-sm font-bold shadow-sm hover:bg-primary/90 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 rtl:-scale-x-100" />}
              {isArabic ? 'إرسال' : 'Send'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
