import type { Metadata } from 'next';
import CfmCalculatorContent from '@/components/CfmCalculatorContent';

export const metadata: Metadata = {
  title: 'حاسبة تدفق الهواء CFM المعتمدة | CFM Airflow Calculator | HEX Industrial KSA',
  description:
    'احسب سعة تدفق الهواء المطلوبة (CFM) بدقة لمشروعك السكني أو التجاري وفق كود البناء السعودي (SBC 501) وتعرف على الموديل الهندسي الأنسب فورياً.',
  openGraph: {
    title: 'حاسبة تدفق الهواء CFM المعتمدة | CFM Airflow Calculator | HEX Industrial KSA',
    description:
      'أداة هندسية تفاعلية لحساب سعة السحب والتهوية الميكانيكية بالقدم المكعب في الدقيقة (CFM) وتحديد المعدات المناسبة تلقائياً.',
    images: ['/assets/about-lab.webp'],
  },
};

export default function CfmCalculatorPage() {
  return <CfmCalculatorContent />;
}
