import { getApiBaseUrl } from './api';

export interface CustomerUser {
  id: number;
  name: string;
  email: string;
  company?: string | null;
  phone?: string | null;
  user_type: string;
  role: string;
  /** True when this login belongs to a distributor (their home is the distributor portal). */
  is_distributor?: boolean;
  quotes_count?: number;
  saved_calculations_count?: number;
  created_at: string;
  last_login_at?: string | null;
}

export interface CustomerInquiry {
  id: number;
  reference: string;
  source: string;
  name: string;
  phone: string;
  email?: string | null;
  company?: string | null;
  city?: string | null;
  project_type: string;
  suggested_model?: string | null;
  calculated_cfm?: number | null;
  message?: string | null;
  status: 'new' | 'contacted' | 'boq_sent' | 'closed' | 'cancelled';
  admin_notes?: string | null;
  created_at: string;
}

export interface CustomerNotification {
  id: number;
  quote_id: number;
  reference: string;
  status: 'new' | 'contacted' | 'boq_sent' | 'closed' | 'cancelled';
  old_status: string | null;
  title_ar: string;
  title_en: string;
  body_ar: string;
  body_en: string;
  message: string | null;
  is_read: boolean;
  created_at: string;
}
export interface SavedCfmCalculation {
  id: number;
  user_id: number;
  room_type: string;
  room_name?: string | null;
  length: number;
  width: number;
  height: number;
  unit: string;
  volume_m3?: number | null;
  required_ach?: number | null;
  calculated_cfm: number;
  suggested_model?: string | null;
  notes?: string | null;
  created_at: string;
}

export interface CustomerPdfExport {
  id: number;
  reference: string;
  report_title: string;
  room_type: string;
  room_name?: string | null;
  length: number;
  width: number;
  height: number;
  volume_m3?: number | null;
  required_ach?: number | null;
  calculated_cfm: number;
  suggested_model?: string | null;
  matched_models?: string[];
  has_pdf_file?: boolean;
  created_at: string;
}

const TOKEN_KEY = 'hex_customer_token';

export function getStoredCustomerToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredCustomerToken(token: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(TOKEN_KEY, token);
}

export function removeStoredCustomerToken(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(TOKEN_KEY);
}

/**
 * Extract single-language message from backend "Arabic / English" string
 */
export function pickLocalizedApiMessage(message: string | undefined, isArabic: boolean): string {
  if (!message) return '';
  const parts = message.split(' / ');
  if (parts.length >= 2) {
    return isArabic ? parts[0].trim() : parts.slice(1).join(' / ').trim();
  }
  return message;
}

/**
 * Register a new customer
 */
export async function customerRegister(payload: {
  name: string;
  email: string;
  company?: string;
  phone: string;
  password: string;
}): Promise<{
  success: boolean;
  token?: string;
  user?: CustomerUser;
  requires_verification?: boolean;
  mail_sent?: boolean;
  email?: string;
  message?: string;
}> {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      const errors = data.errors as Record<string, string[]> | undefined;
      const firstError = errors ? Object.values(errors)?.[0]?.[0] : undefined;
      const msg = firstError || data.message || 'Registration failed';
      return { success: false, message: msg };
    }

    if (data.token && !data.requires_verification) {
      setStoredCustomerToken(data.token);
    }
    return {
      success: true,
      token: data.token,
      user: data.user,
      requires_verification: Boolean(data.requires_verification),
      mail_sent: data.mail_sent,
      email: data.email || payload.email,
      message: data.message,
    };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error during registration' };
  }
}

/**
 * Login customer
 */
export async function customerLogin(payload: {
  email: string;
  password: string;
}): Promise<{
  success: boolean;
  token?: string;
  user?: CustomerUser;
  requires_verification?: boolean;
  email?: string;
  message?: string;
}> {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      const msg = data.message || 'Invalid credentials or inactive account';
      return {
        success: false,
        requires_verification: Boolean(data.requires_verification),
        email: data.email || payload.email,
        message: msg,
      };
    }

    if (data.token) {
      setStoredCustomerToken(data.token);
    }
    return { success: true, token: data.token, user: data.user, message: data.message };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error during login' };
  }
}

/**
 * Verify customer email via signed parameters
 */
export async function customerVerifyEmail(params: {
  id: string | number;
  hash: string;
  expires: string | number;
  signature: string;
}): Promise<{
  success: boolean;
  verified?: boolean;
  already_verified?: boolean;
  expired?: boolean;
  email?: string;
  message?: string;
}> {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/verify-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({
        id: Number(params.id),
        hash: params.hash,
        expires: Number(params.expires),
        signature: params.signature,
      }),
    });

    const data = await res.json();
    return {
      success: Boolean(res.ok && data.success),
      verified: Boolean(data.verified),
      already_verified: Boolean(data.already_verified),
      expired: Boolean(data.expired),
      email: data.email,
      message: data.message || (res.ok ? 'Email verified successfully' : 'Verification failed'),
    };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error during email verification' };
  }
}

/**
 * Resend verification email to an unverified customer
 */
