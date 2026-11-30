"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Clock, Instagram, Send, MessageCircle } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export function Contato() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Engenharia Pública",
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
    
    const messageText = `Olá! Gostaria de falar sobre um projeto.\n\n*Nome:* ${formData.name}\n*E-mail:* ${formData.email}\n*Telefone:* ${formData.phone}\n*Assunto:* ${formData.subject}\n*Mensagem:* ${formData.message}`;
    const whatsappUrl = `https://wa.me/5592981141243?text=${encodeURIComponent(messageText)}`;

    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Mensagem pronta para envio!",
        description: "Redirecionando para o WhatsApp oficial...",
      });
      window.open(whatsappUrl, "_blank");
    }, 800);
  };

  return (
    <section id="contato" className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* Informações */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-[2px] w-10 bg-primary" />
                <span className="text-primary font-bold uppercase tracking-widest text-xs">
                  Contato Direto
                </span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-secondary dark:text-foreground mb-4 leading-tight">
                Vamos construir <br/>o seu <span className="text-primary">projeto.</span>
              </h2>
              
              <p className="text-muted-foreground text-base sm:text-lg mb-8 leading-relaxed font-light">
                Estamos prontos para atender as demandas da sua obra com excelência, seja no setor público, residencial de alto padrão ou condomínios no Amazonas.
              </p>
            </div>

            <div className="p-7 bg-white dark:bg-card border border-border/70 rounded-3xl shadow-sm space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                  <MapPin size={22} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-secondary dark:text-foreground text-base">Endereço da Sede</h4>
                  <p className="text-muted-foreground text-xs sm:text-sm leading-relaxed mt-1">
                    VR LOPES LTDA<br/>
                    Rua Itaqueraima, 638, Qd. D-32, Lt. 16<br/>
                    Novo Aleixo – Manaus / AM, CEP: 69098-204
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                  <Phone size={22} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-secondary dark:text-foreground text-base">WhatsApp / Telefone</h4>
                  <a href="https://wa.me/5592981141243" target="_blank" rel="noopener noreferrer" className="text-primary font-bold text-base hover:underline block mt-0.5">
                    (92) 98114-1243
                  </a>
                  <span className="text-xs text-muted-foreground">Horário: 8h às 18h</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                  <Mail size={22} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-secondary dark:text-foreground text-base">E-mail</h4>
                  <p className="text-muted-foreground text-xs sm:text-sm mt-0.5">
                    contato@vrlopes.com.br
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                  <Instagram size={22} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-secondary dark:text-foreground text-base">Instagram</h4>
                  <a href="https://www.instagram.com/vrlopes.engenharia" target="_blank" rel="noopener noreferrer" className="text-primary font-bold text-sm hover:underline block mt-0.5">
                    @vrlopes.engenharia
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 bg-white dark:bg-card border border-border/70 shadow-sm p-8 sm:p-12 rounded-3xl"
          >
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-secondary dark:text-foreground mb-6">
              Envie uma Mensagem Direta
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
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
                  className="w-full bg-muted/40 border border-border/70 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                  placeholder="Seu nome"
                />
              </div>
              
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-secondary dark:text-foreground uppercase tracking-wider mb-2">
                    E-mail *
                  </label>
                  <input 
                    type="email" 
                    id="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full bg-muted/40 border border-border/70 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="seu@email.com"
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
                    className="w-full bg-muted/40 border border-border/70 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all"
                    placeholder="(92) 98114-1243"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-bold text-secondary dark:text-foreground uppercase tracking-wider mb-2">
                  Área de Interesse
                </label>
                <select 
                  id="subject" 
                  value={formData.subject}
                  onChange={(e) => setFormData(prev => ({ ...prev, subject: e.target.value }))}
                  className="w-full bg-muted/40 border border-border/70 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
                >
                  <option value="Engenharia Pública">Engenharia Pública</option>
                  <option value="Engenharia Residencial">Engenharia Residencial</option>
                  <option value="Engenharia para Condomínios">Engenharia para Condomínios</option>
                  <option value="Fornecimento de Materiais">Fornecimento de Materiais</option>
                  <option value="Outros Assuntos">Outros Assuntos</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-bold text-secondary dark:text-foreground uppercase tracking-wider mb-2">
                  Mensagem *
                </label>
                <textarea 
                  id="message" 
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                  className="w-full bg-muted/40 border border-border/70 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                  placeholder="Como podemos ajudar no seu projeto?"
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
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
