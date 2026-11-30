import { ClientesPage } from '@/views/clientes';
import { BreadcrumbSchema } from '@/components/schema';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Clientes e Parceiros — Obras Públicas e Privadas no Amazonas',
  description:
    'Órgãos públicos, unidades militares, empresas e condomínios em Manaus e no Amazonas que confiam na engenharia da VR Lopes.',
  path: '/clientes',
});

export default function Page() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Clientes', path: '/clientes' }]} />
      <ClientesPage />
    </>
  );
}
