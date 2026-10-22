import type { Metadata } from 'next';
import T from '@/components/T';
import { getPageSections } from '@/lib/api';

export const metadata: Metadata = {
  title: 'سياسة الخصوصية والشروط | Privacy & Warranty Policy',
  description: 'سياسة الخصوصية وشروط الضمان المعتمدة لدى شركة HEX للصناعات الدولية.',
};

export default async function Privacy() {
  const sections = await getPageSections('privacy');
  const privacySec = sections['privacy_page_content'];

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative w-full overflow-hidden bg-surface-container-lowest py-12 md:py-space-xl border-b border-surface-container-high">
        <div className="max-w-[1440px] mx-auto px-margin space-y-space-xs">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-container-high text-secondary font-label-technical text-label-technical">
            <span>{privacySec?.meta?.tag || "LEGAL & WARRANTY TERMS"}</span>
          </div>
          <h1 className="font-display-hero text-display-hero-mobile md:text-headline-lg text-on-surface font-bold">
            {privacySec ? (
              <T
                ar={privacySec.title_ar || privacySec.title || ''}
                en={privacySec.title_en || privacySec.title || ''}
              />
            ) : (
              <T ar="سياسة الخصوصية ووثيقة الضمان" en="Privacy Policy & Warranty Terms" />
            )}
          </h1>
          <p className="font-body-lg text-body-md sm:text-body-lg text-tertiary max-w-2xl">
            {privacySec ? (
              <T
                ar={privacySec.subtitle_ar || privacySec.subtitle || privacySec.content_ar || ''}
                en={privacySec.subtitle_en || privacySec.subtitle || privacySec.content_en || ''}
              />
            ) : (
              <T
                ar="الشروط والأحكام الخاصة بحماية البيانات وضمان الاستبدال الفوري لمدة 5 سنوات."
                en="Terms, data protection guidelines, and 5-year certified replacement warranty policy."
              />
            )}
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="w-full bg-surface py-12 md:py-space-xl">
        <div className="max-w-[960px] mx-auto px-margin space-y-space-lg">
          <div className="bg-surface-container-low p-space-md sm:p-space-lg rounded-xl shadow border border-surface-container-high space-y-4">
            <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
              <T ar="وثيقة ضمان الاستبدال الفوري لمدة 5 سنوات" en="5-Year Immediate Replacement Guarantee" />
            </h2>
            <p className="font-body-md text-body-md text-tertiary leading-relaxed">
              <T
                ar="تضمن شركة HEX للصناعات الدولية منتجاتها وأنظمتها الهوائية والمائية لمدة خمس سنوات من تاريخ فاتورة الشراء الرسمية ضد عيوب الصناعة، ويشمل ذلك الاستبدال الفوري المباشر من خلال شبكة معارضنا وموزعينا المعتمدين في المملكة."
                en="HEX for International Industries guarantees its HVAC and water engineering equipment for 5 years from the official purchase date against manufacturing defects, including immediate direct showroom replacement across our authorized distributor network in Saudi Arabia."
              />
            </p>
          </div>

          <div className="bg-surface-container-low p-space-md sm:p-space-lg rounded-xl shadow border border-surface-container-high space-y-4">
            <h2 className="font-headline-md text-headline-md text-on-surface font-bold">
              <T ar="حماية البيانات والخصوصية" en="Data Protection and Privacy" />
            </h2>
            <p className="font-body-md text-body-md text-tertiary leading-relaxed">
              <T
                ar="نلتزم بالحفاظ على سرية المعلومات الهندسية، المخططات، وبيانات التواصل المستلمة عبر موقعنا أو عبر البريد الإلكتروني، وتستخدم هذه البيانات حصرياً لتقديم عروض الأسعار والدراسات الهندسية للمشاريع."
                en="We are committed to maintaining the confidentiality of engineering drawings, BOQs, and contact inquiries received through our digital portal, utilizing this information strictly for project evaluation and technical proposals."
              />
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