export async function customerResendVerification(email: string): Promise<{
  success: boolean;
  mail_sent?: boolean;
  already_verified?: boolean;
  email?: string;
  message?: string;
}> {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/resend-verification`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    return {
      success: Boolean(res.ok && data.success),
      mail_sent: data.mail_sent,
      already_verified: Boolean(data.already_verified),
      email: data.email || email,
      message: data.message || (res.ok ? 'Verification email sent' : 'Unable to send verification email'),
    };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error while sending verification email' };
  }
}

/**
 * Request a password reset link by email
 */
export async function customerForgotPassword(email: string): Promise<{
  success: boolean;
  mail_sent?: boolean;
  email?: string;
  message?: string;
}> {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/forgot-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    const errors = data.errors as Record<string, string[]> | undefined;
    const firstError = errors ? Object.values(errors)?.[0]?.[0] : undefined;
    return {
      success: Boolean(res.ok && data.success),
      mail_sent: data.mail_sent,
      email: data.email || email,
      message: firstError || data.message || (res.ok ? 'Reset link sent' : 'Unable to send reset link'),
    };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error while requesting password reset' };
  }
}

/**
 * Reset password with email token
 */
export async function customerResetPassword(payload: {
  email: string;
  token: string;
  password: string;
  password_confirmation: string;
}): Promise<{
  success: boolean;
  expired?: boolean;
  email?: string;
  message?: string;
}> {
  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/reset-password`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    const errors = data.errors as Record<string, string[]> | undefined;
    const firstError = errors ? Object.values(errors)?.[0]?.[0] : undefined;
    return {
      success: Boolean(res.ok && data.success),
      expired: Boolean(data.expired),
      email: data.email || payload.email,
      message: firstError || data.message || (res.ok ? 'Password reset successfully' : 'Unable to reset password'),
    };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error while resetting password' };
  }
}

/**
 * Get current customer profile
 */
export async function customerGetProfile(): Promise<{ success: boolean; user?: CustomerUser; message?: string }> {
  const token = getStoredCustomerToken();
  if (!token) return { success: false, message: 'No authentication token found' };

  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/me`, {
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await res.json();
    if (!res.ok) {
      removeStoredCustomerToken();
      return { success: false, message: data.message || 'Session expired' };
    }

    return { success: true, user: data.user };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error' };
  }
}

/**
 * Logout customer
 */
export async function customerLogout(): Promise<{ success: boolean }> {
  const token = getStoredCustomerToken();
  if (token) {
    const baseUrl = getApiBaseUrl();
    try {
      await fetch(`${baseUrl}/customer/logout`, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
      });
    } catch (e) {
      // Ignore network errors on logout
    }
  }
  removeStoredCustomerToken();
  return { success: true };
}

/**
 * Fetch customer inquiries & quote requests
 */
export async function customerGetInquiries(): Promise<{ success: boolean; data: CustomerInquiry[]; message?: string }> {
  const token = getStoredCustomerToken();
  if (!token) return { success: false, data: [] };

  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/inquiries`, {
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await res.json();
    if (!res.ok) return { success: false, data: [], message: data.message };
    return { success: true, data: data.data || [] };
  } catch (err: any) {
    return { success: false, data: [], message: err?.message };
  }
}

/**
 * Save CFM calculation to customer account
 */
export async function customerSaveCfm(payload: {
  room_type: string;
  room_name?: string;
  length: number;
  width: number;
  height: number;
  unit?: string;
  volume_m3?: number;
  required_ach?: number;
  calculated_cfm: number;
  suggested_model?: string;
  notes?: string;
}): Promise<{ success: boolean; data?: SavedCfmCalculation; message?: string }> {
  const token = getStoredCustomerToken();
  if (!token) return { success: false, message: 'Please log in to save calculations' };

  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/cfm/save`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) return { success: false, message: data.message || 'Failed to save calculation' };
    return { success: true, data: data.data, message: data.message };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error' };
  }
}

/**
 * Fetch saved CFM calculations
 */
export async function customerGetSavedCfm(): Promise<{ success: boolean; data: SavedCfmCalculation[]; message?: string }> {
  const token = getStoredCustomerToken();
  if (!token) return { success: false, data: [] };

  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/cfm`, {
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await res.json();
    if (!res.ok) return { success: false, data: [], message: data.message };
    return { success: true, data: data.data || [] };
  } catch (err: any) {
    return { success: false, data: [], message: err?.message };
  }
}

/**
 * Delete a saved CFM calculation
 */
