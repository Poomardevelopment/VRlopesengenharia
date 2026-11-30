import { LGPDPage } from '@/views/lgpd';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'LGPD e proteção de dados',
  description: 'Informações sobre o tratamento de dados pessoais e os direitos dos titulares na VR Lopes Engenharia.',
  path: '/lgpd',
});

export default function Page() {
  return <LGPDPage />;
}
