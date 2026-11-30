import { SobrePage } from '@/views/sobre';
import { BreadcrumbSchema } from '@/components/schema';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Quem Somos — Construtora e Engenharia Civil em Manaus',
  description:
    'Conheça a VR Lopes Engenharia, construtora em Manaus especializada em obras públicas, residências de alto padrão, reformas em condomínios e engenharia no Amazonas.',
  path: '/sobre',
  keywords: [
    'VR Lopes Engenharia',
    'construtora em Manaus',
    'empresa de engenharia Amazonas',
    'quem somos VR Lopes',
  ],
});

export default function Page() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Sobre', path: '/sobre' }]} />
      <SobrePage />
    </>
  );
}
