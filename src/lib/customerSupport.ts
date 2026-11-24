import { getApiBaseUrl } from './api';
import { getStoredCustomerToken } from './customerAuth';

export interface SupportAttachment {
  id: number;
  name: string;
  size: number;
  size_label: string;
  mime: string | null;
}

export interface SupportMessage {
  id: number;
  sender_type: 'customer' | 'staff' | 'system';
  sender_name: string | null;
  body: string;
  via: string;
  created_at: string;
  attachments: SupportAttachment[];
}

export type SupportStatus = 'open' | 'in_progress' | 'waiting_customer' | 'resolved' | 'closed';

export interface SupportConversation {
  id: number;
  reference: string;
  type: 'ticket' | 'inquiry';
  subject: string;
  category: string | null;
  category_en: string;
  category_ar: string;
  status: SupportStatus;
  status_en: string;
  status_ar: string;
  unread: number;
  consultation_quote_id: number | null;
  last_message_preview: string | null;
  last_message_from: string | null;
  last_message_at: string;
  created_at: string;
  messages?: SupportMessage[];
  can_reply?: boolean;
  assignee?: string | null;
}

export const SUPPORT_CATEGORIES: Array<{ value: string; en: string; ar: string }> = [
  { value: 'product_question', en: 'Product question', ar: 'سؤال عن منتج' },
  { value: 'quote_order', en: 'Quote or order', ar: 'عرض سعر أو طلب' },
  { value: 'technical_support', en: 'Technical support', ar: 'دعم فني' },
  { value: 'warranty', en: 'Warranty', ar: 'الضمان' },
  { value: 'other', en: 'Other', ar: 'أخرى' },
];

export const SUPPORT_MAX_FILES = 5;
export const SUPPORT_MAX_MB = 10;

type ApiResult<T> = { success: boolean; data?: T; message?: string; unread?: number; status?: number };

async function call<T>(path: string, init: RequestInit & { json?: unknown; form?: FormData } = {}): Promise<ApiResult<T>> {
  const token = getStoredCustomerToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  const headers: Record<string, string> = { Accept: 'application/json', Authorization: `Bearer ${token}` };
  let body: BodyInit | undefined;
  if (init.form) {
    body = init.form; // the browser sets the multipart boundary itself
  } else if (init.json !== undefined) {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(init.json);
  }

  try {
    const res = await fetch(`${getApiBaseUrl()}${path}`, { method: init.method || 'GET', headers, body, cache: 'no-store' });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const firstError = data?.errors ? (Object.values(data.errors)[0] as string[] | undefined)?.[0] : undefined;
      return { success: false, message: firstError || data?.message || 'Request failed', status: res.status };
    }
    return { success: true, data: data.data, unread: data.unread, message: data.message };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error' };
  }
}

function buildForm(fields: Record<string, string | undefined>, files: File[]): FormData {
  const form = new FormData();
  Object.entries(fields).forEach(([k, v]) => {
    if (v !== undefined) form.append(k, v);
  });
  files.forEach((f) => form.append('attachments[]', f));
  return form;
}

export const supportList = () => call<SupportConversation[]>('/customer/conversations');

export const supportUnread = () => call<never>('/customer/conversations/unread-count');

export const supportGet = (id: number) => call<SupportConversation>(`/customer/conversations/${id}`);

export const supportCreate = (payload: { subject: string; category: string; message: string }, files: File[]) =>
  call<SupportConversation>('/customer/conversations', { method: 'POST', form: buildForm(payload, files) });

export const supportReply = (id: number, message: string, files: File[]) =>
  call<SupportConversation>(`/customer/conversations/${id}/messages`, { method: 'POST', form: buildForm({ message }, files) });

export const supportResolve = (id: number) => call<SupportConversation>(`/customer/conversations/${id}/resolve`, { method: 'POST' });

export const supportInquiryThread = (quoteId: number) => call<SupportConversation | null>(`/customer/inquiries/${quoteId}/conversation`);

export const supportInquiryMessage = (quoteId: number, message: string, files: File[]) =>
  call<SupportConversation>(`/customer/inquiries/${quoteId}/conversation/messages`, { method: 'POST', form: buildForm({ message }, files) });

/** Download one attachment (the file is private, so it is fetched with the login token). */
export async function supportDownloadAttachment(conversationId: number, attachment: SupportAttachment): Promise<boolean> {
  const token = getStoredCustomerToken();
  if (!token) return false;
  try {
    const res = await fetch(`${getApiBaseUrl()}/customer/conversations/${conversationId}/attachments/${attachment.id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return false;
    const url = URL.createObjectURL(await res.blob());
    const a = document.createElement('a');
    a.href = url;
    a.download = attachment.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    return true;
  } catch {
    return false;
  }
}

/** Validate files on the customer's side before uploading (same limits as the server). */
export function checkFiles(current: File[], added: File[], isArabic: boolean): { files: File[]; error?: string } {
  const all = [...current, ...added];
  if (all.length > SUPPORT_MAX_FILES) {
    return { files: current, error: isArabic ? `الحد الأقصى ${SUPPORT_MAX_FILES} ملفات` : `At most ${SUPPORT_MAX_FILES} files` };
  }
  const tooBig = added.find((f) => f.size > SUPPORT_MAX_MB * 1024 * 1024);
  if (tooBig) {
    return { files: current, error: isArabic ? `الملف «${tooBig.name}» أكبر من ${SUPPORT_MAX_MB} ميجابايت` : `“${tooBig.name}” is larger than ${SUPPORT_MAX_MB} MB` };
  }
  return { files: all };
}
