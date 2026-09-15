"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import heroImg from "@assets/generated_images/hero.jpg";
import engPublicaImg from "@assets/generated_images/eng-publica.jpg";
import engResidencialImg from "@assets/generated_images/eng-residencial.jpg";
import engCondominiosImg from "@assets/generated_images/eng-condominios.jpg";
import engIndustrialImg from "@assets/generated_images/eng-industrial.png";
// import p1Img from "@assets/generated_images/team-placeholder-1.jpg";
// import p2Img from "@assets/generated_images/team-placeholder-2.jpg";
// import p3Img from "@assets/generated_images/team-placeholder-3.jpg";
// import p4Img from "@assets/generated_images/team-placeholder-4.jpg";
import { ArrowRight, Building2, Home, Building, PackageSearch, CheckCircle2, Mail, Phone, MapPin, MessageCircle, Target, Eye, Users, BedDouble, Layers, Maximize2, Ruler, Instagram, Facebook, Linkedin, Send, Scale, Compass, HardHat, CalendarCheck, Leaf, Lightbulb, HeartHandshake, ShieldCheck } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Hero } from "@/components/hero";

/* ───────── DATA ───────── */
const serviceAreas = [
  { href: "/atuacao/residencial", icon: Home, title: "Residências de Alto Padrão", desc: "Do projeto à entrega com rigor técnico e acabamento fino.", image: engResidencialImg.src },
  { href: "/atuacao/condominios", icon: Building, title: "Reformas e Condomínios", desc: "Fachadas, impermeabilização e manutenção predial completa.", image: engCondominiosImg.src },
  { href: "/atuacao/publica", icon: Building2, title: "Obras Públicas & Militares", desc: "Experiência em escolas, creches, UBS e Forças Armadas.", image: engPublicaImg.src },
  { href: "/atuacao/materiais", icon: PackageSearch, title: "Materiais e Logística", desc: "Fornecimento de insumos e transporte integrado para obras.", image: engIndustrialImg.src },
];

const featuredProjects = [
  { id: 1, title: "Residência Nobre – Ponta Negra", quartos: 4, pavimentos: 2, area: 320, terreno: "15m", tag: "Mais Vendido", image: engResidencialImg.src },
  { id: 2, title: "Sobrado Família – Adrianópolis", quartos: 3, pavimentos: 2, area: 210, terreno: "10m", tag: "Residencial", image: engCondominiosImg.src },
  { id: 3, title: "Prédio residêncial - Tarumã", quartos: 5, pavimentos: 3, area: 680, terreno: "20m", tag: "Alto Padrão", image: engPublicaImg.src },
];

// const team = [
//   { name: "Valéria Rodrigues Lopes", role: "Diretoria Administrativa", image: p1Img.src },
//   { name: "Welib Ferreira Santos", role: "Diretoria de Operações", image: p2Img.src },
//   { name: "Josebarl Vieira", role: "Engenharia de Obras Públicas", image: p3Img.src },
//   { name: "Kevin Ferreira", role: "Eng. Residencial e Condomínios", image: p4Img.src },
// ];

const clients = [
  "Hospital Militar de Área de Manaus",
  "CRO 12ª Região",
  "12º Btl. de Suprimentos",
  "Comando de Apoio da Aeronáutica",
  "BCom Sel",
  "GAAAE",
  "Pref. Municipal de Amaturá – AM",
  "Esgotec",
  "Paiva Construções",
  "Cond. Paradise River",
  "Cond. Marina Rio Belo",
];

const stats = [
  { value: "10+", label: "Anos de Experiência" },
  { value: "150+", label: "Obras Entregues" },
  { value: "11+", label: "Clientes Institucionais" },
  { value: "4", label: "Áreas de Atuação" },
];

/* ───────── CONTACT FORM ───────── */

const REGEX = {
  nome: /^[A-Za-zÀ-ÖØ-öø-ÿ\s]{3,80}$/,
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  telefone: /^\(\d{2}\)\s\d{4,5}-\d{4}$/,
  mensagem: /^[\s\S]{10,}$/,
};

type FormField = "nome" | "empresa" | "email" | "telefone" | "area" | "mensagem";
type FormValues = Record<FormField, string>;
type FormErrors = Partial<Record<FormField, string>>;

function maskPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function validateField(field: FormField, value: string): string | undefined {
  switch (field) {
    case "nome":
      return REGEX.nome.test(value.trim()) ? undefined : "Informe o nome completo (somente letras)";
    case "email":
      return REGEX.email.test(value.trim()) ? undefined : "Informe um e-mail válido";
    case "telefone":
      return REGEX.telefone.test(value.trim()) ? undefined : "Formato esperado: (92) 99999-9999";
    case "area":
      return value ? undefined : "Selecione uma área de interesse";
    case "mensagem":
      return REGEX.mensagem.test(value) ? undefined : "Mensagem muito curta (mínimo 10 caracteres)";
    default:
      return undefined;
  }
}

function ContactSection() {
  const { toast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [touched, setTouched] = useState<Partial<Record<FormField, boolean>>>({});
  const [values, setValues] = useState<FormValues>({
    nome: "", empresa: "", email: "", telefone: "", area: "", mensagem: "",
  });

  const errors: FormErrors = {
    nome: validateField("nome", values.nome),
    email: validateField("email", values.email),
    telefone: validateField("telefone", values.telefone),
    area: validateField("area", values.area),
    mensagem: validateField("mensagem", values.mensagem),
  };

  const hasErrors = Object.values(errors).some(Boolean);

  const handleChange = (field: FormField, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field: FormField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ nome: true, email: true, telefone: true, area: true, mensagem: true });
    if (hasErrors) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast({ title: "Mensagem enviada com sucesso!", description: "Nossa equipe entrará em contato em breve." });
      setValues({ nome: "", empresa: "", email: "", telefone: "", area: "", mensagem: "" });
      setTouched({});
    }, 1400);
  };

  const fieldClass = (field: FormField) => {
    const base = "w-full bg-white dark:bg-card border rounded-xl px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground/50 shadow-xs focus:outline-none focus:ring-2 transition-all";
    const hasError = touched[field] && errors[field];
    return hasError
      ? `${base} border-destructive focus:ring-destructive/30 focus:border-destructive`
      : `${base} border-border/80 focus:ring-primary/30 focus:border-primary`;
  };

  return (
    <section id="contato" className="py-24 bg-muted/30 border-t border-border/40">
      <div className="container mx-auto px-6 max-w-7xl">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-[2px] w-10 bg-primary" />
            <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Fale Conosco</span>
            <div className="h-[2px] w-10 bg-primary" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-5xl font-display font-bold leading-tight">
            <span className="text-secondary block">Tem um Projeto em Mente?</span>
            <span className="text-primary block mt-1">Vamos Conversar!</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-stretch">

          {/* Left: Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-6">

              {/* Row 1: Nome & Sobrenome/Empresa */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-secondary dark:text-foreground">Nome *</label>
                  <input
                    type="text"
                    placeholder="Ex: João"
                    value={values.nome}
                    onChange={(e) => handleChange("nome", e.target.value)}
                    onBlur={() => handleBlur("nome")}
                    className={fieldClass("nome")}
                  />
                  {touched.nome && errors.nome && (
                    <span className="text-destructive text-xs mt-0.5">{errors.nome}</span>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-secondary dark:text-foreground">Sobrenome / Empresa</label>
                  <input
                    type="text"
                    placeholder="Ex: Silva / Construtora"
                    value={values.empresa}
                    onChange={(e) => handleChange("empresa", e.target.value)}
                    className="w-full bg-white dark:bg-card border border-border/80 rounded-xl px-5 py-4 text-sm text-foreground placeholder:text-muted-foreground/50 shadow-xs focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                  />
                </div>
              </div>

              {/* Row 2: E-mail & Telefone */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-secondary dark:text-foreground">E-mail *</label>
                  <input
                    type="email"
                    placeholder="exemplo@email.com"
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    className={fieldClass("email")}
                  />
                  {touched.email && errors.email && (
                    <span className="text-destructive text-xs mt-0.5">{errors.email}</span>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-secondary dark:text-foreground">Telefone / WhatsApp *</label>
                  <input
                    type="tel"
                    placeholder="(92) 99999-9999"
                    value={values.telefone}
                    onChange={(e) => handleChange("telefone", maskPhone(e.target.value))}
                    onBlur={() => handleBlur("telefone")}
                    className={fieldClass("telefone")}
                    maxLength={15}
                  />
                  {touched.telefone && errors.telefone && (
                    <span className="text-destructive text-xs mt-0.5">{errors.telefone}</span>
                  )}
                </div>
              </div>

              {/* Row 3: Área / Assunto */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-secondary dark:text-foreground">Assunto / Área de Interesse *</label>
                <select
                  value={values.area}
                  onChange={(e) => handleChange("area", e.target.value)}
                  onBlur={() => handleBlur("area")}
                  className={fieldClass("area")}
                >
                  <option value="">Selecione o tipo de projeto...</option>
                  <option>Construção Residencial de Alto Padrão</option>
                  <option>Reformas e Manutenção de Condomínios</option>
                  <option>Obras Públicas, Institucionais e Forças Armadas</option>
                  <option>Reformas e Manutenção Corporativa / Comercial</option>
                  <option>Serviços Técnicos (Projetos, Laudos, ART, Inspeções)</option>
                  <option>Fornecimento de Materiais e Logística</option>
                  <option>Outros Serviços de Engenharia</option>
                </select>
                {touched.area && errors.area && (
                  <span className="text-destructive text-xs mt-0.5">{errors.area}</span>
                )}
              </div>

              {/* Row 4: Mensagem */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-bold text-secondary dark:text-foreground">Sua Mensagem *</label>
                <textarea
                  rows={5}
                  placeholder="Conte-nos sobre a sua demanda ou projeto..."
                  value={values.mensagem}
                  onChange={(e) => handleChange("mensagem", e.target.value)}
                  onBlur={() => handleBlur("mensagem")}
                  className={`${fieldClass("mensagem")} resize-none`}
                />
                {touched.mensagem && errors.mensagem && (
                  <span className="text-destructive text-xs mt-0.5">{errors.mensagem}</span>
                )}
              </div>

              {/* Submit Pill Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-3 bg-primary text-white font-bold px-10 py-4 rounded-full hover:bg-primary/90 hover:shadow-lg transition-all hover:-translate-y-0.5 disabled:opacity-60 cursor-pointer text-base shadow-sm"
                >
                  <span>{submitting ? "Enviando..." : "Enviar Mensagem"}</span>
                  <Send size={18} />
                </button>
              </div>
            </form>
          </motion.div>

          {/* Right: Dark Navy Info Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 bg-secondary text-white rounded-3xl p-8 md:p-12 shadow-xl flex flex-col justify-between space-y-8 relative overflow-hidden"
          >
            {/* Background ambient glow & icon */}
            <div className="absolute top-0 right-0 p-8 text-white/5 pointer-events-none">
              <Building2 size={130} />
            </div>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            <div className="space-y-8 relative z-10">

              {/* Address */}
              <div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">Endereço</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  Rua Itaqueraima, 638, Qd. D-32, Lt. 16<br />
                  Novo Aleixo, Manaus – AM<br />
                  CEP: 69098-204
                </p>
              </div>

              {/* Contact */}
              <div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">Contato</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  WhatsApp: (92) 98114-1243<br />
                  E-mail: contato@vrlopes.com.br
                </p>
              </div>

              {/* Open Time */}
              <div>
                <h3 className="text-2xl font-display font-bold text-white mb-2">Horário de Atendimento</h3>
                <p className="text-white/80 text-sm leading-relaxed">
                  Segunda a Sexta-feira: 08:00 – 18:00
                </p>
              </div>
            </div>

            {/* Social Media / Stay Connected */}
            <div className="relative z-10 pt-6 border-t border-white/10">
              <h3 className="text-2xl font-display font-bold text-white mb-4">Conecte-se</h3>
              <div className="flex items-center gap-3">
                <a
                  href="https://instagram.com/vrlopes.engenharia"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @vrlopes.engenharia"
                  className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-white hover:scale-110 hover:bg-primary/90 transition-all shadow-sm"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://wa.me/5592981141243"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp (92) 98114-1243"
                  className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-white hover:scale-110 hover:bg-primary/90 transition-all shadow-sm"
                >
                  <MessageCircle size={20} />
                </a>
                <a
                  href="mailto:contato@vrlopes.com.br"
                  aria-label="E-mail contato@vrlopes.com.br"
                  className="w-11 h-11 rounded-full bg-primary flex items-center justify-center text-white hover:scale-110 hover:bg-primary/90 transition-all shadow-sm"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Google Maps Embed com Endereço Oficial */}
        <div className="mt-16 rounded-3xl overflow-hidden shadow-xl border border-border/70 relative bg-card">
          <div className="p-4 sm:p-5 bg-secondary text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary shrink-0">
                <MapPin size={20} />
              </div>
              <div>
                <p className="font-display font-bold text-white text-base">Onde estamos localizados</p>
                <p className="text-white/70 text-xs sm:text-sm">Rua Itaqueraima, 638, Qd. D-32, Lt. 16 – Novo Aleixo, Manaus / AM – CEP: 69098-204</p>
              </div>
            </div>
            <a
              href="https://maps.google.com/?q=Rua+Itaqueraima+638+Novo+Aleixo+Manaus+AM+69098-204"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-white text-xs font-bold px-4 py-2 rounded-full transition-all hover:scale-105 shrink-0 shadow-sm"
            >
              <span>Abrir no Google Maps</span>
              <ArrowRight size={14} />
            </a>
          </div>

          <div className="h-80 sm:h-96 w-full">
            <iframe
              src="https://maps.google.com/maps?q=Rua%20Itaqueraima%2C%20638%2C%20Novo%20Aleixo%2C%20Manaus%20-%20AM%2C%2069098-204&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização VR Lopes LTDA - Rua Itaqueraima, 638, Novo Aleixo, Manaus - AM"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────── MAIN COMPONENT ───────── */
const alignedServiceGroups = [
  {
    title: "Construção e Engenharia",
    items: ["Construção de obras públicas e institucionais", "Construção de casas e residências de alto padrão", "Projetos arquitetônicos e complementares de engenharia", "Obras e adequações em unidades militares", "Obras comerciais e corporativas"],
  },
  {
    title: "Reformas e Manutenção",
    items: ["Reformas e manutenção de prédios públicos", "Reformas residenciais", "Reformas e manutenção de condomínios", "Reformas e manutenção de empresas", "Recuperação e revitalização de fachadas", "Impermeabilização e tratamento de infiltrações"],
  },
  {
    title: "Serviços Técnicos de Engenharia",
    items: ["Inspeções e vistorias técnicas", "Laudos técnicos", "Emissão de ART", "Relatórios técnicos e fotográficos", "Diagnóstico de patologias construtivas", "Acompanhamento e gerenciamento de obras"],
  },
  {
    title: "Serviços Complementares",
    items: ["Fornecimento de materiais de construção", "Logística e transporte de materiais relacionados aos serviços contratados"],
  },
];

function AlignedHomePage() {
  return (
    <>
      <Hero />
      <section className="border-y border-border/60 bg-secondary py-5 text-white">
        <div className="container mx-auto flex max-w-7xl flex-wrap justify-center gap-x-10 gap-y-2 px-6 text-center text-sm font-medium sm:justify-between sm:text-left">
          <span className="text-white/80">Atuação concentrada no Amazonas</span>
          <span className="text-white/80">Setores público e privado</span>
          <span className="text-white/80">Planejamento · qualidade · acompanhamento técnico</span>
        </div>
      </section>
      <section className="bg-background py-24">
        <div className="container mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Sobre a V.R. Lopes</p>
            <h2 className="max-w-lg text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Soluções completas para obras, reformas e serviços de engenharia.</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>A V.R. Lopes nasceu a partir da experiência de profissionais da área de engenharia e construção civil, com o propósito de oferecer soluções completas para obras, reformas, manutenção e serviços de engenharia.</p>
            <p>Ao longo de sua trajetória, ampliou sua atuação para atender clientes dos setores público e privado, unindo capacidade técnica, planejamento, qualidade executiva e compromisso com os resultados.</p>
            <p>A gestão dos serviços é orientada pelo acompanhamento técnico e pelo controle de qualidade desde a contratação até a conclusão e pós-entrega.</p>
            <Link href="/sobre" className="inline-flex items-center gap-2 font-semibold text-primary transition-all hover:gap-3">Conheça a empresa <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>
      <section id="atuacao" className="bg-muted/40 py-24">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Áreas de atuação</p>
            <h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Três frentes para atender diferentes necessidades.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">Residencial, condomínios e obras públicas e institucionais: uma organização clara para encontrar a solução certa.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {serviceAreas.slice(0, 3).map((area) => (
              <Link key={area.href} href={area.href} className="group overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="h-56 overflow-hidden"><img src={area.image} alt={area.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                <div className="p-6"><h3 className="text-2xl font-display font-bold text-secondary dark:text-foreground group-hover:text-primary">{area.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{area.desc}</p><span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">Conheça esta frente <ArrowRight size={16} /></span></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-background py-24">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="mb-12 max-w-3xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Serviços oferecidos</p><h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Da construção à manutenção, uma equipe técnica para cada etapa.</h2></div>
          <div className="grid gap-5 md:grid-cols-2">
            {alignedServiceGroups.map((group) => <article key={group.title} className="rounded-2xl border border-border/70 bg-card p-7 shadow-sm"><h3 className="mb-5 flex items-center gap-3 text-xl font-display font-bold text-secondary dark:text-foreground"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><HardHat size={20} /></span>{group.title}</h3><ul className="space-y-3">{group.items.map((item) => <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-primary" />{item}</li>)}</ul></article>)}
          </div>
        </div>
      </section>
      <section className="bg-muted/40 py-24">
        <div className="container mx-auto max-w-7xl px-6">
          <div className="mb-12 max-w-3xl"><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Estrutura e diferenciais técnicos</p><h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Segurança técnica do planejamento à pós-entrega.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">Equipe qualificada, acompanhamento constante, planejamento, controle de qualidade e suporte técnico em todas as etapas do empreendimento.</p></div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[["Metodologia BIM", "Desenvolvimento, análise e compatibilização de projetos."], ["Acompanhamento técnico", "Presença e suporte técnico durante a execução."], ["Relatórios fotográficos", "Registro da evolução das atividades e maior transparência."], ["Garantia e pós-entrega", "Garantia conforme a natureza de cada intervenção e as condições contratuais."]].map(([title, description]) => <article key={title} className="rounded-2xl border border-border/70 bg-card p-6"><ShieldCheck className="mb-5 text-primary" size={26} /><h3 className="mb-2 text-lg font-display font-bold text-secondary dark:text-foreground">{title}</h3><p className="text-sm leading-relaxed text-muted-foreground">{description}</p></article>)}
          </div>
          <p className="mt-8 text-sm text-muted-foreground">Ensaios e controle tecnológico, além de outros recursos de inspeção, são aplicados quando necessários ao tipo de intervenção.</p>
        </div>
      </section>
      <section className="bg-secondary py-20 text-white">
        <div className="container mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center"><div><p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-primary">Próximo passo</p><h2 className="max-w-2xl text-4xl font-display font-bold leading-tight md:text-5xl">Da engenharia à execução: vamos conversar sobre sua demanda.</h2></div><a href="https://wa.me/5592981141243" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-white hover:bg-primary/90"><MessageCircle size={18} /> Fale conosco</a></div>
      </section>
    </>
  );
}

export function HomePage() {
  if (false) return <AlignedHomePage />;
  return (
    <>
      <Hero />

      {/* ── Clientes Carrossel ── */}
      <section className="py-16 bg-background overflow-hidden border-b border-border/40">
        <div className="container mx-auto px-6 mb-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Confiança das melhores</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-3xl font-display font-bold text-foreground">Nossos Clientes</h2>
          </div>
        </div>

        {/* Marquee Row 1 */}
        <div className="relative w-full overflow-hidden mb-4">
          <div className="flex gap-4 animate-marquee whitespace-nowrap">
            {[...clients, ...clients].map((c, i) => (
              <div key={i} className="inline-flex items-center gap-3 bg-card border rounded-sm px-6 py-4 shrink-0 hover:border-primary/40 transition-colors">
                <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                <span className="text-foreground font-medium text-sm">{c}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Marquee Row 2 — reversed */}
        <div className="relative w-full overflow-hidden">
          <div className="flex gap-4 whitespace-nowrap" style={{ animation: "marquee 25s linear infinite reverse" }}>
            {[...clients, ...clients].map((c, i) => (
              <div key={i} className="inline-flex items-center gap-3 bg-card border rounded-sm px-6 py-4 shrink-0 hover:border-primary/40 transition-colors">
                <div className="w-2 h-2 rounded-full bg-primary/50 shrink-0" />
                <span className="text-muted-foreground text-sm">{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Sobre Teaser ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Coluna esquerda: texto */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-10 bg-primary" />
                <span className="text-muted-foreground font-bold uppercase tracking-widest text-sm">Nossa Essência</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 leading-tight flex flex-col">
                <span className="text-primary">Mais do que obras,</span>
                <span className="text-secondary">edificamos legados.</span>
              </h2>
              <p className="text-muted-foreground text-xl mb-6 leading-relaxed">
                Nascemos a partir da experiência de profissionais da engenharia e construção civil, com o propósito de oferecer soluções completas para obras, reformas, manutenção e serviços técnicos nos setores público e privado, unindo capacidade técnica, planejamento, qualidade executiva e compromisso com resultados.
              </p>
              <Link href="/sobre" className="inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all bg-transparent border-2 border-primary px-5 py-2.5 rounded-full hover:bg-primary hover:text-white">
                Saiba mais <ArrowRight size={18} />
              </Link>
            </motion.div>

            {/* Coluna direita: cards */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-5"
            >
              {[
                {
                  icon: Target,
                  title: "Missão",
                  text: "Conduzir projetos e obras com precisão técnica, organização e responsabilidade, transformando demandas complexas em entregas sólidas e bem executadas."
                },
                {
                  icon: Eye,
                  title: "Visão",
                  text: "Ser uma referência em engenharia no Amazonas e na Região Norte pela consistência do nosso trabalho, pela confiança que geramos e pela qualidade do que deixamos como legado."
                },
                {
                  icon: Users,
                  title: "Propósito",
                  text: "Criar estruturas que resolvem o presente e continuam fazendo sentido no futuro, com impacto real para clientes, comunidades e território."
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group relative bg-white dark:bg-card border border-border/80 hover:border-primary/50 rounded-2xl p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-5 sm:gap-6 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  {/* Marca d'água decorativa com o ícone no fundo */}
                  <div className="absolute -right-5 -bottom-5 text-primary/[0.04] dark:text-primary/[0.07] group-hover:text-primary/[0.09] group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 pointer-events-none">
                    <item.icon size={130} strokeWidth={1} />
                  </div>

                  {/* Barra lateral de destaque no hover */}
                  <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-transparent group-hover:bg-primary transition-colors duration-300" />

                  {/* Badge de Ícone Proporcional e Destacado */}
                  <div className="w-16 h-16 sm:w-24 sm:h-24 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white group-hover:shadow-lg group-hover:shadow-primary/25 transition-all duration-300">
                    <item.icon className="w-8 h-8 sm:w-14 sm:h-14 transition-transform duration-300 group-hover:scale-110" strokeWidth={1.75} />
                  </div>

                  {/* Conteúdo */}
                  <div className="relative z-10 flex-1">
                    <h3 className="font-display font-bold text-secondary dark:text-foreground text-xl sm:text-2xl group-hover:text-primary transition-colors mb-2">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>

          </div>
        </div>
      </section>




      {/* ── Áreas de Atuação ── */}
      <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Áreas de Atuação</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">Especialidade em cada frente.</h2>
            <p className="text-muted-foreground text-lg">Atendimento especializado para cada segmento.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {serviceAreas.map((area, i) => (
              <motion.div
                key={area.href}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="h-full"
              >
                <Link
                  href={area.href}
                  className="group flex flex-col h-full bg-white dark:bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/60 hover:-translate-y-1.5 border-b-4 border-b-transparent hover:border-b-primary"
                >
                  {/* Top Image with dark navy gradient overlay */}
                  <div className="relative h-48 w-full overflow-hidden bg-secondary">
                    {area.image ? (
                      <img
                        src={area.image}
                        alt={area.title}
                        className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700"
                      />
                    ) : (
                      <div className="w-full h-full bg-secondary flex items-center justify-center">
                        <area.icon size={56} className="text-white/20" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
                  </div>

                  {/* Overlapping Floating Circle Icon Badge in Navy Blue */}
                  <div className="relative -mt-7 ml-6 z-10">
                    <div className="w-14 h-14 rounded-full bg-secondary border-4 border-white dark:border-card flex items-center justify-center text-white shadow-md group-hover:bg-primary group-hover:scale-105 transition-all duration-300">
                      <area.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 pt-3 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="font-display font-bold text-secondary dark:text-foreground text-xl mb-2.5 leading-snug group-hover:text-primary transition-colors">
                        {area.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                        {area.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border/40 flex items-center justify-between">
                      <span className="text-sm font-semibold text-muted-foreground group-hover:text-primary inline-flex items-center gap-2 transition-all group-hover:gap-3">
                        Saiba mais <ArrowRight size={16} className="text-primary" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Bottom Button "Ver Todas as Áreas" */}
          <div className="mt-14 flex justify-center">
            <Link
              href="/atuacao"
              className="inline-flex items-center gap-4 bg-primary text-white font-semibold pl-8 pr-2.5 py-2.5 rounded-full hover:bg-primary/90 hover:shadow-lg hover:-translate-y-0.5 transition-all group cursor-pointer"
            >
              <span>Ver Todas as Áreas</span>
              <div className="w-9 h-9 rounded-full bg-secondary flex items-center justify-center text-white group-hover:translate-x-0.5 transition-transform">
                <ArrowRight size={16} />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ── Projetos em Destaque ── */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-[2px] w-10 bg-primary" />
                <span className="text-primary font-bold uppercase tracking-widest text-xs">Catálogo Exclusivo</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-secondary">Projetos em Destaque</h2>
            </div>

            <Link
              href="/projetos"
              className="inline-flex items-center gap-3 border-2 border-secondary/15 hover:border-primary text-secondary hover:text-primary px-6 py-3 rounded-full font-semibold transition-all group hover:shadow-xs whitespace-nowrap cursor-pointer"
            >
              <span>Ver todos os projetos</span>
              <ArrowRight size={16} className="text-primary group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {featuredProjects.map((proj, i) => (
              <motion.div
                key={proj.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="h-full"
              >
                <Link
                  href="/projetos"
                  className="group flex flex-col h-full bg-white dark:bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/60 hover:-translate-y-1.5 border-b-4 border-b-transparent hover:border-b-primary"
                >
                  {/* Top Image with dark navy gradient overlay */}
                  <div className="relative h-60 w-full overflow-hidden bg-secondary">
                    <img
                      src={proj.image}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary/85 via-secondary/25 to-transparent" />

                    {/* Floating Tag Pill */}
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md tracking-wider uppercase">
                        {proj.tag}
                      </span>
                    </div>
                  </div>

                  {/* Overlapping Floating Circle Icon Badge */}
                  <div className="relative -mt-7 ml-6 z-10">
                    <div className="w-14 h-14 rounded-full bg-secondary border-4 border-white dark:border-card flex items-center justify-center text-white shadow-md group-hover:bg-primary group-hover:scale-105 transition-all duration-300">
                      <Building2 className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="p-6 pt-3 flex flex-col flex-grow justify-between">
                    <div>
                      <h3 className="font-display font-bold text-secondary dark:text-foreground text-xl mb-3 leading-snug group-hover:text-primary transition-colors">
                        {proj.title}
                      </h3>

                      {/* Technical Specs with micro-badges */}
                      <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground mb-6 py-3 border-y border-border/40">
                        <span className="flex items-center gap-1.5 font-medium">
                          <BedDouble size={14} className="text-primary shrink-0" /> {proj.quartos} quartos
                        </span>
                        <span className="flex items-center gap-1.5 font-medium">
                          <Layers size={14} className="text-primary shrink-0" /> {proj.pavimentos} pavimentos
                        </span>
                        <span className="flex items-center gap-1.5 font-medium">
                          <Maximize2 size={14} className="text-primary shrink-0" /> {proj.area} m² área
                        </span>
                        <span className="flex items-center gap-1.5 font-medium">
                          <Ruler size={14} className="text-primary shrink-0" /> Terreno {proj.terreno}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-sm font-semibold text-muted-foreground group-hover:text-primary inline-flex items-center gap-2 transition-all group-hover:gap-3">
                        Ver detalhes <ArrowRight size={16} className="text-primary" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Valores ── */}
      <section className="py-24 bg-secondary text-white relative overflow-hidden">

        {/* Subtle Architectural Blueprint Grid & Crosshairs */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0d_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
        <div className="absolute top-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>
        <div className="absolute bottom-8 right-8 text-primary/40 text-2xl font-mono select-none pointer-events-none">+</div>
        <div className="absolute top-1/2 left-4 text-white/10 text-xl font-mono select-none pointer-events-none">+</div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Column: Heading & Description */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="h-[2px] w-10 bg-primary" />
                <span className="text-primary font-bold uppercase tracking-widest text-xs">Nossos Valores</span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-5xl font-display font-bold text-white mb-6 leading-[1.15]">
                Princípios que dão estrutura a cada entrega<span className="text-primary">.</span>
              </h2>

              <p className="text-white/70 text-base md:text-lg mb-10 leading-relaxed font-light">
                Nossa forma de trabalhar é guiada por rigor técnico, responsabilidade e respeito por tudo o que uma obra impacta — prazo, segurança, território e pessoas.
              </p>

              <Link
                href="/sobre"
                className="inline-flex items-center gap-4 bg-primary text-white font-semibold px-8 py-4 text-base hover:bg-primary/90 hover:shadow-lg transition-all [clip-path:polygon(0_0,calc(100%-14px)_0,100%_14px,100%_100%,0_100%)] group cursor-pointer"
              >
                <span>Conheça nossa essência</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>

            {/* Right Column: 8 Architectural Value Cards */}
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {[
                {
                  icon: Scale,
                  title: "Ética e Transparência",
                  desc: "Clareza nas relações, confiança em cada decisão.",
                },
                {
                  icon: Compass,
                  title: "Excelência Técnica",
                  desc: "Precisão na execução, qualidade em cada detalhe.",
                },
                {
                  icon: HardHat,
                  title: "Segurança em Primeiro Lugar",
                  desc: "Prevenção em cada etapa, cuidado em cada escolha.",
                },
                {
                  icon: CalendarCheck,
                  title: "Cumprimento de Prazos",
                  desc: "Compromisso com cronogramas e entregas.",
                },
                {
                  icon: Leaf,
                  title: "Respeito ao Meio Ambiente",
                  desc: "Obras que constroem hoje, preservam o amanhã.",
                },
                {
                  icon: Users,
                  title: "Valorização das Pessoas",
                  desc: "Respeito, desenvolvimento e reconhecimento.",
                },
                {
                  icon: Lightbulb,
                  title: "Inovação Contínua",
                  desc: "Novas soluções para entregar o melhor sempre.",
                },
                {
                  icon: HeartHandshake,
                  title: "Responsabilidade Social",
                  desc: "Gerar impacto positivo onde atuamos.",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="relative bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-primary/50 transition-all duration-300 p-4.5 rounded-sm flex items-center gap-4 group [clip-path:polygon(0_0,calc(100%-10px)_0,100%_10px,100%_100%,0_100%)] cursor-default"
                >
                  {/* Subtle technical crosshair mark */}
                  <div className="absolute bottom-1.5 right-2 text-white/20 group-hover:text-primary/70 text-xs font-mono select-none transition-colors">
                    +
                  </div>

                  {/* Circular Orange Outlined Icon */}
                  <div className="w-12 h-12 rounded-full border border-primary/50 bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:scale-105 group-hover:border-primary group-hover:bg-primary/20 transition-all">
                    <item.icon className="w-5 h-5 text-primary" strokeWidth={1.8} />
                  </div>

                  {/* Text content */}
                  <div>
                    <h3 className="text-white font-display font-bold text-sm md:text-base leading-snug group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-white/60 text-xs leading-relaxed mt-0.5">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Liderança (Comentado temporariamente) ── */}
      {/* <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-[2px] w-10 bg-primary" />
              <span className="text-muted-foreground font-bold uppercase tracking-widest text-xs">Conheça-nos</span>
              <div className="h-[2px] w-10 bg-primary" />
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-secondary mb-4">Nossa Liderança</h2>
            <p className="text-muted-foreground text-lg">A equipe que transforma visão em obras concretas.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {team.map((member, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="h-full"
              >
                <div className="group flex flex-col h-full bg-white dark:bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/60 hover:-translate-y-1.5 border-b-4 border-b-transparent hover:border-b-primary">

                  <div className="relative h-64 w-full overflow-hidden bg-secondary">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent" />
                  </div>

                  <div className="relative -mt-7 ml-6 mr-6 z-10 flex items-center justify-between">
                    <div className="w-14 h-14 rounded-full bg-secondary border-4 border-white dark:border-card flex items-center justify-center text-white shadow-md group-hover:bg-primary group-hover:scale-105 transition-all duration-300">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shadow-xs">
                      <Linkedin size={15} />
                    </div>
                  </div>

                  <div className="p-6 pt-3 flex flex-col flex-grow justify-between text-left">
                    <div>
                      <p className="text-primary font-bold uppercase tracking-wider text-xs mb-1.5">
                        {member.role}
                      </p>
                      <h3 className="font-display font-bold text-secondary dark:text-foreground text-lg mb-2 leading-snug group-hover:text-primary transition-colors">
                        {member.name}
                      </h3>
                    </div>

                    <div className="pt-3 border-t border-border/40 flex items-center justify-between text-xs text-muted-foreground">
                      <span className="font-medium">VR Lopes Engenharia</span>
                      <span className="text-primary font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                        Perfil <ArrowRight size={12} />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}

      {/* ── Contato ── */}
      <ContactSection />
    </>
  );
}
