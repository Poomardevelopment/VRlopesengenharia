"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/page-header";
import { Mail, MapPin, Phone, Clock, Instagram, Send, MessageCircle, Building2, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function ContatoPage() {
  if (false) return (
    <>
      <PageHeader title="Fale com a V.R. Lopes" subtitle="Conte o que você precisa construir, reformar ou cuidar." breadcrumbs={[{ label: "Contato" }]} bgClass="bg-secondary" />
      <section className="bg-background py-20">
        <div className="container mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[.85fr_1.15fr]">
          <div><p className="mb-4 text-xs font-bold uppercase tracking-[0.22em] text-primary">Atendimento</p><h2 className="text-4xl font-display font-bold leading-tight text-foreground md:text-5xl">Vamos entender sua demanda.</h2><p className="mt-5 text-lg leading-relaxed text-muted-foreground">Nossa equipe realiza o levantamento das necessidades e, quando necessário, uma visita técnica ao local. A partir das informações coletadas, avaliamos materiais, mão de obra, equipamentos, logística e prazo para elaborar a proposta.</p><div className="mt-8 space-y-4 text-sm text-muted-foreground"><p className="flex items-start gap-3"><MapPin className="mt-0.5 shrink-0 text-primary" size={18} />Rua Itaqueraima, 638, Qd. D-32, Lt. 16, Novo Aleixo, Manaus – AM, CEP 69098-204</p><p className="flex items-center gap-3"><Phone className="shrink-0 text-primary" size={18} /><a href="https://wa.me/5592981141243" target="_blank" rel="noopener noreferrer" className="hover:text-primary">(92) 98114-1243</a></p><p className="flex items-center gap-3"><Mail className="shrink-0 text-primary" size={18} /><a href="mailto:contato@vrlopes.com.br" className="hover:text-primary">contato@vrlopes.com.br</a></p></div></div>
          <div className="rounded-3xl bg-secondary p-8 text-white shadow-xl sm:p-10"><h3 className="text-3xl font-display font-bold">Fale pelo WhatsApp</h3><p className="mt-4 text-white/70">Envie o tipo de serviço, a localização e uma breve descrição do que precisa. Retornaremos com os próximos passos.</p><a href="https://wa.me/5592981141243?text=Olá!%20Gostaria%20de%20solicitar%20uma%20análise%20técnica." target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-semibold text-white hover:bg-primary/90"><MessageCircle size={18} /> Iniciar conversa</a><p className="mt-10 border-t border-white/10 pt-6 text-sm text-white/60">A proposta comercial é preparada após a análise das informações necessárias. Para obras ou serviços complexos, o prazo pode variar conforme levantamentos, projetos ou estudos complementares.</p></div>
        </div>
      </section>
    </>
  );
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    area: "",
    message: ""
  });

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);
    if (value.length > 6) {
      value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
    } else if (value.length > 2) {
      value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
    }
    setFormData(prev => ({ ...prev, phone: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const messageText = `Olá! Gostaria de falar sobre um projeto.\n\n*Nome:* ${formData.name}\n*Empresa/Órgão:* ${formData.company || "Pessoa Física"}\n*E-mail:* ${formData.email}\n*Telefone:* ${formData.phone}\n*Área de Interesse:* ${formData.area}\n*Mensagem:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/5592981141243?text=${encodeURIComponent(messageText)}`;

    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Mensagem pronta para envio!",
        description: "Redirecionando para o WhatsApp oficial..."
      });
      window.open(whatsappUrl, "_blank");
    }, 800);
  };

  return (
    <>
      <PageHeader
        title="Entre em Contato"
        subtitle="Estamos prontos para atender as demandas da sua obra com excelência, seja no setor público, residencial ou condominial no Amazonas."
        breadcrumbs={[{ label: "Contato" }]}
        bgClass="bg-secondary"
      />

      <section className="py-24 bg-background overflow-hidden">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-12 items-start">

            {/* Coluna 1: Informações Institucionais da Empresa */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 space-y-8"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-[2px] w-10 bg-primary" />
                  <span className="text-primary font-bold uppercase tracking-widest text-xs">Canais Oficiais</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-secondary dark:text-foreground mb-4 leading-tight">
                  Vamos construir o seu próximo projeto<span className="text-primary">.</span>
                </h2>
                <p className="text-muted-foreground text-base leading-relaxed font-light">
                  Nossa equipe de engenharia e atendimento corporativo está à disposição para analisar memoriais, propostas de licitações e orçamentos residenciais.
                </p>
              </div>

              {/* Informações Cadastrais */}
              <div className="p-7 bg-white dark:bg-card border border-border/70 rounded-3xl shadow-sm space-y-6">
                
                {/* Endereço */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-secondary dark:text-foreground text-base">Sede Corporativa</h4>
                    <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mt-1">
                      VR LOPES LTDA<br />
                      Rua Itaqueraima, 638, Qd. D-32, Lt. 16<br />
                      Bairro Novo Aleixo – Manaus / AM<br />
                      CEP: 69098-204
                    </p>
                  </div>
                </div>

                {/* WhatsApp & Telefone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                    <Phone size={22} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-secondary dark:text-foreground text-base">WhatsApp & Telefone</h4>
                    <a
                      href="https://wa.me/5592981141243"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-bold text-base hover:underline block mt-0.5"
                    >
                      (92) 98114-1243
                    </a>
                    <span className="text-xs text-muted-foreground">Atendimento direto da diretoria técnica</span>
                  </div>
                </div>

                {/* Horário de Atendimento */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                    <Clock size={22} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-secondary dark:text-foreground text-base">Horário de Funcionamento</h4>
                    <p className="text-muted-foreground text-xs sm:text-sm mt-1">
                      Segunda a Sexta-feira: <strong>8h às 18h</strong>
                    </p>
                  </div>
                </div>

                {/* E-mails */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-secondary dark:text-foreground text-base">E-mails Oficiais</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                      Geral: <a href="mailto:contato@vrlopes.com.br" className="text-primary font-semibold hover:underline">contato@vrlopes.com.br</a><br />
                      Licitações: <a href="mailto:licitacoes@vrlopes.com.br" className="text-primary font-semibold hover:underline">licitacoes@vrlopes.com.br</a>
                    </p>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                    <Instagram size={22} />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-secondary dark:text-foreground text-base">Instagram Oficial</h4>
                    <a
                      href="https://www.instagram.com/vrlopes.engenharia"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-bold text-sm hover:underline block mt-0.5"
                    >
                      @vrlopes.engenharia
                    </a>
                  </div>
                </div>

              </div>

              {/* Box Dados Fiscais */}
              <div className="p-6 bg-secondary text-white rounded-3xl border border-white/10 [clip-path:polygon(28px_0,100%_0,100%_100%,0_100%,0_28px)]">
                <div className="flex items-center gap-2 mb-2 text-primary font-bold text-xs uppercase tracking-wider">
                  <ShieldCheck size={16} />
                  <span>Dados Cadastrais Oficiais</span>
                </div>
                <p className="text-xs text-white/80 leading-relaxed font-mono">
                  <strong>Razão Social:</strong> VR LOPES LTDA<br />
                  <strong>CNPJ:</strong> 48.714.145/0001-80<br />
                      <strong>Fundação:</strong> 2022 | Manaus / Amazonas
                </p>
              </div>

            </motion.div>

            {/* Coluna 2: Formulário com Integração WhatsApp */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-7 bg-white dark:bg-card border border-border/70 rounded-3xl p-8 sm:p-12 shadow-sm"
            >
              <div className="mb-8">
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-secondary dark:text-foreground mb-2">
                  Envie sua Mensagem ou Solicitação
                </h3>
                <p className="text-muted-foreground text-sm">
                  Preencha o formulário abaixo para enviar diretamente ao nosso time técnico de engenharia.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-secondary dark:text-foreground uppercase tracking-wider mb-2">
                      Nome Completo *
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Ex: Carlos Silva"
                      className="w-full bg-muted/40 border border-border/70 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-xs font-bold text-secondary dark:text-foreground uppercase tracking-wider mb-2">
                      Empresa / Órgão Público
                    </label>
                    <input
                      type="text"
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData(prev => ({ ...prev, company: e.target.value }))}
                      placeholder="Ex: Prefeitura ou Condomínio"
                      className="w-full bg-muted/40 border border-border/70 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-secondary dark:text-foreground uppercase tracking-wider mb-2">
                      E-mail Corporativo / Pessoal *
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="seuemail@exemplo.com"
                      className="w-full bg-muted/40 border border-border/70 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold text-secondary dark:text-foreground uppercase tracking-wider mb-2">
                      WhatsApp / Telefone *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      required
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      placeholder="(92) 98114-1243"
                      className="w-full bg-muted/40 border border-border/70 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="area" className="block text-xs font-bold text-secondary dark:text-foreground uppercase tracking-wider mb-2">
                    Área de Interesse *
                  </label>
                  <select
                    id="area"
                    required
                    value={formData.area}
                    onChange={(e) => setFormData(prev => ({ ...prev, area: e.target.value }))}
                    className="w-full bg-muted/40 border border-border/70 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
                  >
                    <option value="">Selecione uma área de atuação</option>
                    <option value="Engenharia Pública (Licitações/Obras Governamentais)">Engenharia Pública (Obras Governamentais / Licitações)</option>
                    <option value="Engenharia Residencial (Alto Padrão / Turnkey)">Engenharia Residencial (Alto Padrão / Turnkey)</option>
                    <option value="Engenharia para Condomínios (Fachadas / Manutenção)">Engenharia para Condomínios (Fachadas / Manutenção)</option>
                    <option value="Fornecimento de Materiais (Areia, Seixo, Cimento, Madeiras DOF)">Fornecimento de Materiais (Logística Fluvial)</option>
                    <option value="Projetos Sociais & Parcerias">Projetos Sociais & Parcerias</option>
                    <option value="Outros Assuntos">Outros Assuntos</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-secondary dark:text-foreground uppercase tracking-wider mb-2">
                    Detalhes da Demanda ou Projeto *
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Descreva a localização da obra, prazos estimados, tipo de serviço necessário ou solicitação de orçamento..."
                    className="w-full bg-muted/40 border border-border/70 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-3 bg-primary text-white font-bold py-4 px-8 rounded-full hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all text-base shadow-md cursor-pointer disabled:opacity-70"
                >
                  <Send size={18} />
                  <span>{isSubmitting ? "Processando Envio..." : "Enviar Mensagem via WhatsApp"}</span>
                </button>

                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground pt-2">
                  <ShieldCheck size={14} className="text-primary" />
                  <span>Seus dados são protegidos conforme nossa política de privacidade e LGPD.</span>
                </div>
              </form>
            </motion.div>

          </div>
        </div>
      </section>
    </>
  );
}
