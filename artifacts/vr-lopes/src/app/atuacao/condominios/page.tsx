import { AtuacaoCondominiosPage } from '@/views/atuacao-condominios';
import { BreadcrumbSchema, ServiceSchema } from '@/components/schema';
import { getCoreService } from '@/data/services';
import { createPageMetadata } from '@/lib/seo';

const service = getCoreService('condominios');

export const metadata = createPageMetadata({
  title: 'Engenharia e Manutenção para Condomínios em Manaus',
  description: service.description,
  path: service.path,
  keywords: [
    'manutenção predial Manaus',
    'engenharia para condomínios Manaus',
    'reforma de fachada condomínio Amazonas',
    'impermeabilização predial Manaus',
    'laudo técnico condomínio AM',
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
      <AtuacaoCondominiosPage />
    </>
  );
}
