import { ProjetosPage } from '@/views/projetos';
import { BreadcrumbSchema } from '@/components/schema';
import { readProjects } from '@/lib/projects';
import { createPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';
export const metadata = createPageMetadata({
  title: 'Projetos e Obras de Engenharia em Manaus e Amazonas',
  description:
    'Conheça o catálogo de projetos residenciais de alto padrão, reformas e obras executadas pela VR Lopes Engenharia em Manaus e no Amazonas.',
  path: '/projetos',
  keywords: [
    'projetos residenciais Manaus',
    'portfólio construtora Amazonas',
    'obras executadas Manaus',
    'casas de alto padrão Amazonas',
  ],
});

type ProjectsRouteProps = {
  searchParams?: Promise<{ q?: string | string[] }>;
};

export default async function Page({ searchParams }: ProjectsRouteProps) {
  const resolvedParams = searchParams ? await searchParams : undefined;
  const rawQuery = resolvedParams?.q;
  const initialSearch =
    typeof rawQuery === 'string'
      ? rawQuery.trim().slice(0, 120)
      : Array.isArray(rawQuery) && typeof rawQuery[0] === 'string'
        ? rawQuery[0].trim().slice(0, 120)
        : '';

  let projects: Awaited<ReturnType<typeof readProjects>> = null;

  try {
    projects = await readProjects();
  } catch {
    projects = null;
  }

  return (
    <>
      <BreadcrumbSchema items={[{ name: 'Projetos', path: '/projetos' }]} />
      <ProjetosPage projects={projects ?? []} initialSearch={initialSearch} />
    </>
  );
}
