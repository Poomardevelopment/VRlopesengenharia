import { CarreirasPage } from '@/views/carreiras';
import { BreadcrumbSchema } from '@/components/schema';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Trabalhe Conosco — Vagas em Engenharia Civil em Manaus',
  description:
    'Envie seu currículo e faça parte da equipe de engenharia, obras e gestão técnica da VR Lopes Engenharia em Manaus e no Amazonas.',
  path: '/carreiras',
});

export default function Page() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Trabalhe Conosco', path: '/carreiras' }]} />
      <CarreirasPage />
    </>
  );
}
