import type { Metadata } from 'next';
import PrivacyContent from '@/components/PrivacyContent';

export const metadata: Metadata = {
  title: 'سياسة الخصوصية والشروط | Privacy & Warranty Policy | HEX Industrial KSA',
  description: 'سياسة الخصوصية وشروط الضمان المعتمدة لدى شركة HEX للصناعات الدولية.',
  openGraph: {
    title: 'سياسة الخصوصية والشروط | Privacy & Warranty Policy | HEX Industrial KSA',
    description: 'سياسة الخصوصية وشروط الضمان المعتمدة لدى شركة HEX للصناعات الدولية.',
  },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
