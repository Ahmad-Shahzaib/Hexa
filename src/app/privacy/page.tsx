import type { Metadata } from 'next';
import PrivacyContent from '@/components/PrivacyContent';
import { getPageSections } from '@/lib/api';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'سياسة الخصوصية والشروط | Privacy & Warranty Policy | HEX Industrial KSA',
  description: 'سياسة الخصوصية وشروط الضمان المعتمدة لدى شركة HEX للصناعات الدولية.',
  openGraph: {
    title: 'سياسة الخصوصية والشروط | Privacy & Warranty Policy | HEX Industrial KSA',
    description: 'سياسة الخصوصية وشروط الضمان المعتمدة لدى شركة HEX للصناعات الدولية.',
  },
};

export default async function PrivacyPage() {
  const initialSections = await getPageSections('privacy').catch(() => ({}));
  return <PrivacyContent initialSections={initialSections} />;
}
