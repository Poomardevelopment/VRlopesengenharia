import { TermosPage } from '@/views/termos';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Termos de uso',
  description: 'Termos e condições de uso do site da VR Lopes Engenharia.',
  path: '/termos',
});

export default function Page() {
  return <TermosPage />;
}
