"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, LogIn } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { useSiteSettings } from "@/components/site-settings-provider";
import { whatsappHref } from "@/lib/site-settings";

const NAV_ITEMS = [
  { href: "/", label: "Início" },
  {
    href: "/sobre",
    label: "Sobre",
    children: [
      { href: "/sobre", label: "Quem Somos" },
      { href: "/compliance", label: "Governança e Compliance" },
      { href: "/carreiras", label: "Trabalhe Conosco" },
      { href: "/faq", label: "Perguntas Frequentes (FAQ)" },
    ]
  },
  {
    href: "/atuacao",
    label: "Atuação",
    children: [
      { href: "/atuacao/publica", label: "Engenharia Pública" },
      { href: "/atuacao/residencial", label: "Engenharia Residencial" },
      { href: "/atuacao/condominios", label: "Eng. para Condomínios" },
      { href: "/atuacao/materiais", label: "Fornecimento de Materiais" },
    ],
  },
  { href: "/projetos", label: "Projetos" },
];

export function Navbar() {
  const settings = useSiteSettings();
  const location = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const isAdmin = location?.startsWith("/admin") ?? false;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location]);

  if (isAdmin) {
    return null;
  }

  // Classes de cores dinâmicas baseadas no estado de rolagem (scrolled)
  const textClass = "text-navbar-foreground";
  const underlineColorClass = "bg-navbar-hover";
  const buttonBorderClass = "border-navbar-foreground/30 text-navbar-foreground hover:bg-navbar-foreground hover:text-navbar-background";
  const mobileToggleColor = "text-navbar-foreground";

  return (
    <nav
      aria-label="Navegação principal"
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        mobileMenuOpen
          ? "bg-navbar-background border-b border-border py-4 shadow-lg"
          : isScrolled
            ? "bg-navbar-background/95 backdrop-blur-md border-b border-border/60 py-3 shadow-sm"
            : "bg-navbar-background border-b border-border/30 py-5 shadow-sm"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" aria-label="VR Lopes Engenharia — início" className="flex items-center gap-3 group py-1">
          <img
            src="/vr-lopes-logo.svg"
            alt="VR Lopes Engenharia"
            width={40}
            height={40}
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <img
            src="/ve-lopes-nome.svg"
            alt=""
            aria-hidden="true"
            width={150}
            height={36}
            className="h-6 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const hasChildren = !!item.children;
            const isOpen = openDropdown === item.label;
            const isActive = hasChildren
              ? (location.startsWith(item.href) && item.href !== "/")
              : (location === item.href);

            return hasChildren ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button
                  type="button"
                  onClick={() => setOpenDropdown((v) => (v === item.label ? null : item.label))}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  aria-controls={`nav-menu-${item.href.slice(1)}`}
                  className={cn(
                    "flex items-center gap-1 px-3 py-2 rounded-sm text-sm font-medium transition-colors relative group cursor-pointer",
                    textClass,
                    isActive && "text-navbar-hover"
                  )}
                >
                  <span>{item.label}</span>
                  <ChevronDown size={14} className={cn("transition-transform", isOpen && "rotate-180")} />
                  <span className={cn(
                    "absolute bottom-0 left-3 right-7 h-[2px] transition-transform duration-300 origin-left",
                    underlineColorClass,
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )} />
                </button>
                {isOpen && (
                  <div
                    id={`nav-menu-${item.href.slice(1)}`}
                    role="menu"
                    className="absolute top-full left-0 pt-2 min-w-[230px]"
                  >
                    <div className="bg-navbar-background border border-border rounded-sm shadow-2xl py-2">
                      {item.href === "/atuacao" && (
                        <>
                          <Link href="/atuacao" role="menuitem" className="block px-4 py-2.5 text-sm text-navbar-foreground/70 hover:text-navbar-hover hover:bg-muted/50 transition-colors font-medium cursor-pointer">
                            Visão Geral
                          </Link>
                          <div className="h-px bg-border my-1" />
                        </>
                      )}
                      {item.children!.map((child) => (
                        <Link key={child.href} href={child.href}
                          role="menuitem"
                          aria-current={location === child.href ? "page" : undefined}
                          className={cn("block px-4 py-2.5 text-sm transition-colors hover:bg-muted/50 cursor-pointer",
                            location === child.href ? "text-navbar-hover font-semibold" : "text-navbar-foreground/70 hover:text-navbar-hover"
                          )}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.href} href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "px-3 py-2 rounded-sm text-sm font-medium transition-colors relative group cursor-pointer",
                  textClass,
                  isActive && "text-navbar-hover"
                )}
              >
                <span>{item.label}</span>
                <span className={cn(
                  "absolute bottom-0 left-3 right-3 h-[2px] transition-transform duration-300 origin-left",
                  underlineColorClass,
                  isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                )} />
              </Link>
            );
          })}
          <Link
            href="/admin/login"
            className="ml-2 px-3.5 py-2 rounded-full text-sm font-medium text-navbar-foreground/80 hover:text-primary hover:bg-muted/60 transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LogIn size={15} />
            <span>Entrar</span>
          </Link>
          <a
            href={whatsappHref(settings, "Olá! Gostaria de conversar com a equipe da VR Lopes Engenharia.")}
            target="_blank"
            rel="noopener noreferrer"
            className={cn("ml-2 px-5 py-2.5 rounded-full font-semibold text-sm border transition-all cursor-pointer inline-flex items-center gap-2 shadow-xs hover:border-primary hover:text-primary", buttonBorderClass)}
          >
            <FaWhatsapp size={17} aria-hidden="true" />
            <span>Fale Conosco</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className={cn("lg:hidden p-2 cursor-pointer transition-colors", mobileToggleColor)}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-navigation" className="lg:hidden absolute top-full left-0 w-full bg-navbar-background border-b border-border shadow-xl py-4 flex flex-col" aria-label="Menu mobile">
          {NAV_ITEMS.map((item) => (
            <div key={item.href}>
              <Link href={item.href}
                aria-current={location === item.href ? "page" : undefined}
                className={cn("block px-6 py-3 font-medium transition-colors hover:bg-muted/50 text-navbar-foreground/75 hover:text-navbar-hover cursor-pointer",
                  location === item.href || (item.href !== "/" && location.startsWith(item.href)) ? "text-navbar-hover font-semibold" : ""
                )}
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="bg-muted/30 pl-4">
                  {item.children.map((child) => (
                    <Link key={child.href} href={child.href}
                      className={cn("block px-6 py-2.5 text-sm transition-colors cursor-pointer",
                        location === child.href ? "text-navbar-hover font-semibold" : "text-navbar-foreground/60 hover:text-navbar-hover"
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="px-6 pt-4 flex flex-col gap-2.5">
            <Link
              href="/admin/login"
              className="flex items-center justify-center gap-2 text-center border border-border text-navbar-foreground px-6 py-3 rounded-full font-medium hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
              <LogIn size={16} />
              <span>Entrar (Área do Integrante)</span>
            </Link>
            <a
              href={whatsappHref(settings, "Olá! Gostaria de conversar com a equipe da VR Lopes Engenharia.")}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-center border border-navbar-foreground/30 text-navbar-foreground px-6 py-3 rounded-full font-semibold hover:bg-primary hover:text-white hover:border-primary transition-colors cursor-pointer"
            >
              <FaWhatsapp size={18} aria-hidden="true" />
              <span>Fale Conosco no WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
