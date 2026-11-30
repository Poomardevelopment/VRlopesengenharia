import { AtuacaoPublicaPage } from '@/views/atuacao-publica';
import { BreadcrumbSchema, ServiceSchema } from '@/components/schema';
import { getCoreService } from '@/data/services';
import { createPageMetadata } from '@/lib/seo';

const service = getCoreService('publica');

export const metadata = createPageMetadata({
  title: 'Engenharia Pública e Obras Institucionais no Amazonas',
  description: service.description,
  path: service.path,
  keywords: [
    'obras públicas Manaus',
    'engenharia pública Amazonas',
    'licitação construção civil Amazonas',
    'obras militares Manaus',
    'reforma predial órgãos públicos AM',
  ],
});

export default function Page() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: 'Atuação', path: '/atuacao' },
          { name: service.name, path: service.path },
        ]}
      />
      <ServiceSchema
        name={service.name}
        serviceType={service.serviceType}
        description={service.description}
        path={service.path}
      />
      <AtuacaoPublicaPage />
    </>
  );
}
