import { QualidadePage } from '@/views/qualidade';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Política de qualidade',
  description: 'Como a VR Lopes organiza planejamento, acompanhamento e controle de qualidade em seus serviços.',
  path: '/qualidade',
});

export default function Page() {
  return <QualidadePage />;
}
