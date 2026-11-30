import { ResponsabilidadePage } from '@/views/responsabilidade';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Responsabilidade social',
  description: 'Compromissos e iniciativas de responsabilidade social da VR Lopes Engenharia no Amazonas.',
  path: '/responsabilidade',
});

export default function Page() {
  return <ResponsabilidadePage />;
}
