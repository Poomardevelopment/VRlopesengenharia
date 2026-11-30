import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Globe2,
  MapPin,
  PlayCircle,
} from "lucide-react";
import { notFound } from "next/navigation";
import { BreadcrumbSchema } from "@/components/schema";
import { readProjectBySlug } from "@/lib/projects";
import { optimizeProjectImage } from "@/lib/image-url";
import { getYouTubeEmbedUrl, isSafeHttpsUrl } from "@/lib/project-media";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { whatsappHref } from "@/lib/site-settings";
import { readSiteSettings } from "@/lib/site-settings-server";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

const getProject = cache(async (slug: string) => {
  return readProjectBySlug(slug).catch(() => null);
});

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  if (!project) return { title: "Projeto não encontrado" };

  const image = project.images[0]
    ? optimizeProjectImage(project.images[0], { width: 1200, quality: 80 })
    : undefined;
  const canonicalUrl = `${SITE_URL}/projetos/${project.slug}`;

  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "article",
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: "pt_BR",
      title: `${project.title} | ${SITE_NAME}`,
      description: project.description,
      ...(image ? { images: [{ url: image, alt: project.title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${SITE_NAME}`,
      description: project.description,
      ...(image ? { images: [image] } : {}),
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const heroImage = project.images[0]
    ? optimizeProjectImage(project.images[0], { width: 1400, quality: 80 })
    : null;
  const youtubeEmbedUrl = getYouTubeEmbedUrl(project.youtubeUrl);
  const tour360Url = isSafeHttpsUrl(project.tour360Url) ? project.tour360Url : null;
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: `${SITE_URL}/projetos/${project.slug}`,
    ...(heroImage ? { image: heroImage } : {}),
    creator: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    locationCreated: { "@type": "Place", name: project.location },
    ...(youtubeEmbedUrl
      ? {
          video: {
            "@type": "VideoObject",
            name: `Vídeo do projeto ${project.title}`,
            description: project.description,
            embedUrl: youtubeEmbedUrl,
            ...(heroImage ? { thumbnailUrl: heroImage } : {}),
          },
        }
      : {}),
  };

  return (
    <article className="bg-background pb-24 pt-32">
      <BreadcrumbSchema
        items={[
          { name: "Projetos", path: "/projetos" },
          { name: project.title, path: `/projetos/${project.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
      <div className="container mx-auto max-w-6xl px-6">
        <Link
          href="/projetos"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Voltar ao catálogo
        </Link>

        <header className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              {project.category.join(" · ") || "Projeto de engenharia"}
            </p>
            <h1 className="text-4xl font-display font-bold leading-tight text-foreground md:text-6xl">
              {project.title}
            </h1>
            <p className="mt-5 flex items-start gap-2 text-base text-muted-foreground">
              <MapPin className="mt-0.5 shrink-0 text-primary" size={18} aria-hidden="true" />
              {project.location}
            </p>
          </div>
          <p className="text-lg leading-relaxed text-muted-foreground">{project.description}</p>
        </header>

        {heroImage && (
          <div className="mt-12 overflow-hidden rounded-3xl bg-secondary shadow-xl">
            <img
              src={heroImage}
              alt={`${project.title} — imagem principal`}
              width={1400}
              height={840}
              fetchPriority="high"
              decoding="async"
              className="aspect-[5/3] h-auto w-full object-cover"
            />
          </div>
        )}

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
          <section aria-labelledby="project-details-title">
            <h2 id="project-details-title" className="text-2xl font-display font-bold text-foreground">
              Detalhes do projeto
            </h2>
            <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["Status", project.status],
                ["Estilo", project.style],
                ["Área construída", project.area > 0 ? `${project.area} m²` : "Não informado"],
                ["Pavimentos", project.pavimentos > 0 ? String(project.pavimentos) : "Não informado"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-border/70 bg-card p-4">
                  <dt className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{label}</dt>
                  <dd className="mt-2 font-semibold text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section aria-labelledby="project-features-title">
            <h2 id="project-features-title" className="text-2xl font-display font-bold text-foreground">
              Características
            </h2>
            <ul className="mt-5 space-y-3">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-primary" size={17} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {(youtubeEmbedUrl || tour360Url) && (
          <section aria-labelledby="project-media-title" className="mt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">Experiência do projeto</p>
                <h2 id="project-media-title" className="mt-2 text-2xl font-display font-bold text-foreground">
                  Veja este projeto por outros ângulos
                </h2>
              </div>
              {tour360Url && (
                <a
                  href={tour360Url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
                >
                  <Globe2 size={17} aria-hidden="true" />
                  Abrir tour 360
                  <ExternalLink size={15} aria-hidden="true" />
                </a>
              )}
            </div>

            {youtubeEmbedUrl && (
              <div className="mt-6 overflow-hidden rounded-3xl border border-border/70 bg-secondary shadow-lg">
                <div className="flex items-center gap-2 px-5 py-4 text-sm font-semibold text-white">
                  <PlayCircle size={18} aria-hidden="true" />
                  Vídeo do projeto
                </div>
                <div className="aspect-video bg-black">
                  <iframe
                    src={youtubeEmbedUrl}
                    title={`Vídeo do projeto ${project.title}`}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full"
                  />
                </div>
              </div>
            )}
          </section>
        )}

        {project.images.length > 1 && (
          <section aria-labelledby="project-gallery-title" className="mt-14">
            <h2 id="project-gallery-title" className="text-2xl font-display font-bold text-foreground">
              Imagens do projeto
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.images.slice(1).map((image, index) => (
                <img
                  key={image}
                  src={optimizeProjectImage(image, { width: 900, quality: 75 })}
                  alt={`${project.title} — imagem ${index + 2}`}
                  width={900}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/2] w-full rounded-2xl object-cover"
                />
              ))}
            </div>
          </section>
        )}

        <div className="mt-14 flex flex-wrap gap-4 border-t border-border/70 pt-8">
          <Link
            href="/projetos"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold text-foreground hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Ver outros projetos
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <a
            href={whatsappHref(await readSiteSettings(), `Olá! Tenho interesse no projeto "${project.title}".`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            Falar sobre este projeto
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
