"use client";

import engPublicaImg from "@assets/generated_images/eng-publica.jpg";
import engIndustrialImg from "@assets/generated_images/eng-industrial.png";
import Link from "next/link";
import { optimizeProjectImage } from "@/lib/image-url";

function OriginalHero({ projectImages = [] }: { projectImages?: string[] }) {
  const imageClass = "w-[320px] md:w-[480px] lg:w-[560px] h-[150px] md:h-[220px] lg:h-[260px] rounded-lg overflow-hidden border border-border/50 shadow-md relative group cursor-pointer";
  const realImages = projectImages.filter((image) => image.startsWith("/") || /^https?:\/\//i.test(image));
  const projectImage = (index: number) => {
    const source = realImages.length > 0 ? realImages[index % realImages.length] : engPublicaImg.src;
    return optimizeProjectImage(source, { width: 900, quality: 75 });
  };

  const image = (
    src: string,
    alt: string,
    options?: { priority?: boolean; decorative?: boolean },
  ) => (
    <div className={imageClass}>
      <img
        src={src}
        alt={options?.decorative ? "" : alt}
        aria-hidden={options?.decorative ? true : undefined}
        width={560}
        height={260}
        loading={options?.priority ? "eager" : "lazy"}
        fetchPriority={options?.priority ? "high" : undefined}
        decoding="async"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
    </div>
  );

  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center bg-background py-20 lg:py-0 overflow-hidden">
      <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-8 items-center pt-28 lg:pt-16 relative z-10">
        <div className="w-full lg:w-[52%] xl:w-[55%] flex flex-col justify-center pl-6 md:pl-12 lg:pl-20 xl:pl-28 pr-6 lg:pr-24 py-12 lg:py-28 bg-background relative z-30">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-[2px] w-12 bg-primary"></div>
              <span className="text-primary font-bold uppercase tracking-wider text-sm md:text-base">Engenharia, Gestão e Compromisso</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground leading-[1.12] tracking-tight mb-6">
              Construindo <br />
              <span className="text-foreground tracking-wide font-extrabold">infraestrutura.</span><br />
              Transformando vidas.
            </h1>
          </div>
          <div>
            <p className="text-base md:text-lg text-muted-foreground mb-10 leading-relaxed font-light">Da engenharia à execução: soluções completas para construir, reformar e cuidar do seu patrimônio, unindo rigor técnico, planejamento e qualidade executiva.</p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/projetos" className="bg-primary text-primary-foreground px-8 py-4 rounded-sm font-semibold text-lg hover:bg-primary/90 transition-all hover:-translate-y-0.5 cursor-pointer shadow-sm">Conheça nossos projetos</Link>
              <Link href="/atuacao" className="bg-transparent text-foreground border border-border px-8 py-4 rounded-sm font-semibold text-lg hover:bg-muted/40 transition-all cursor-pointer">Saiba mais</Link>
            </div>
          </div>
        </div>
        <div className="w-full lg:w-[48%] xl:w-[45%] relative overflow-hidden h-[500px] md:h-[650px] lg:h-[840px] flex flex-col justify-center gap-6 z-10 lg:-ml-8">
          <div className="w-full overflow-hidden flex"><div className="flex gap-6 w-max animate-hero-marquee-slow"><div className="flex gap-6">{image(projectImage(0), "Projeto residencial de alto padrão executado pela VR Lopes Engenharia em Manaus", { priority: true })}{image(engPublicaImg.src, "Obra pública de engenharia civil executada no Amazonas")}</div><div className="flex gap-6" aria-hidden="true">{image(projectImage(0), "", { decorative: true })}{image(engPublicaImg.src, "", { decorative: true })}</div></div></div>
          <div className="w-full overflow-hidden flex"><div className="flex gap-6 w-max animate-hero-marquee-fast"><div className="flex gap-6">{image(projectImage(1), "Projeto residencial moderno desenvolvido pela VR Lopes Engenharia", { priority: true })}{image(projectImage(2), "Construção civil de alto padrão em Manaus pela VR Lopes Engenharia")}</div><div className="flex gap-6" aria-hidden="true">{image(projectImage(1), "", { decorative: true })}{image(projectImage(2), "", { decorative: true })}</div></div></div>
          <div className="w-full overflow-hidden flex"><div className="flex gap-6 w-max animate-hero-marquee-slow"><div className="flex gap-6">{image(engIndustrialImg.src, "Operação e logística de materiais para obras no Amazonas")}{image(projectImage(3), "Obra executada pela VR Lopes Engenharia em Manaus")}</div><div className="flex gap-6" aria-hidden="true">{image(engIndustrialImg.src, "", { decorative: true })}{image(projectImage(3), "", { decorative: true })}</div></div></div>
        </div>
      </div>
    </section>
  );
}

export function Hero({ projectImages = [] }: { projectImages?: string[] }) {
  return <OriginalHero projectImages={projectImages} />;
}
