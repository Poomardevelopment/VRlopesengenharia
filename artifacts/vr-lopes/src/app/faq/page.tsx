import { FAQPage } from '@/views/faq';
import { BreadcrumbSchema, FaqSchema } from '@/components/schema';
import { FAQ_ITEMS } from '@/data/faq';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Perguntas Frequentes sobre Obras e Engenharia',
  description:
    'Respostas sobre orçamentos, prazos, visita técnica, financiamento, garantias e contratação de obras com a VR Lopes Engenharia em Manaus e no Amazonas.',
  path: '/faq',
  keywords: [
    'dúvidas construção civil Manaus',
    'orçamento de obra Amazonas',
    'visita técnica construtora Manaus',
    'garantia de obra engenharia',
  ],
});

export default function Page() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Perguntas Frequentes', path: '/faq' }]} />
      <FaqSchema items={FAQ_ITEMS} />
      <FAQPage />
    </>
  );
}
