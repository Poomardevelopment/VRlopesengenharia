"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { PageHeader } from "@/components/page-header";
import { useToast } from "@/hooks/use-toast";
import {
  Send,
  CheckCircle2,
  Shield,
  Users,
  Award,
  BookOpen,
  Clock,
  AlertCircle,
  MapPin,
  Briefcase,
  HardHat,
  HeartHandshake,
  ArrowRight,
  Sparkles
} from "lucide-react";

const culturaPilares = [
  {
    icon: Shield,
    title: "Segurança Absoluta",
    desc: "Nossos canteiros cumprem rigidamente as NRs de saúde ocupacional. A vida e a integridade física de nossa equipe vêm antes de qualquer prazo."
  },
  {
    icon: Award,
    title: "Rigor Técnico",
    desc: "Valorizamos a busca pela precisão nos processos construtivos, desde a seleção de agregados até os acabamentos finos de alto padrão."
  },
  {
    icon: BookOpen,
    title: "Desenvolvimento Contínuo",
    desc: "Apoiamos o crescimento de nossos operários, encarregados e engenheiros através de treinamentos e oportunidades reais de promoção interna."
  },
  {
    icon: Users,
    title: "Respeito e Inclusão",
    desc: "Cultivamos um ambiente de trabalho integrativo, livre de assédios, que valoriza a diversidade, o trabalho em equipe e o mérito."
  }
];

const beneficios = [
  {
    icon: HardHat,
    title: "Ambiente Seguro (EPI/EPC Premium)",
    desc: "Fornecimento de equipamentos certificados de última geração e fiscalização ativa para proteção individual e coletiva em todas as frentes."
  },
  {
    icon: BookOpen,
    title: "Treinamentos e Capacitação",
    desc: "Cursos de qualificação técnica para operação de maquinário, trabalho em altura (NR-35), eletricidade (NR-10) e movimentação de cargas."
  },
  {
    icon: HeartHandshake,
    title: "Seguro de Vida e Assistência",
    desc: "Garantia de amparo e tranquilidade para o colaborador e sua família em todos os contratos e frentes operacionais."
  },
  {
    icon: Award,
    title: "Plano de Crescimento Real",
    desc: "Oportunidades de progressão de carreira para liderança de equipes em obras civis, suprimentos e logística no Amazonas."
  }
];

const vagas = [
  {
    title: "Encarregado Geral de Obras",
    location: "Manaus e Interior (AM)",
    type: "Banco de Talentos",
    requirements: "Experiência prévia comprovada em leitura de projetos executivos, coordenação de equipes de campo, controle de suprimentos e diários de obra."
  },
  {
    title: "Pedreiro / Carpinteiro / Armador",
    location: "Manaus / Obras Ativas",
    type: "Banco de Talentos",
    requirements: "Experiência em alvenaria estrutural, montagem de fôrmas de madeira e armação de ferragens conforme normas técnicas da ABNT."
  },
  {
    title: "Auxiliar de Almoxarifado e Logística",
    location: "Manaus - Base Operacional",
    type: "Banco de Talentos",
    requirements: "Organização de estoque de ferramentas, cimento, insumos e apoio na cubagem de cargas para transporte terrestre e fluvial."
  },
  {
    title: "Engenheiro Civil / Estagiário de Engenharia",
    location: "Manaus (AM)",
    type: "Banco de Talentos",
    requirements: "Acompanhamento de cronogramas físicos e financeiros, medições de contratos, elaboração de relatórios técnicos e orçamentação."
  }
];

