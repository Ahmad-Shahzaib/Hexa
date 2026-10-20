import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import T from '@/components/T';
import LazyImage from '@/components/LazyImage';

export const metadata: Metadata = {
  title: 'حول HEX | About HEX',
  description: 'تعرف على شركة HEX للصناعات الدولية، رائدة الحلول الهندسية وأنظمة التهوية والمياه بالمملكة العربية السعودية.',
};

export default function About() {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high">
        <div className="absolute -top-32 right-1/4 w-[380px] h-[380px] bg-primary/10 rounded-full blur-[140px] pointer-events-none"></div>
        <div className="max-w-[1440px] mx-auto px-margin relative z-10 space-y-space-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-secondary font-label-technical text-label-technical">
            <span>ABOUT HEX // INDUSTRIAL KSA</span>
          </div>
          <h1 className="font-display-hero text-display-hero-mobile md:text-headline-lg text-on-surface font-bold">
            <T
              ar="علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات"
              en="A Leading Saudi Brand in Building Materials & Finishes"
            />
          </h1>
          <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary max-w-2xl leading-relaxed">
            <T
              ar="نبتكر حلولاً هندسية متكاملة في أنظمة التهوية الميكانيكية وتدفق المياه بأعلى المعايير السعودية والدولية المعتمدة."
              en="Engineering integrated mechanical ventilation and water movement solutions built to the highest Saudi and international standards."
            />
          </p>
        </div>
      </section>

      {/* Main Story & Values */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
            <div className="lg:col-span-6 space-y-space-md">
              <span className="font-label-technical text-label-technical text-secondary font-bold">
                OUR MISSION & VISION
              </span>
              <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface font-bold">
                <T
                  ar="دورنا يعزز مفهوم البناء المستدام والكفاءة الهندسية"
                  en="Pioneering Sustainable Construction and Hydraulic Efficiency"
                />
              </h2>
              <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary leading-relaxed">
                <T
                  ar="تتلخص رسالة HEX في تزويد السوق والمستهلكين بحلول ومنتجات تلعب دوراً محورياً في التأسيس لمنظومة بناء متطورة ومريحة، تتسم بكفاءة الأداء والجودة العالية والاستدامة الممتدة."
                  en="HEX delivers integrated systems that empower architects, consultants, and developers to build sustainable, efficient, and comfortable structures."
                />
              </p>
              <p className="font-body-md text-body-md text-tertiary leading-relaxed">
                <T
                  ar="من خلال خبرتنا الصناعية الممتدة لأكثر من عقدين من الزمن في تصنيع وتوريد وتطوير المواد الإنشائية والميكانيكية، نعمل على تأمين أجود المواد وأحدث تقنيات التحكم بالهواء وتدفق المياه."
                  en="With more than two decades of industrial expertise across the GCC, we provide certified mechanical systems backed by comprehensive showroom warranties."
                />
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/products"
                  className="px-6 py-3 rounded-full bg-primary-container text-on-primary-container font-body-md text-body-md font-bold shadow-md hover:bg-inverse-primary transition-all"
                >
                  <T ar="استكشف المنتجات" en="Explore Products" />
                </Link>
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-full bg-surface-container-high text-on-surface font-body-md text-body-md font-semibold hover:bg-surface-bright transition-all"
                >
                  <T ar="تواصل مع فريقنا" en="Contact Our Team" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-low shadow-2xl p-2 border border-surface-container-high">
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                  <LazyImage
                    src="/assets/hero.webp"
                    alt="HEX Industrial KSA Engineering"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-lowest/80 via-transparent to-transparent flex items-end p-space-md">
                    <span className="font-headline-sm text-headline-sm text-white font-bold">
                      HEX INTERNATIONAL INDUSTRIES
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Core Pillars Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-space-md">
            <div className="p-space-md rounded-xl bg-surface-container-low border border-surface-container-high shadow-md space-y-2">
              <div className="w-12 h-12 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">workspace_premium</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                <T ar="ضمان استبدال فوري" en="5-Year Warranty" />
              </h3>
              <p className="font-body-sm text-body-sm text-tertiary">
                <T
                  ar="استبدال مباشر لجميع الوحدات المشمولة بدون انتظار لتقارير الصيانة."
                  en="Immediate showroom replacement for covered units without waiting for inspection reports."
                />
              </p>
            </div>

            <div className="p-space-md rounded-xl bg-surface-container-low border border-surface-container-high shadow-md space-y-2">
              <div className="w-12 h-12 rounded-lg bg-primary-container/15 text-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">verified_user</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                <T ar="مطابقة كود البناء" en="SBC Compliance" />
              </h3>
              <p className="font-body-sm text-body-sm text-tertiary">
                <T
                  ar="معتمد ومطابق لاشتراطات كود البناء السعودي SBC ولوائح هيئة المواصفات SASO."
                  en="Compliant with Saudi Building Code SBC 501 and SASO technical regulations."
                />
              </p>
            </div>

            <div className="p-space-md rounded-xl bg-surface-container-low border border-surface-container-high shadow-md space-y-2">
              <div className="w-12 h-12 rounded-lg bg-secondary/15 text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">inventory_2</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                <T ar="مستودعات مركزية" en="Central Stock" />
              </h3>
              <p className="font-body-sm text-body-sm text-tertiary">
                <T
                  ar="مراكز توزيع رئيسية في الرياض، جدة، والدمام تضمن التوريد الفوري للمشاريع."
                  en="Strategic warehouses in Riyadh, Jeddah, and Dammam ensure immediate delivery."
                />
              </p>
            </div>

            <div className="p-space-md rounded-xl bg-surface-container-low border border-surface-container-high shadow-md space-y-2">
              <div className="w-12 h-12 rounded-lg bg-primary-container/15 text-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-2xl">engineering</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                <T ar="دعم استشاري متخصص" en="Consulting Support" />
              </h3>
              <p className="font-body-sm text-body-sm text-tertiary">
                <T
                  ar="فريق هندسي متخصص يقدم حسابات CFM ومخططات CAD ومراجعة كراسات المواصفات."
                  en="Dedicated MEP engineering staff providing CFM sizing, submittals, and CAD drawings."
                />
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
