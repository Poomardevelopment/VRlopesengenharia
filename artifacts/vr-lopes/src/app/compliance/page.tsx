import { CompliancePage } from '@/views/compliance';
import { BreadcrumbSchema } from '@/components/schema';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Governança, Ética e Compliance na Construção Civil',
  description:
    'Conheça o programa de integridade, transparência contratual e compliance técnico da VR Lopes Engenharia em obras públicas e privadas.',
  path: '/compliance',
});

export default function Page() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Compliance', path: '/compliance' }]} />
      <CompliancePage />
    </>
  );
}