export function CarreirasPage() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nome: "",
    email: "",
    telefone: "",
    area: "Construção / Obras",
    mensagem: ""
  });

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "");
    let formatted = digits;
    if (digits.length > 2) {
      formatted = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
    }
    if (digits.length > 7) {
      formatted = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 12)}`;
    }
    setFormData({ ...formData, telefone: formatted.slice(0, 15) });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const sanitizeName = (name: string) => {
      return name
        .trim()
        .replace(/[<>]/g, "")
        .split(/\s+/)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(" ");
    };
    const nameSanitized = sanitizeName(formData.nome);

    if (nameSanitized.split(" ").length < 2) {
      toast({
        title: "Nome incompleto",
        description: "Por favor, insira o seu nome e sobrenome completos.",
        variant: "destructive"
      });
      return;
    }

    const emailSanitized = formData.email.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailSanitized)) {
      toast({
        title: "E-mail inválido",
        description: "Por favor, insira um e-mail com formato válido.",
        variant: "destructive"
      });
      return;
    }

    const rawPhoneDigits = formData.telefone.replace(/\D/g, "");
    if (rawPhoneDigits.length < 10 || rawPhoneDigits.length > 11) {
      toast({
        title: "Telefone inválido",
        description: "O número de telefone deve conter o DDD e ter 10 ou 11 dígitos.",
        variant: "destructive"
      });
      return;
    }

    const messageSanitized = formData.mensagem.replace(/[<>]/g, "").trim();

    toast({
      title: "Dados registrados com sucesso!",
      description: "Redirecionando para o WhatsApp do RH para envio do seu currículo em PDF...",
    });

    const messageText = `Olá! Meu nome é ${nameSanitized}. Gostaria de me cadastrar no Banco de Talentos para a área de "${formData.area}".
E-mail: ${emailSanitized}
Telefone: ${formData.telefone}
Apresentação: ${messageSanitized || "Não informada"}

