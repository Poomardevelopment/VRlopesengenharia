import { SustentabilidadePage } from '@/views/sustentabilidade';
import { createPageMetadata } from '@/lib/seo';

export const metadata = createPageMetadata({
  title: 'Sustentabilidade na engenharia',
  description: 'Práticas e compromissos ambientais considerados pela VR Lopes Engenharia em sua atuação.',
  path: '/sustentabilidade',
});

export default function Page() {
  return <SustentabilidadePage />;
}
