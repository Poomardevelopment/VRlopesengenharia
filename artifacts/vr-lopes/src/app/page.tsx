import type { Metadata } from 'next';
import { HomePage } from '@/views/home';
import { readRecentProjects } from '@/lib/projects';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  alternates: {
    canonical: SITE_URL,
    languages: {
      'pt-BR': SITE_URL,
      'x-default': SITE_URL,
    },
  },
};

export default async function Page() {
  let homeProjects: Awaited<ReturnType<typeof readRecentProjects>> = null;

  try {
    homeProjects = await readRecentProjects(3);
  } catch {
    homeProjects = null;
  }

  const heroImages = [
    "/hero/house-01.webp",
    "/hero/house-02.webp",
    "/hero/house-03.webp",
    "/hero/house-04.webp",
  ];

  return <HomePage projects={homeProjects ?? []} heroImages={heroImages} />;
}
