import { AtuacaoMateriaisPage } from '@/views/atuacao-materiais';
import { BreadcrumbSchema, ServiceSchema } from '@/components/schema';
import { getCoreService } from '@/data/services';
import { createPageMetadata } from '@/lib/seo';

const service = getCoreService('materiais');

export const metadata = createPageMetadata({
  title: 'Fornecimento de Materiais e Logística para Obras no Amazonas',
  description: service.description,
  path: service.path,
  keywords: [
    'fornecimento de materiais de construção Manaus',
    'logística de obras Amazonas',
    'insumos construção civil Manaus',
    'suprimentos engenharia Região Norte',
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
      <AtuacaoMateriaisPage />
    </>
  );
}
