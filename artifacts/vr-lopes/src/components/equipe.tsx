"use client";

// import { motion } from "framer-motion";
// import { Users, Linkedin, ArrowRight } from "lucide-react";
// import Link from "next/link";
// import p1Img from "@assets/generated_images/team-placeholder-1.jpg";
// import p2Img from "@assets/generated_images/team-placeholder-2.jpg";
// import p3Img from "@assets/generated_images/team-placeholder-3.jpg";
// import p4Img from "@assets/generated_images/team-placeholder-4.jpg";
// import p5Img from "@assets/generated_images/team-placeholder-5.jpg";

// const team = [
//   {
//     name: "Valéria Rodrigues Lopes",
//     role: "CEO",
//     image: p1Img.src,
//     description: "Gestão estratégica, governança corporativa e solidez institucional da empresa."
//   },
//   {
//     name: "Welib Ferreira Santos",
//     role: "Eng. Civil e Eletricista (RT)",
//     image: p2Img.src,
//     description: "Responsável Técnico geral, dimensionamento estrutural e coordenação de canteiros."
//   },
//   {
//     name: "Fabiana da Silva Nascimento",
//     role: "Diretora Administrativa",
//     image: p5Img.src,
//     description: "Gestão de suprimentos, controladoria financeira e contratos administrativos."
//   },
//   {
//     name: "Kevin Ferreira Correa",
//     role: "Eng. Residencial e Condomínios",
//     image: p4Img.src,
//     description: "Especialista em obras Turnkey de alto padrão, retrofits e manutenção condominial."
//   },
//   {
//     name: "Joserbal Vieira",
//     role: "Eng. de Obras Públicas",
//     image: p3Img.src,
//     description: "Gestão técnica de infraestrutura pública, pavimentação e contratos governamentais."
//   }
// ];

export function Equipe() {
  return null;
  /*
  return (
    <section id="equipe" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-[2px] w-10 bg-primary"></div>
            <span className="text-primary font-bold uppercase tracking-wider text-xs">
              Corpo Diretivo
            </span>
            <div className="h-[2px] w-10 bg-primary"></div>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-secondary mb-4">
            Liderança que constrói<span className="text-primary">.</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Por trás de cada grande obra no Amazonas, existe uma gestão técnica, administrativa e operacional focada em resultados e excelência.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 items-stretch">
          {team.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="h-full"
            >
              <div className="group flex flex-col h-full bg-white dark:bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/60 hover:-translate-y-1.5 border-b-4 border-b-transparent hover:border-b-primary">
                
                <div className="relative h-60 w-full overflow-hidden bg-secondary">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-90 group-hover:opacity-100" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent" />
                </div>

                <div className="relative -mt-7 ml-5 mr-5 z-10 flex items-center justify-between">
                  <div className="w-12 h-12 rounded-full bg-secondary border-4 border-white dark:border-card flex items-center justify-center text-white shadow-md group-hover:bg-primary group-hover:scale-105 transition-all duration-300">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                </div>

                <div className="p-5 pt-3 flex flex-col flex-grow justify-between text-left">
                  <div>
                    <p className="text-primary font-bold uppercase tracking-wider text-[11px] mb-1">
                      {member.role}
                    </p>
                    <h3 className="font-display font-bold text-secondary dark:text-foreground text-base mb-2 leading-snug group-hover:text-primary transition-colors">
                      {member.name}
                    </h3>
                    <p className="text-muted-foreground text-xs leading-relaxed">
                      {member.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border/40 mt-4 flex items-center justify-between">
                    <Link
                      href="/equipe"
                      className="text-xs font-semibold text-muted-foreground group-hover:text-primary inline-flex items-center gap-1.5 transition-all group-hover:gap-2.5"
                    >
                      <span>Ver perfil completo</span>
                      <ArrowRight size={13} className="text-primary" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
  */
}
