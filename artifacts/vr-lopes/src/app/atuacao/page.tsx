import { AtuacaoPage } from '@/views/atuacao';
import { BreadcrumbSchema } from '@/components/schema';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Áreas de Atuação em Engenharia Civil no Amazonas',
  description:
    'Soluções da VR Lopes Engenharia em Manaus e no Amazonas: obras públicas, construção residencial de alto padrão, reformas em condomínios e fornecimento de materiais.',
  path: '/atuacao',
  keywords: [
    'engenharia civil Manaus',
    'construtora Amazonas',
    'obras públicas Manaus',
    'construção residencial alto padrão Manaus',
    'manutenção de condomínios Manaus',
  ],
});

export default function Page() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Atuação', path: '/atuacao' }]} />
      <AtuacaoPage />
    </>
  );
}
