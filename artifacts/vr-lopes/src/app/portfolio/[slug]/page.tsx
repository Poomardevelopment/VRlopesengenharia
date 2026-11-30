import { permanentRedirect } from "next/navigation";

type PortfolioSlugPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PortfolioSlugPageProps) {
  const { slug } = await params;
  const safeSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ? slug : "";
  permanentRedirect(safeSlug ? `/projetos/${safeSlug}` : "/projetos");
}
