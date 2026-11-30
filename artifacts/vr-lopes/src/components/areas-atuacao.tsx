"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import engPublicaImg from "@assets/generated_images/eng-publica.jpg";
import engResidencialImg from "@assets/generated_images/eng-residencial.jpg";
import engCondominiosImg from "@assets/generated_images/eng-condominios.jpg";
import engIndustrialImg from "@assets/generated_images/eng-industrial.png";
import { Building2, Home, Building, PackageSearch, ArrowRight, CheckCircle2 } from "lucide-react";
import { CORE_SERVICES } from "@/data/services";

const AREA_VISUALS = {
  residencial: { icon: Home, image: engResidencialImg.src },
  condominios: { icon: Building, image: engCondominiosImg.src },
  publica: { icon: Building2, image: engPublicaImg.src },
  materiais: { icon: PackageSearch, image: engIndustrialImg.src },
} as const;

const areas = CORE_SERVICES.map((service) => ({
  id: service.id,
  href: service.path,
  title: service.name,
  tag: service.tag,
  icon: AREA_VISUALS[service.id].icon,
  image: AREA_VISUALS[service.id].image,
  description: service.description,
  items: service.items.slice(0, 3),
}));

export function AreasAtuacao() {
  return (
    <section id="atuacao" className="py-24 bg-muted/40 border-t border-b border-border/60">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[2px] w-10 bg-primary" />
            <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">
              Áreas de Atuação
            </span>
            <div className="h-[2px] w-10 bg-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-secondary dark:text-foreground mb-4">
            Especialidade em cada frente de obra<span className="text-primary">.</span>
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Da infraestrutura pública às residências de alto padrão. Equipes dedicadas para cada segmento, garantindo que as especificidades de cada projeto sejam respeitadas.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {areas.map((area, idx) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white dark:bg-card rounded-3xl overflow-hidden border border-border/70 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col group hover:-translate-y-1 border-b-4 border-b-transparent hover:border-b-primary"
            >
              {/* Top Image Box */}
              <div className="h-64 overflow-hidden relative bg-secondary">
                <img
                  src={area.image}
                  alt={area.title}
                  width={900}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/30 to-transparent" />

                {/* Floating Tag and Icon */}
                <div className="absolute top-5 left-5 flex items-center gap-2">
                  <div className="w-11 h-11 rounded-full bg-secondary border-2 border-white/40 flex items-center justify-center text-primary shadow-lg group-hover:bg-primary group-hover:text-white transition-colors">
                    <area.icon size={20} />
                  </div>
                  <span className="text-[11px] uppercase font-bold tracking-wider px-3 py-1 rounded-full bg-secondary/80 text-white backdrop-blur-md border border-white/10">
                    {area.tag}
                  </span>
                </div>

                <div className="absolute bottom-5 left-6 right-6">
                  <h3 className="text-2xl font-display font-bold text-white group-hover:text-primary transition-colors">
                    {area.title}
                  </h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    {area.description}
                  </p>

                  <div className="space-y-2 mb-8 p-5 bg-muted/30 rounded-2xl border border-border/50">
                    {area.items.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/80 font-medium">
                        <CheckCircle2 size={15} className="text-primary shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href={area.href}
                  className="inline-flex items-center justify-between gap-3 text-secondary dark:text-foreground font-bold text-sm uppercase tracking-wider group-hover:text-primary transition-colors pt-2 border-t border-border/60 cursor-pointer"
                >
                  <span>Conhecer detalhes da atuação</span>
                  <div className="w-8 h-8 rounded-full bg-primary/10 group-hover:bg-primary text-primary group-hover:text-white flex items-center justify-center transition-all">
                    <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
