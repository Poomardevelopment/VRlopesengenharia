"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Instagram, Linkedin, Facebook, MapPin, Phone, Mail, Clock } from "lucide-react";
import { useSiteSettings } from "@/components/site-settings-provider";
import { formatPhone, instagramHandle, whatsappHref } from "@/lib/site-settings";

export function Footer() {
  const settings = useSiteSettings();
  const pathname = usePathname();

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#0F172A] pt-20 pb-10 border-t border-white/10 text-white/80">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16">

          {/* Coluna 1: Logo e Redes Sociais */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <Link href="/" className="inline-block group">
              <img
                src="/vr-lopes-logo.svg"
                alt="VR Lopes LTDA Logo"
                width={64}
                height={64}
                className="h-16 w-auto object-contain rounded-sm p-1.5 transition-transform duration-300 group-hover:scale-105 brightness-0 invert"
              />
            </Link>
            <p className="text-white/50 text-xs leading-relaxed">
              Construindo Infraestrutura.<br />Transformando Vidas.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Instagram ${instagramHandle(settings.instagramUrl)}`}
                className="text-white/40 hover:text-primary transition-colors"
              >
                <Instagram size={18} />
              </a>
              <a
                href={whatsappHref(settings)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp VR Lopes"
                className="text-white/40 hover:text-primary transition-colors"
              >
                <Phone size={18} />
              </a>
              {settings.facebookUrl ? (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-white/40 hover:text-primary transition-colors"
                >
                  <Facebook size={18} />
                </a>
              ) : null}
              {settings.linkedinUrl ? (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="text-white/40 hover:text-primary transition-colors"
                >
                  <Linkedin size={18} />
                </a>
              ) : null}
            </div>
          </div>

          {/* Coluna 2: Sobre */}
          <div>
            <h4 className="text-white font-bold mb-4 font-display text-xs uppercase tracking-wider">Sobre</h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/sobre" className="text-white/60 hover:text-white transition-colors">Quem Somos</Link></li>
              <li><Link href="/carreiras" className="text-white/60 hover:text-white transition-colors">Trabalhe Conosco</Link></li>
            </ul>
          </div>

          {/* Coluna 3: Atuação */}
          <div>
            <h4 className="text-white font-bold mb-4 font-display text-xs uppercase tracking-wider">Atuação</h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/atuacao/publica" className="text-white/60 hover:text-white transition-colors">Engenharia Pública</Link></li>
              <li><Link href="/atuacao/residencial" className="text-white/60 hover:text-white transition-colors">Eng. Residencial</Link></li>
              <li><Link href="/atuacao/condominios" className="text-white/60 hover:text-white transition-colors">Eng. para Condomínios</Link></li>
              <li><Link href="/atuacao/materiais" className="text-white/60 hover:text-white transition-colors">Fornecimento de Materiais</Link></li>
            </ul>
          </div>

          {/* Coluna 4: Projetos */}
          <div>
            <h4 className="text-white font-bold mb-4 font-display text-xs uppercase tracking-wider">Projetos</h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/projetos" className="text-white/60 hover:text-white transition-colors">Catálogo de Projetos</Link></li>
              <li><Link href="/responsabilidade" className="text-white/60 hover:text-white transition-colors">Projetos Sociais</Link></li>
              <li><Link href="/clientes" className="text-white/60 hover:text-white transition-colors">Nossos Clientes</Link></li>
            </ul>
          </div>

          {/* Coluna 5: Governança & Suporte */}
          <div>
            <h4 className="text-white font-bold mb-4 font-display text-xs uppercase tracking-wider">Governança</h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link href="/compliance" className="text-white/60 hover:text-white transition-colors">Compliance e Integridade</Link></li>
              <li><Link href="/qualidade" className="text-white/60 hover:text-white transition-colors">Política de Qualidade</Link></li>
              <li><Link href="/sustentabilidade" className="text-white/60 hover:text-white transition-colors">Sustentabilidade</Link></li>
              <li><Link href="/faq" className="text-white/60 hover:text-white transition-colors">Perguntas Comuns (FAQ)</Link></li>
            </ul>
          </div>

          {/* Coluna 6: Contato */}
          <div>
            <h4 className="text-white font-bold mb-4 font-display text-xs uppercase tracking-wider">Contato</h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2 text-white/60">
                <MapPin size={13} className="mt-0.5 shrink-0 text-primary" />
                <span className="leading-snug">
                  Rua Itaqueraima, 638, Qd. D-32, Lt. 16, Novo Aleixo, Manaus – AM, CEP 69098-204
                </span>
              </li>
              <li className="flex items-center gap-2 text-white/60">
                <Phone size={13} className="shrink-0 text-primary" />
                <a href={whatsappHref(settings)} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  {formatPhone(settings.whatsapp)}
                </a>
              </li>
              {settings.email ? (
                <li className="flex items-center gap-2 text-white/60">
                  <Mail size={13} className="shrink-0 text-primary" />
                  <a href={`mailto:${settings.email}`} className="hover:text-primary transition-colors">
                    {settings.email}
                  </a>
                </li>
              ) : null}
              <li className="flex items-center gap-2 text-white/60">
                <Clock size={13} className="shrink-0 text-primary" />
                <span>Seg a Sex: 8h às 18h</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Linha de Direitos Autorais e Políticas Legais */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/40">
          <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} VR LOPES LTDA. Todos os direitos reservados.</p>
            <p>CNPJ: 48.714.145/0001-80 &nbsp;|&nbsp; Fundação: 2022 &nbsp;|&nbsp; Manaus, Amazonas – Brasil</p>
          </div>

          <div className="flex items-center flex-wrap gap-3">
            <Link href="/lgpd" className="hover:text-white transition-colors">LGPD</Link>
            <span>|</span>
            <Link href="/privacidade" className="hover:text-white transition-colors">Privacidade</Link>
            <span>|</span>
            <Link href="/termos" className="hover:text-white transition-colors">Termos de Uso</Link>
          </div>

          <div className="flex items-center gap-2">
            <span>Desenvolvido pela</span>
            <a
              href="https://poomar.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-85 transition-opacity inline-flex items-center"
            >
              <img
                src="/Poomar-backgroundless.svg"
                alt="Poomar"
                width={120}
                height={28}
                className="h-7 w-auto object-contain brightness-0 invert"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
