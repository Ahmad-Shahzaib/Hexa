import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import T from '@/components/T';
import CfmCalculatorEngine from '@/components/CfmCalculatorEngine';
import { getPageSections } from '@/lib/api';

export const metadata: Metadata = {
  title: 'حاسبة تدفق الهواء CFM المعتمدة | CFM Airflow Calculator | HEX Industrial KSA',
  description:
    'احسب سعة تدفق الهواء المطلوبة (CFM) بدقة لمشروعك السكني أو التجاري وفق كود البناء السعودي (SBC 501) وتعرف على الموديل الهندسي الأنسب فورياً.',
};

export default async function CfmCalculatorPage() {
  const sections = await getPageSections('cfm-calculator');
  const heroSec = sections['calculator_hero'];
  return (
    <div className="w-full">
      {/* Hero Header */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest pt-10 pb-12 md:py-16 border-b border-surface-container-high/80">
        {/* Background Banner Image & Overlays */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <Image
            src={heroSec?.media_url || "/assets/about-lab.webp"}
            alt="HEX Engineering Testing and CFM Calibration Laboratory"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center scale-105 opacity-20 dark:opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-surface-container-lowest via-surface-container-lowest/90 to-surface-container-lowest/60 rtl:bg-gradient-to-l" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-surface-container-lowest to-transparent" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
          <div className="absolute -top-24 left-1/4 w-[380px] h-[380px] bg-secondary/10 rounded-full blur-[140px]" />
          <div className="absolute -bottom-24 right-1/4 w-[320px] h-[320px] bg-primary/10 rounded-full blur-[140px]" />
        </div>

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          {/* Breadcrumbs & Badge */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-2 font-label-technical text-xs text-tertiary">
              <Link href="/" className="hover:text-primary transition-colors">
                <T ar="الرئيسية" en="Home" />
              </Link>
              <span>/</span>
              <span className="text-secondary font-bold">
                <T ar="حاسبة CFM" en="CFM Calculator" />
              </span>
            </div>
            <span className="text-surface-container-highest">•</span>
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-surface-container text-secondary font-label-technical text-xs">
              <span className="material-symbols-outlined text-sm">architecture</span>
              <span>{heroSec?.meta?.tag || "SBC 501 & ASHRAE STANDARDS"}</span>
            </div>
          </div>

          {/* Headline & Description */}
          <div className="space-y-3 max-w-3xl">
            <h1 className="font-display-hero text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-on-surface font-bold tracking-tight">
              {heroSec ? (
                <T
                  ar={heroSec.title_ar || heroSec.title || ''}
                  en={heroSec.title_en || heroSec.title || ''}
                />
              ) : (
                <T
                  ar="حاسبة تدفق الهواء الموصى بها (CFM Calculator)"
                  en="Recommended Airflow Calculator (CFM Calculator)"
                />
              )}
            </h1>
            <p className="font-body-lg text-sm sm:text-base md:text-lg text-tertiary leading-relaxed">
              {heroSec ? (
                <T
                  ar={heroSec.subtitle_ar || heroSec.subtitle || heroSec.content_ar || ''}
                  en={heroSec.subtitle_en || heroSec.subtitle || heroSec.content_en || ''}
                />
              ) : (
                <T
                  ar="أداة هندسية تفاعلية لحساب سعة السحب والتهوية الميكانيكية بالقدم المكعب في الدقيقة (CFM) وتحديد المعدات المناسبة تلقائياً لمشاريعك في المملكة العربية السعودية."
                  en="An interactive engineering tool to calculate ventilation extraction capacity in Cubic Feet per Minute (CFM) and match the certified HEX equipment for your project."
                />
              )}
            </p>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 pt-2">
            <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-high/60 flex items-center gap-2.5">
              <span className="material-symbols-outlined text-secondary text-2xl shrink-0">speed</span>
              <div>
                <span className="font-label-technical text-xs font-bold text-on-surface block">CFM Accuracy</span>
                <span className="font-label-metric text-[10px] text-tertiary">ASHRAE 62.1/62.2</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-high/60 flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-2xl shrink-0">verified</span>
              <div>
                <span className="font-label-technical text-xs font-bold text-on-surface block">Saudi Code</span>
                <span className="font-label-metric text-[10px] text-tertiary">SBC 501 Mechanical</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-high/60 flex items-center gap-2.5">
              <span className="material-symbols-outlined text-secondary text-2xl shrink-0">volume_down</span>
              <div>
                <span className="font-label-technical text-xs font-bold text-on-surface block">Acoustic Sizing</span>
                <span className="font-label-metric text-[10px] text-tertiary">&lt; 26 dB Silence Option</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-surface-container-low border border-surface-container-high/60 flex items-center gap-2.5">
              <span className="material-symbols-outlined text-primary text-2xl shrink-0">inventory_2</span>
              <div>
                <span className="font-label-technical text-xs font-bold text-on-surface block">HEX Match</span>
                <span className="font-label-metric text-[10px] text-tertiary">Direct Model Selection</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Engine Section */}
      <section className="w-full bg-surface py-10 md:py-16">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Main Calculator */}
          <CfmCalculatorEngine />

          {/* Engineering Guide / FAQ */}
          <div className="pt-8 border-t border-surface-container-high/80 space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="font-label-technical text-xs text-primary uppercase font-bold tracking-wider">
                <T ar="دليل المعايير الهندسية" en="Engineering Reference Guide" />
              </span>
              <h3 className="font-headline-lg text-xl sm:text-2xl font-bold text-on-surface">
                <T
                  ar="كيف يتم حساب معدل تدفق الهواء وتجديده؟"
                  en="How is CFM and Airflow Exchange Calculated?"
                />
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">straighten</span>
                </div>
                <h4 className="font-headline-sm text-base font-bold text-on-surface">
                  <T ar="1. حساب الحجم الكلي (Volume)" en="1. Total Volume (m³)" />
                </h4>
                <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                  <T
                    ar="يتم ضرب الطول × العرض × الارتفاع للحصول على الحجم الكلي بالمتر المكعب، ثم تحويله إلى أقدام مكعبة (1 م³ = 35.315 قدم³)."
                    en="Length × Width × Height gives net room volume in cubic meters, converted to cubic feet (1 m³ = 35.315 cu ft)."
                  />
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-primary-container/15 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined">sync</span>
                </div>
                <h4 className="font-headline-sm text-base font-bold text-on-surface">
                  <T ar="2. معدل التجديد بالساعة (ACH)" en="2. Air Changes Per Hour (ACH)" />
                </h4>
                <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                  <T
                    ar="يحدد كود SBC 501 عدد مرات تبديل هواء الغرفة بالكامل في الساعة حسب النشاط (المطابخ 15-25 دورة، دورات المياه 10-15 دورة)."
                    en="SBC 501 prescribes how many times room air must be refreshed hourly based on occupancy (Kitchens 15–25 ACH, Bathrooms 10–15 ACH)."
                  />
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-surface-container-low border border-surface-container-high space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-secondary/15 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined">cyclone</span>
                </div>
                <h4 className="font-headline-sm text-base font-bold text-on-surface">
                  <T ar="3. حساب قدرة السحب (CFM)" en="3. Required Airflow (CFM)" />
                </h4>
                <p className="font-body-sm text-xs sm:text-sm text-tertiary leading-relaxed">
                  <T
                    ar="تُحسب بالصيغة: CFM = (الحجم بالقدم المكعب × عدد الدورات بالساعة) ÷ 60 دقيقة. ويُراعى فواقد الضغط الاستاتيكي في مجاري الهواء."
                    en="Formula: CFM = (Volume in cu ft × ACH) ÷ 60 minutes. Static pressure resistance in ducts is accounted for when selecting models."
                  />
                </p>
              </div>
            </div>
          </div>

          {/* Quick CTA banner */}
          <div className="p-6 sm:p-8 rounded-2xl bg-surface-container-low border border-surface-container-high flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-start">
              <h4 className="font-headline-sm text-base sm:text-lg font-bold text-on-surface">
                <T ar="هل ترغب في تصفح جميع المنتجات والأنظمة؟" en="Want to explore all certified equipment?" />
              </h4>
              <p className="font-body-sm text-xs sm:text-sm text-tertiary">
                <T
                  ar="تصفح كتالوج HEX الكامل لشفاطات المطابخ، مراوح الأسطح، وأنظمة المياه المعتمدة."
                  en="Browse HEX full certified catalog for kitchen hoods, roof exhaust fans, and water systems."
                />
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary-container text-white font-body-sm text-sm font-bold shadow-md hover:bg-inverse-primary transition-all shrink-0"
            >
              <span><T ar="تصفح المنتجات" en="Browse Products" /></span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