export async function customerDeleteSavedCfm(id: number): Promise<{ success: boolean; message?: string }> {
  const token = getStoredCustomerToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/cfm/${id}`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await res.json();
    if (!res.ok) return { success: false, message: data.message };
    return { success: true, message: data.message };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error' };
  }
}

/**
 * Store a CFM PDF export record in customer account
 */
export async function customerRecordPdfExport(payload: {
  report_title: string;
  room_type: string;
  room_name?: string;
  length: number;
  width: number;
  height: number;
  volume_m3?: number;
  required_ach?: number;
  calculated_cfm: number;
  suggested_model?: string;
  matched_models?: string[];
  pdf_file?: Blob;
}): Promise<{ success: boolean; data?: CustomerPdfExport; message?: string }> {
  const token = getStoredCustomerToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  const baseUrl = getApiBaseUrl();
  try {
    let body: BodyInit;
    const headers: Record<string, string> = {
      'Accept': 'application/json',
      'Authorization': `Bearer ${token}`,
    };

    if (payload.pdf_file) {
      const formData = new FormData();
      formData.append('report_title', payload.report_title);
      formData.append('room_type', payload.room_type);
      if (payload.room_name) formData.append('room_name', payload.room_name);
      formData.append('length', String(payload.length));
      formData.append('width', String(payload.width));
      formData.append('height', String(payload.height));
      if (payload.volume_m3 !== undefined) formData.append('volume_m3', String(payload.volume_m3));
      if (payload.required_ach !== undefined) formData.append('required_ach', String(payload.required_ach));
      formData.append('calculated_cfm', String(payload.calculated_cfm));
      if (payload.suggested_model) formData.append('suggested_model', payload.suggested_model);
      if (payload.matched_models) {
        formData.append('matched_models', JSON.stringify(payload.matched_models));
      }
      const cleanName = payload.report_title.endsWith('.pdf')
        ? payload.report_title
        : `${payload.report_title}.pdf`;
      formData.append('pdf_file', payload.pdf_file, cleanName);
      body = formData;
    } else {
      headers['Content-Type'] = 'application/json';
      body = JSON.stringify(payload);
    }

    const res = await fetch(`${baseUrl}/customer/pdf-exports`, {
      method: 'POST',
      headers,
      body,
    });

    const data = await res.json();
    if (!res.ok) return { success: false, message: data.message || 'Failed to record PDF export' };
    return { success: true, data: data.data, message: data.message };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error' };
  }
}

/**
 * Fetch the stored binary PDF file for a customer PDF export record
 */
export async function customerFetchPdfFileBlob(
  id: number
): Promise<{ success: boolean; blob?: Blob; message?: string }> {
  const token = getStoredCustomerToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/pdf-exports/${id}/file`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });
    if (!res.ok) {
      return { success: false, message: 'PDF file unavailable' };
    }
    const blob = await res.blob();
    return { success: true, blob };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error' };
  }
}

/**
 * Fetch all CFM PDF exports for authenticated customer
 */
export async function customerGetPdfExports(): Promise<{ success: boolean; data: CustomerPdfExport[]; message?: string }> {
  const token = getStoredCustomerToken();
  if (!token) return { success: false, data: [] };

  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/pdf-exports`, {
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await res.json();
    if (!res.ok) return { success: false, data: [], message: data.message };
    return { success: true, data: data.data || [] };
  } catch (err: any) {
    return { success: false, data: [], message: err?.message };
  }
}

/**
 * Delete a recorded CFM PDF export
 */
export async function customerDeletePdfExport(id: number): Promise<{ success: boolean; message?: string }> {
  const token = getStoredCustomerToken();
  if (!token) return { success: false, message: 'Not authenticated' };

  const baseUrl = getApiBaseUrl();
  try {
    const res = await fetch(`${baseUrl}/customer/pdf-exports/${id}`, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await res.json();
    if (!res.ok) return { success: false, message: data.message };
    return { success: true, message: data.message };
  } catch (err: any) {
    return { success: false, message: err?.message || 'Network error' };
  }
}

/**
 * Status-change notifications for the signed-in customer's inquiries
 */
export async function customerGetNotifications(): Promise<{
  success: boolean;
  data: CustomerNotification[];
  unread_count: number;
  message?: string;
}> {
  const token = getStoredCustomerToken();
  if (!token) return { success: false, data: [], unread_count: 0 };

  try {
    const res = await fetch(`${getApiBaseUrl()}/customer/notifications`, {
      headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    const data = await res.json();
    if (!res.ok) return { success: false, data: [], unread_count: 0, message: data.message };
    return { success: true, data: data.data || [], unread_count: data.unread_count || 0 };
  } catch (err: any) {
    return { success: false, data: [], unread_count: 0, message: err?.message };
  }
}

export async function customerMarkNotificationRead(id: number): Promise<{ success: boolean }> {
  const token = getStoredCustomerToken();
  if (!token) return { success: false };
  try {
    const res = await fetch(`${getApiBaseUrl()}/customer/notifications/${id}/read`, {
      method: 'POST',
      headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
    });
    return { success: res.ok };
  } catch {
    return { success: false };
  }
}

export async function customerMarkAllNotificationsRead(): Promise<{ success: boolean }> {
  const token = getStoredCustomerToken();
  if (!token) return { success: false };
  try {
    const res = await fetch(`${getApiBaseUrl()}/customer/notifications/read-all`, {
      method: 'POST',
      headers: { Accept: 'application/json', Authorization: `Bearer ${token}` },
    });
    return { success: res.ok };
  } catch {
    return { success: false };
  }
}
