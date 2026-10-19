import type { Metadata } from 'next';
import Link from 'next/link';
import T from '@/components/T';

export const metadata: Metadata = {
  title: 'المشاريع والاعتمادات | Projects',
  description: 'مشاريع HEX الكبرى في المملكة العربية السعودية: قطاعات سكنية، تجارية، وصناعية.',
};

export default function Projects() {
  const projectSectors = [
    {
      titleAr: 'المشاريع السكنية الفاخرة',
      titleEn: 'Luxury Residential Developments',
      tag: 'RESIDENTIAL',
      descAr: 'تطبيق أنظمة التهوية المخفية فائقة الهدوء (HEX Inline) ومضخات المياه الذكية وصفايات الستانلس ستيل 304 في الفلل والقصور والمجمعات السكنية.',
      descEn: 'Concealed whisper-quiet inline duct ventilation, smart booster pumps, and 304 stainless steel linear drains for villas, luxury towers, and private compounds.',
      icon: 'villa',
    },
    {
      titleAr: 'المجمعات التجارية والمطاعم',
      titleEn: 'Commercial Complexes & Dining',
      tag: 'COMMERCIAL',
      descAr: 'شفاطات المطابخ الاحترافية HEX HOOD ومراوح تفريغ الهواء عالية الكفاءة للمطاعم والفنادق والمراكز التجارية.',
      descEn: 'High-suction HEX HOOD extraction canopies and dynamic air evacuation fans tailored for restaurant kitchens and commercial plazas.',
      icon: 'storefront',
    },
    {
      titleAr: 'المنشآت الصناعية والمستودعات',
      titleEn: 'Industrial Plants & Warehouses',
      tag: 'HEAVY INDUSTRIAL',
      descAr: 'مراوح الأسطح الطاردة المركزية ومراوح التفريغ الرأسي HEX RAPTOR & TORNADO لمصانع ومستودعات المدن الصناعية.',
      descEn: 'Heavy-duty centrifugal roof cowls and vertical discharge ventilators (HEX RAPTOR & TORNADO) engineered for factories and logistics warehouses.',
      icon: 'factory',
    },
    {
      titleAr: 'مشاريع البنية التحتية والفندقة',
      titleEn: 'Infrastructure & Hospitality',
      tag: 'HOSPITALITY',
      descAr: 'محطات تنقية مياه مركزية متعددة المراحل وأنظمة إدارة مياه الصرف بأعلى موثوقية هيدروليكية معتمدة.',
      descEn: 'Central multi-stage water filtration systems and durable drainage engineering approved for high-density hotel and infrastructure developments.',
      icon: 'apartment',
    },
  ];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high">
        <div className="absolute -top-32 right-1/4 w-[380px] h-[380px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-margin relative z-10 space-y-space-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-secondary font-label-technical text-label-technical">
            <span>PROJECTS & ACCREDITATIONS</span>
          </div>
          <h1 className="font-display-hero text-display-hero-mobile md:text-headline-lg text-on-surface font-bold">
            <T
              ar="حلول هندسية معتمدة لكبرى مشاريع المملكة"
              en="Certified Engineering Solutions for Major KSA Projects"
            />
          </h1>
          <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary max-w-2xl leading-relaxed">
            <T
              ar="أكثر من 1,500 مشروع نوعي في الرياض، جدة، الدمام، ونيوم، مدعومة باعتمادات استشارية وضمان استبدال فوري 5 سنوات."
              en="Over 1,500 prestigious installations across Riyadh, Jeddah, Dammam, and NEOM, backed by consultant approvals and 5-year replacement guarantees."
            />
          </p>
        </div>
      </section>

      {/* Sectors Grid */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
            {projectSectors.map((sec, idx) => (
              <div
                key={idx}
                className="bg-surface-container-low p-space-md sm:p-space-lg rounded-xl border border-surface-container-high shadow-lg flex flex-col justify-between space-y-space-md hover:shadow-2xl transition-all"
              >
                <div className="space-y-space-sm">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary-container">
                      <span className="material-symbols-outlined text-2xl">{sec.icon}</span>
                    </div>
                    <span className="font-label-metric text-label-metric px-2.5 py-1 rounded bg-secondary/15 text-secondary font-bold">
                      {sec.tag}
                    </span>
                  </div>
                  <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
                    <T ar={sec.titleAr} en={sec.titleEn} />
                  </h2>
                  <p className="font-body-md text-body-md text-tertiary leading-relaxed">
                    <T ar={sec.descAr} en={sec.descEn} />
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 text-primary font-body-sm text-body-sm font-bold hover:underline"
                  >
                    <span><T ar="طلب اعتماد أو دراسة لمشروعك" en="Request Submittal or Project Review" /></span>
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Consultation CTA Banner */}
          <div className="p-space-md sm:p-space-lg rounded-xl bg-surface-container-low border border-surface-container-high shadow-xl flex flex-col md:flex-row items-center justify-between gap-space-md text-center md:text-start">
            <div className="space-y-1">
              <h3 className="font-headline-md text-headline-md text-on-surface font-bold">
                <T ar="هل تعمل على إعداد كراسة مواصفات أو جدول كميات؟" en="Preparing Project Specs or BOQ Schedule?" />
              </h3>
              <p className="font-body-md text-body-md text-tertiary">
                <T
                  ar="يساعدك مهندسو HEX في حساب تدفق الهواء، ضغوط المضخات، وتوفير ملفات CAD و BIM."
                  en="HEX project engineers can calculate airflow, pump static heads, and supply CAD & BIM files."
                />
              </p>
            </div>
            <Link
              href="/contact"
              className="px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-body-md text-body-md font-bold shadow-md hover:bg-inverse-primary transition-all shrink-0"
            >
              <T ar="احجز استشارة مشروع" en="Book Project Consultation" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
