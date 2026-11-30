"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  BarChart3,
  Building2,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  Share2,
  Users,
} from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { AdminSessionUser } from "@/lib/security";

export type AdminSection =
  | "visao-geral"
  | "obras"
  | "contatos"
  | "metricas"
  | "redes"
  | "equipe";

interface AdminShellProps {
  activeSection: AdminSection;
  onSelectSection: (section: AdminSection) => void;
  currentUser: AdminSessionUser;
  projectCount: number;
  unreadContactsCount: number;
  activeMembersCount: number;
  globalError?: string;
  onRetryGlobal?: () => void;
  onNewProject: () => void;
  onLogout: () => void;
  children: ReactNode;
}

interface NavItemConfig {
  id: AdminSection;
  label: string;
  icon: typeof LayoutDashboard;
  badge?: number;
  highlightBadge?: boolean;
}

export function AdminShell({
  activeSection,
  onSelectSection,
  currentUser,
  projectCount,
  unreadContactsCount,
  activeMembersCount,
  globalError,
  onRetryGlobal,
  onNewProject,
  onLogout,
  children,
}: AdminShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: NavItemConfig[] = [
    {
      id: "visao-geral",
      label: "Visão geral",
      icon: LayoutDashboard,
    },
    {
      id: "obras",
      label: "Obras",
      icon: Building2,
      badge: projectCount,
    },
    {
      id: "contatos",
      label: "Contatos",
      icon: Inbox,
      badge: unreadContactsCount > 0 ? unreadContactsCount : undefined,
      highlightBadge: unreadContactsCount > 0,
    },
    {
      id: "metricas",
      label: "Métricas",
      icon: BarChart3,
    },
    {
      id: "redes",
      label: "Contatos e redes",
      icon: Share2,
    },
    {
      id: "equipe",
      label: "Equipe e acesso",
      icon: Users,
      badge: activeMembersCount,
    },
  ];

  const handleNavClick = (section: AdminSection) => {
    onSelectSection(section);
    setMobileMenuOpen(false);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-card">
      <div className="flex h-16 items-center gap-2.5 border-b border-border px-5">
        <img
          src="/vr-lopes-logo.svg"
          alt="VR Lopes Engenharia"
          width={28}
          height={28}
          className="h-7 w-7 object-contain shrink-0"
        />
        <div className="min-w-0">
          <p className="truncate font-display text-sm font-semibold text-foreground leading-tight">
            VR Lopes
          </p>
          <p className="truncate text-xs text-muted-foreground leading-tight">
            Painel interno
          </p>
        </div>
      </div>

      <nav aria-label="Seções do painel" className="flex-1 space-y-0.5 px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={`relative flex w-full items-center justify-between gap-2 rounded-sm px-3 py-2 text-sm font-medium transition-colors duration-150 ease-out cursor-pointer ${
                isActive
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
              }`}
            >
              {isActive ? (
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 bottom-1.5 w-0.5 bg-primary"
                />
              ) : null}
              <span className="flex items-center gap-2.5 min-w-0">
                <Icon
                  size={16}
                  aria-hidden="true"
                  className={isActive ? "text-primary shrink-0" : "text-muted-foreground shrink-0"}
                />
                <span className="truncate">{item.label}</span>
              </span>
              {item.badge !== undefined ? (
                <span
                  className={`rounded-sm px-1.5 py-0.5 text-xs font-medium tabular-nums ${
                    item.highlightBadge
                      ? "bg-primary/10 text-primary"
                      : "bg-background text-muted-foreground border border-border"
                  }`}
                >
                  {item.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </nav>

      <div className="border-t border-border p-4 space-y-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">
            {currentUser.name}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {currentUser.role === "owner" ? "Administrador" : "Integrante"}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-sm border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors duration-150 ease-out hover:bg-muted"
          >
            <ExternalLink size={13} aria-hidden="true" />
            <span>Ver site</span>
          </Link>
          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-border bg-background px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors duration-150 ease-out hover:border-red-200 hover:bg-red-50 hover:text-red-700 cursor-pointer"
          >
            <LogOut size={13} aria-hidden="true" />
            <span>Sair</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:w-60 lg:flex-col border-r border-border">
        {sidebarContent}
      </aside>

      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="left" className="w-64 p-0 border-r border-border">
          <SheetHeader className="sr-only">
            <SheetTitle>Navegação do painel</SheetTitle>
          </SheetHeader>
          {sidebarContent}
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col lg:pl-60">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-border bg-card px-4 lg:hidden">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Abrir menu de navegação"
              className="rounded-sm border border-border p-1.5 text-foreground hover:bg-muted transition-colors duration-150 ease-out cursor-pointer"
            >
              <Menu size={18} />
            </button>
            <span className="truncate font-display text-sm font-semibold text-foreground">
              VR Lopes
            </span>
          </div>
          <button
            type="button"
            onClick={onNewProject}
            className="inline-flex items-center gap-1.5 rounded-sm bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors duration-150 ease-out hover:bg-primary/90 cursor-pointer"
          >
            <Plus size={14} aria-hidden="true" />
            <span>Nova obra</span>
          </button>
        </header>

        {globalError ? (
          <div
            role="alert"
            className="border-b border-amber-200 bg-amber-50 px-6 py-3 text-sm text-amber-900 flex flex-wrap items-center justify-between gap-3"
          >
            <span>{globalError}</span>
            {onRetryGlobal ? (
              <button
                type="button"
                onClick={onRetryGlobal}
                className="text-xs font-medium text-amber-950 underline hover:no-underline cursor-pointer"
              >
                Tentar novamente
              </button>
            ) : null}
          </div>
        ) : null}

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
