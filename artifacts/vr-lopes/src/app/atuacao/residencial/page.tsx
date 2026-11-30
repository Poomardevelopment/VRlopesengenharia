import { AtuacaoResidencialPage } from '@/views/atuacao-residencial';
import { BreadcrumbSchema, ServiceSchema } from '@/components/schema';
import { getCoreService } from '@/data/services';
import { createPageMetadata } from '@/lib/seo';

const service = getCoreService('residencial');

export const metadata = createPageMetadata({
  title: 'Construção Residencial de Alto Padrão em Manaus',
  description: service.description,
  path: service.path,
  keywords: [
    'construção residencial Manaus',
    'casas de alto padrão Manaus',
    'construtora residencial Amazonas',
    'reforma residencial Manaus',
    'projeto casa condomínio Manaus',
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
      <AtuacaoResidencialPage />
    </>
  );
}
