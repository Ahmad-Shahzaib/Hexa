import type { Metadata } from 'next';
import Image from 'next/image';
import ContactForm from '@/components/ContactForm';
import T from '@/components/T';
import { getPageSections } from '@/lib/api';

export const metadata: Metadata = {
  title: 'اتصل بنا وحجز استشارة | Contact Us',
  description: 'تواصل مع فريق المهندسين في HEX لحسابات CFM، جداول الكميات، والتوريد المباشر لكبرى المشاريع.',
};

export default async function Contact() {
  const sections = await getPageSections('contact');
  const heroSec = sections['contact_hero'];
  const infoSec = sections['contact_info_cards'];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high">
        {/* Background Banner Image & Overlays */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <Image
            src={heroSec?.media_url || "/assets/about-engineering.webp"}
            alt="HEX Engineering Consultation & Technical Support"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105 opacity-20 dark:opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/90 to-surface-container-lowest/60 rtl:bg-gradient-to-l" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-container-lowest to-transparent" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute -top-32 right-1/4 w-[380px] h-[380px] bg-primary/10 rounded-full blur-[140px]" />
        </div>
        <div className="max-w-[1440px] mx-auto px-margin relative z-10 space-y-space-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-secondary font-label-technical text-label-technical">
            <span>{heroSec?.meta?.tag || "ENGINEERING HOTLINE & CONSULTATION"}</span>
          </div>
          <h1 className="font-display-hero text-display-hero-mobile md:text-headline-lg text-on-surface font-bold">
            {heroSec ? (
              <T
                ar={heroSec.title_ar || heroSec.title || ''}
                en={heroSec.title_en || heroSec.title || ''}
              />
            ) : (
              <T
                ar="تواصل مع فريق المهندسين في HEX"
                en="Connect with HEX Project Engineering Team"
              />
            )}
          </h1>
          <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary max-w-2xl leading-relaxed">
            {heroSec ? (
              <T
                ar={heroSec.subtitle_ar || heroSec.subtitle || heroSec.content_ar || ''}
                en={heroSec.subtitle_en || heroSec.subtitle || heroSec.content_en || ''}
              />
            ) : (
              <T
                ar="نقدم الدعم الفني لحسابات تدفق الهواء CFM، مراجعة المخططات الهندسية، واعتماد كراسات المواصفات لكبرى المشاريع في المملكة."
                en="We provide technical support for CFM airflow calculations, CAD drawings, hydraulic head sizing, and project submittals."
              />
            )}
          </p>
        </div>
      </section>

      {/* Main Form & Info Grid */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-start">
            {/* Form */}
            <div className="lg:col-span-7 bg-surface-container-low p-space-md sm:p-space-lg rounded-xl shadow-xl border border-surface-container-high">
              <h2 className="font-headline-md text-headline-md text-on-surface font-bold mb-space-md">
                <T ar="احجز استشارة أو اطلب عرض سعر" en="Request Consultation or Quote" />
              </h2>
              <ContactForm />
            </div>

            {/* Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-space-md">
              <div className="p-space-md rounded-xl bg-surface-container-low border border-surface-container-high shadow-md space-y-space-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-primary-container/15 text-primary-container flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-2xl">call</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs sm:text-[13px] text-tertiary font-medium block mb-0.5">
                      <T ar="الرقم الموحد المباشر" en="Toll-Free Phone" />
                    </span>
                    <a
                      href="tel:+966138000000"
                      className="text-base sm:text-[17px] text-on-surface font-semibold block hover:text-primary transition-colors tracking-wide"
                      dir="ltr"
                    >
                      +966 13 800 0000
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-space-md rounded-xl bg-surface-container-low border border-surface-container-high shadow-md space-y-space-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-2xl">mail</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs sm:text-[13px] text-tertiary font-medium block mb-0.5">
                      <T ar="البريد الإلكتروني الهندسي" en="Engineering Email" />
                    </span>
                    <a
                      href="mailto:engineering@hex-sa.com"
                      className="text-base sm:text-[17px] text-on-surface font-semibold block hover:text-primary transition-colors truncate"
                      dir="ltr"
                    >
                      engineering@hex-sa.com
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-space-md rounded-xl bg-surface-container-low border border-surface-container-high shadow-md space-y-space-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-on-surface shrink-0">
                    <span className="material-symbols-outlined text-2xl">location_on</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs sm:text-[13px] text-tertiary font-medium block mb-0.5">
                      <T ar="المقر الرئيسي والمستودعات" en="Headquarters & Logistics" />
                    </span>
                    <p className="text-base sm:text-[17px] text-on-surface font-semibold leading-snug">
                      <T
                        ar="الدمام، المملكة العربية السعودية - طريق الملك فهد، المدينة الصناعية الثانية"
                        en="King Fahd Road, 2nd Industrial City, Dammam, Kingdom of Saudi Arabia"
                      />
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-space-md rounded-xl bg-surface-container-low border border-surface-container-high shadow-md space-y-space-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-2xl">schedule</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-xs sm:text-[13px] text-tertiary font-medium block mb-0.5">
                      <T ar="ساعات العمل والدعم الفني" en="Working Hours" />
                    </span>
                    <p className="text-base sm:text-[17px] text-on-surface font-semibold leading-snug">
                      <T
                        ar="الأحد - الخميس: 8:00 ص - 6:00 م"
                        en="Sunday - Thursday: 8:00 AM - 6:00 PM"
                      />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
