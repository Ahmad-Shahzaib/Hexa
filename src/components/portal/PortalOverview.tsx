'use client';

import React from 'react';
import Link from 'next/link';
import { Bell, Calculator, ChevronRight, FileText, LifeBuoy, MessageSquare, Package, Phone, PlusCircle } from 'lucide-react';
import InquiryProgress from './InquiryProgress';
import { StatusChip } from './ConversationThread';
import { CustomerInquiry, CustomerNotification } from '@/lib/customerAuth';
import { SupportConversation } from '@/lib/customerSupport';
import { useSiteContact } from '@/hooks/useSiteContact';

export type PortalTab = 'overview' | 'inquiries' | 'support' | 'cfm';

interface Props {
  name: string;
  isArabic: boolean;
  loading: boolean;
  inquiries: CustomerInquiry[];
  conversations: SupportConversation[];
  notifications: CustomerNotification[];
  goTab: (tab: PortalTab, opts?: { conversationId?: number; newTicket?: boolean }) => void;
}

/** The first screen of the portal: what can I do here, what needs my attention, where is my request. */
export default function PortalOverview({ name, isArabic, loading, inquiries, conversations, notifications, goTab }: Props) {
  const contact = useSiteContact();
  const firstName = (name || '').split(' ')[0];
  const unreadConversations = conversations.filter((c) => c.unread > 0);
  const unreadNotifications = notifications.filter((n) => !n.is_read);
  const latest = inquiries[0];
  const isNewUser = !loading && inquiries.length === 0 && conversations.length === 0;
  const attention = unreadConversations.length + unreadNotifications.length;

  const actions: Array<{ icon: React.ReactNode; title: string; text: string; href?: string; onClick?: () => void }> = [
    {
      icon: <PlusCircle className="w-5 h-5" />,
      title: isArabic ? 'اطلب عرض سعر' : 'Request a quote',
      text: isArabic ? 'أخبرنا عن مشروعك وسنرسل لك عرضاً مناسباً.' : 'Tell us about your project and we will send an offer.',
      href: '/contact?source=customer_portal',
    },
    {
      icon: <LifeBuoy className="w-5 h-5" />,
      title: isArabic ? 'تواصل مع الدعم' : 'Get help from our team',
      text: isArabic ? 'اسأل عن منتج أو ضمان أو مشكلة فنية.' : 'Ask about a product, warranty or a technical problem.',
      onClick: () => goTab('support', { newTicket: true }),
    },
    {
      icon: <Calculator className="w-5 h-5" />,
      title: isArabic ? 'احسب تدفق الهواء المناسب' : 'Calculate the right airflow',
      text: isArabic ? 'اعرف سعة المروحة المطلوبة لغرفتك.' : 'Find out which fan size your room needs.',
      href: '/cfm-calculator',
    },
    {
      icon: <Package className="w-5 h-5" />,
      title: isArabic ? 'تصفح المنتجات' : 'Browse products',
      text: isArabic ? 'اطّلع على أنظمة التهوية والمياه من HEX.' : 'See the HEX ventilation and water systems.',
      href: '/products',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="text-xl sm:text-2xl font-black text-on-surface">
          {isArabic ? `أهلاً ${firstName} 👋` : `Welcome, ${firstName} 👋`}
        </h2>
        <p className="text-sm text-on-surface-variant">
          {isArabic
            ? 'هذه صفحتك في HEX. تابع طلباتك، راسل فريقنا، واحتفظ بحسابات التهوية الخاصة بك في مكان واحد.'
            : 'This is your HEX account. Follow your requests, message our team and keep your airflow calculations in one place.'}
        </p>
      </div>

      {/* what can I do */}
      <div>
        <h3 className="text-sm font-bold text-on-surface mb-2.5">{isArabic ? 'ماذا تريد أن تفعل؟' : 'What would you like to do?'}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
          {actions.map((a) => {
            const inner = (
              <>
                <span className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">{a.icon}</span>
                <span className="min-w-0">
                  <span className="block font-bold text-sm text-on-surface">{a.title}</span>
                  <span className="block text-xs text-on-surface-variant mt-0.5 leading-snug">{a.text}</span>
                </span>
              </>
            );
            const cls =
              'group flex items-start gap-3 p-4 rounded-2xl bg-surface-container-low border border-surface-container-high/80 hover:border-primary/50 hover:shadow-md transition-all text-start cursor-pointer';
            return a.href ? (
              <Link key={a.title} href={a.href} className={cls}>
                {inner}
              </Link>
            ) : (
              <button key={a.title} type="button" onClick={a.onClick} className={cls}>
                {inner}
              </button>
            );
          })}
        </div>
      </div>

      {/* needs attention */}
      {attention > 0 && (
        <div className="rounded-2xl border border-primary/25 bg-primary/5 p-4 sm:p-5 space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-on-surface flex items-center gap-2">
            <Bell className="w-4 h-4 text-primary" />
            {isArabic ? 'يحتاج انتباهك' : 'Needs your attention'}
            <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-primary text-white text-[11px] font-black inline-flex items-center justify-center">{attention}</span>
          </h3>
          <ul className="space-y-2">
            {unreadConversations.slice(0, 3).map((c) => (
              <li key={`c-${c.id}`}>
                <button
                  type="button"
                  onClick={() => goTab('support', { conversationId: c.id })}
                  className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-surface-container border border-primary/30 text-start hover:border-primary transition-colors cursor-pointer"
                >
                  <span className="flex items-start gap-2.5 min-w-0">
                    <MessageSquare className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-on-surface truncate">
                        {isArabic ? 'رد جديد من فريق HEX: ' : 'New reply from HEX: '}
                        {c.subject}
                      </span>
                      {c.last_message_preview && <span className="block text-xs text-on-surface-variant truncate">{c.last_message_preview}</span>}
                    </span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-primary rtl:rotate-180 shrink-0" />
                </button>
              </li>
            ))}
            {unreadNotifications.slice(0, 2).map((n) => (
              <li key={`n-${n.id}`}>
                <button
                  type="button"
                  onClick={() => goTab('inquiries')}
                  className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-white dark:bg-surface-container border border-primary/20 text-start hover:border-primary transition-colors cursor-pointer"
                >
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-on-surface truncate">{isArabic ? n.title_ar : n.title_en}</span>
                    <span className="block text-xs text-on-surface-variant font-mono" dir="ltr">{n.reference}</span>
                  </span>
                  <ChevronRight className="w-4 h-4 text-primary rtl:rotate-180 shrink-0" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* my latest request */}
      {latest && (
        <div className="rounded-2xl bg-surface-container-low border border-surface-container-high/80 p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <h3 className="text-sm sm:text-base font-bold text-on-surface flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              {isArabic ? 'آخر طلب لك' : 'Your latest request'}
              <span className="font-mono text-xs text-on-surface-variant" dir="ltr">{latest.reference}</span>
            </h3>
            <button type="button" onClick={() => goTab('inquiries')} className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1 cursor-pointer">
              {isArabic ? 'كل طلباتي' : 'See all my requests'}
              <ChevronRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
          <InquiryProgress status={latest.status} isArabic={isArabic} />
        </div>
      )}

      {/* recent conversations */}
      {conversations.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-on-surface">{isArabic ? 'آخر المراسلات' : 'Recent messages'}</h3>
            <button type="button" onClick={() => goTab('support')} className="text-xs font-bold text-primary hover:underline cursor-pointer">
              {isArabic ? 'عرض الكل' : 'View all'}
            </button>
          </div>
          {conversations.slice(0, 3).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => goTab('support', { conversationId: c.id })}
              className="w-full flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surface-container-low border border-surface-container-high/80 hover:border-primary/40 text-start transition-colors cursor-pointer"
            >
              <span className="min-w-0">
                <span className="block text-sm font-bold text-on-surface truncate">{c.subject}</span>
                {c.last_message_preview && <span className="block text-xs text-on-surface-variant truncate">{c.last_message_preview}</span>}
              </span>
              <StatusChip conversation={c} isArabic={isArabic} />
            </button>
          ))}
        </div>
      )}

      {/* getting started (new customers) */}
      {isNewUser && (
        <div className="rounded-2xl bg-surface-container-low border border-surface-container-high/80 p-5 space-y-3">
          <h3 className="text-sm sm:text-base font-bold text-on-surface">{isArabic ? 'كيف يعمل الأمر؟' : 'How it works'}</h3>
          <ol className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { n: 1, t: isArabic ? 'أرسل طلبك' : 'Send a request', d: isArabic ? 'اطلب عرض سعر أو اكتب لفريق الدعم.' : 'Ask for a quote or write to our support team.' },
              { n: 2, t: isArabic ? 'نراجع ونرد عليك' : 'We review and reply', d: isArabic ? 'يصلك الرد هنا وعلى بريدك خلال يوم عمل.' : 'You get the reply here and by email within one business day.' },
              { n: 3, t: isArabic ? 'تتابع كل شيء هنا' : 'Follow everything here', d: isArabic ? 'شاهد حالة طلبك وراسلنا في أي وقت.' : 'See your request status and message us any time.' },
            ].map((s) => (
              <li key={s.n} className="flex items-start gap-3 p-3 rounded-xl bg-surface-container-lowest border border-surface-container-high/50">
                <span className="w-7 h-7 rounded-full bg-primary text-white text-xs font-black flex items-center justify-center shrink-0">{s.n}</span>
                <span>
                  <span className="block text-sm font-bold text-on-surface">{s.t}</span>
                  <span className="block text-xs text-on-surface-variant mt-0.5">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* prefer to talk */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-surface-container-high/80 bg-surface-container-lowest p-4 text-sm">
        <span className="inline-flex items-center gap-2 text-on-surface-variant">
          <Phone className="w-4 h-4 text-primary" />
          {isArabic ? 'تفضّل التحدث مباشرة؟' : 'Prefer to talk?'}
        </span>
        <span className="flex items-center gap-4 flex-wrap font-bold text-on-surface">
          <a href={`tel:${contact.phoneRaw}`} dir="ltr" className="hover:text-primary">{contact.phone}</a>
          {contact.whatsappDigits && (
            <a href={`https://wa.me/${contact.whatsappDigits}`} target="_blank" rel="noopener noreferrer" className="text-emerald-600 hover:underline">
              WhatsApp
            </a>
          )}
          <a href={`mailto:${contact.email}`} className="hover:text-primary">{contact.email}</a>
        </span>
      </div>
    </div>
  );
}