Estou com meu currículo em PDF preparado para envio!`;

    const encodedMessage = encodeURIComponent(messageText);
    const whatsappUrl = `https://wa.me/5592981141243?text=${encodedMessage}`;

    setTimeout(() => {
      window.open(whatsappUrl, "_blank");
    }, 1500);
  };

  return (
    <>
      <PageHeader
        title="Trabalhe Conosco"
        subtitle="Construindo carreiras sólidas e seguras. Faça parte do nosso time e banco de talentos no Amazonas."
        breadcrumbs={[{ label: "Sobre", href: "/sobre" }, { label: "Carreiras" }]}
        bgClass="bg-secondary"
      />

      {/* ── 1. Cultura de Trabalho ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-primary font-bold uppercase tracking-widest text-xs">Valores em Prática</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-5xl font-display font-bold text-secondary mb-4">
              Nossa Cultura de Trabalho
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Acreditamos que a solidez de nossas obras provém do respeito, segurança e integridade de nossas equipes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {culturaPilares.map((pilar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-white dark:bg-card border border-border/70 rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 border-b-4 border-b-transparent hover:border-b-primary"
              >
                <div>
                  <div className="w-13 h-13 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors shadow-2xs">
                    <pilar.icon size={26} />
                  </div>
                  <h3 className="text-lg font-display font-bold text-secondary dark:text-foreground mb-3 group-hover:text-primary transition-colors">
                    {pilar.title}
                  </h3>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    {pilar.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 2. Benefícios ── */}
      <section className="py-24 bg-muted/40 border-t border-b border-border/60">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Vantagens Corporativas</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Benefícios de Fazer Parte do Nosso Time
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Cuidado integral com a integridade física, saúde e desenvolvimento profissional do nosso time.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {beneficios.map((ben, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 p-6 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-2xs hover:border-primary/40 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  <ben.icon size={22} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-secondary dark:text-foreground text-base mb-1.5 group-hover:text-primary transition-colors">
                    {ben.title}
                  </h4>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed">
                    {ben.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. Vagas & Banco de Talentos ── */}
      {/* <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-5xl"> */}
      {/* <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Oportunidades</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Perfis do Nosso Banco de Talentos
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Recebemos currículos continuamente para alimentar nossas frentes de obras públicas, residenciais e logística.
            </p>
          </div> */}

      {/* <div className="space-y-4">
            {vagas.map((vaga, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="p-6 sm:p-7 bg-white dark:bg-card border border-border/70 rounded-2xl shadow-2xs hover:border-primary/50 hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-4 group"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h3 className="font-display font-bold text-lg sm:text-xl text-secondary dark:text-foreground group-hover:text-primary transition-colors">
                      {vaga.title}
                    </h3>
                    <span className="bg-primary/10 border border-primary/20 text-primary text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded-full">
                      {vaga.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
                    <MapPin size={14} className="text-primary shrink-0" />
                    <span>{vaga.location}</span>
                  </div>

                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed max-w-2xl pt-1">
                    {vaga.requirements}
                  </p>
                </div>

                <div className="shrink-0 pt-2 md:pt-0">
                  <span className="inline-flex items-center gap-1.5 text-primary text-xs font-bold uppercase tracking-wider group-hover:translate-x-1 transition-transform">
                    Cadastrar <ArrowRight size={14} />
                  </span>
                </div>
              </motion.div>
            ))}
          </div> */}
      {/* </div>
      </section> */}

      {/* ── 4. Formulário de Inscrição no Banco de Talentos ── */}
      <section className="py-24 bg-muted/40 border-t border-border/60">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-primary font-bold uppercase tracking-widest text-xs">Inscrição</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-secondary mb-4">
              Cadastre seu Perfil Profissional
            </h2>
            <p className="text-muted-foreground text-base">
              Preencha os dados abaixo e envie seu currículo diretamente para nossa equipe de Recursos Humanos.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-8 sm:p-10 bg-white dark:bg-card border border-border/80 rounded-3xl shadow-xl space-y-6"
          >
            {/* Aviso de Currículo no WhatsApp */}
            <div className="flex items-start gap-3.5 p-5 bg-primary/10 border border-primary/25 rounded-2xl text-foreground">
              <div className="w-9 h-9 rounded-xl bg-primary/20 flex items-center justify-center text-primary shrink-0 mt-0.5">
                <AlertCircle size={20} />
              </div>
              <div className="text-xs sm:text-sm leading-relaxed">
                <strong className="text-secondary dark:text-foreground block mb-0.5">
                  Atenção para o envio do currículo:
                </strong>
                Preencha os dados e <strong>tenha seu arquivo de currículo em PDF preparado</strong> em seu celular ou computador. Após submeter o formulário, você será direcionado para o nosso canal de WhatsApp do RH para realizar o envio direto do documento.
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="nome" className="text-xs font-bold uppercase tracking-wider text-secondary dark:text-foreground">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    id="nome"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    className="border border-input rounded-xl px-4 py-3.5 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    placeholder="Seu nome completo"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-secondary dark:text-foreground">
                    E-mail de Contato *
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="border border-input rounded-xl px-4 py-3.5 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    placeholder="exemplo@email.com"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="telefone" className="text-xs font-bold uppercase tracking-wider text-secondary dark:text-foreground">
                    Telefone / WhatsApp *
                  </label>
                  <input
                    type="text"
                    id="telefone"
                    value={formData.telefone}
                    onChange={handlePhoneChange}
                    className="border border-input rounded-xl px-4 py-3.5 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                    placeholder="(92) 99999-9999"
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="area" className="text-xs font-bold uppercase tracking-wider text-secondary dark:text-foreground">
                    Área de Interesse *
                  </label>
                  <select
                    id="area"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="border border-input rounded-xl px-4 py-3.5 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all"
                  >
                    <option>Construção / Obras Civis</option>
                    <option>Engenharia / Gestão de Projetos</option>
                    <option>Administrativo / Financeiro / Compras</option>
                    <option>Logística / Almoxarifado / Frota</option>
                    <option>Segurança do Trabalho (SST)</option>
                    <option>Outros</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="mensagem" className="text-xs font-bold uppercase tracking-wider text-secondary dark:text-foreground">
                  Resumo Profissional / Apresentação
                </label>
                <textarea
                  id="mensagem"
                  rows={4}
                  value={formData.mensagem}
                  onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                  className="border border-input rounded-xl px-4 py-3.5 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all resize-none"
                  placeholder="Conte-nos brevemente sobre sua experiência, obras que já participou ou qualificações..."
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-3 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all group cursor-pointer shadow-md text-base"
              >
                <span>Cadastrar Dados e Enviar Currículo no WhatsApp</span>
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                  <Send size={18} />
                </div>
              </button>
            </form>
          </motion.div>

        </div>
      </section>
    </>
  );
}
