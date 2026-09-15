import { ProjetosPage } from '@/views/projetos';
import { readProjects } from '@/lib/projects';

export const dynamic = 'force-dynamic';

export default async function Page() {
  let projects = null;

  try {
    projects = await readProjects();
  } catch {
    projects = null;
  }

  if (projects === null && process.env.NODE_ENV !== 'production') {
    return <ProjetosPage />;
  }

  return <ProjetosPage projects={projects ?? []} />;
}
