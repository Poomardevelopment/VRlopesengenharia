import { PrivacidadePage } from '@/views/privacidade';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Política de privacidade',
  description: 'Política de privacidade e informações sobre o uso de dados no site da VR Lopes Engenharia.',
  path: '/privacidade',
});

export default function Page() {
  return <PrivacidadePage />;
}
