"use client";

import type { ReactNode } from "react";
import { Loader2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import type { ProjectStatus } from "@/data/project";
import type { ContactStatus } from "../contact-admin-actions";

export const ADMIN_INPUT_CLASS =
  "w-full rounded-sm border border-border bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors duration-150 ease-out focus:border-primary focus:ring-2 focus:ring-ring/20 disabled:cursor-not-allowed disabled:opacity-60";

export const ADMIN_TEXTAREA_CLASS =
  "w-full rounded-sm border border-border bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 outline-none transition-colors duration-150 ease-out focus:border-primary focus:ring-2 focus:ring-ring/20 disabled:cursor-not-allowed disabled:opacity-60";

export const ADMIN_SELECT_CLASS =
  "w-full rounded-sm border border-border bg-card px-3 py-2 text-sm text-foreground outline-none transition-colors duration-150 ease-out focus:border-primary focus:ring-2 focus:ring-ring/20 disabled:cursor-not-allowed disabled:opacity-60";

export const ADMIN_LABEL_CLASS =
  "block text-xs font-medium text-foreground mb-1.5";

export const ADMIN_BUTTON_PRIMARY =
  "inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors duration-150 ease-out hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer";

export const ADMIN_BUTTON_SECONDARY =
  "inline-flex items-center justify-center gap-2 rounded-sm border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer";

export const ADMIN_BUTTON_GHOST =
  "inline-flex items-center justify-center gap-1.5 rounded-sm px-2.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors duration-150 ease-out hover:bg-muted hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer";

export const ADMIN_BUTTON_DANGER =
  "inline-flex items-center justify-center gap-1.5 rounded-sm border border-red-200 bg-card px-3 py-2 text-sm font-medium text-red-700 transition-colors duration-150 ease-out hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer";

export function formatNumberPtBr(value: number): string {
  return new Intl.NumberFormat("pt-BR").format(value);
}

export function formatAreaM2(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return "—";
  return `${new Intl.NumberFormat("pt-BR", { maximumFractionDigits: 1 }).format(value)} m²`;
}

export function formatDatePtBr(iso?: string | null): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function formatDateTimePtBr(iso?: string | null): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return date.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function toWhatsAppHref(phone: string, text?: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10) return null;
  const full = digits.startsWith("55") ? digits : `55${digits}`;
  const query = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${full}${query}`;
}

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  const styles: Record<ProjectStatus, string> = {
    Concluído: "border-emerald-200 bg-emerald-50 text-emerald-800",
    "Em Obras": "border-amber-200 bg-amber-50 text-amber-800",
    "Pronto para Construir": "border-blue-200 bg-blue-50 text-blue-800",
  };

  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${
        styles[status] ?? "border-border bg-muted text-foreground"
      }`}
    >
      {status}
    </span>
  );
}

export function ContactStatusBadge({ status }: { status: ContactStatus }) {
  const config: Record<ContactStatus, { label: string; className: string }> = {
    novo: {
      label: "Novo",
      className: "border-primary/30 bg-primary/10 text-primary",
    },
    respondido: {
      label: "Respondido",
      className: "border-emerald-200 bg-emerald-50 text-emerald-800",
    },
    arquivado: {
      label: "Arquivado",
      className: "border-border bg-muted text-muted-foreground",
    },
  };

  const item = config[status];
  return (
    <span
      className={`inline-flex items-center rounded-sm border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${item.className}`}
    >
      {item.label}
    </span>
  );
}

export function AdminSectionHeader({
  title,
  meta,
  action,
}: {
  title: string;
  meta?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 border-b border-border pb-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground text-balance">
          {title}
        </h1>
        {meta ? (
          <p className="mt-1 text-sm text-muted-foreground text-pretty">{meta}</p>
        ) : null}
      </div>
      {action ? <div className="flex items-center gap-2 shrink-0">{action}</div> : null}
    </div>
  );
}

export function MetricCell({
  label,
  value,
  detail,
  emphasis = "default",
}: {
  label: string;
  value: string | number;
  detail?: string;
  emphasis?: "default" | "positive" | "warning" | "accent";
}) {
  const valueClass: Record<typeof emphasis, string> = {
    default: "text-foreground",
    positive: "text-emerald-800",
    warning: "text-amber-800",
    accent: "text-primary",
  };

  return (
    <div className="bg-card p-5">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p
        className={`mt-2 font-display text-2xl font-semibold tabular-nums tracking-tight sm:text-3xl ${valueClass[emphasis]}`}
      >
        {value}
      </p>
      {detail ? (
        <p className="mt-1 text-xs text-muted-foreground tabular-nums">{detail}</p>
      ) : null}
    </div>
  );
}

export function AdminEmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-sm border border-border bg-card px-6 py-12 text-center">
      <h2 className="font-display text-base font-semibold text-foreground text-balance">
        {title}
      </h2>
      <p className="mx-auto mt-1.5 max-w-md text-sm text-muted-foreground text-pretty">
        {description}
      </p>
      {action ? <div className="mt-5 flex justify-center">{action}</div> : null}
    </div>
  );
}

export function AdminConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  busy = false,
  destructive = true,
  onConfirm,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel: string;
  busy?: boolean;
  destructive?: boolean;
  onConfirm: () => void | Promise<void>;
}) {
  return (
    <AlertDialog open={open} onOpenChange={(next) => !busy && onOpenChange(next)}>
      <AlertDialogContent className="rounded-sm border-border bg-card sm:rounded-sm">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-display text-lg font-semibold text-foreground">
            {title}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-sm text-muted-foreground leading-relaxed">
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={busy}
            className="rounded-sm border-border bg-card text-foreground hover:bg-muted cursor-pointer"
          >
            Cancelar
          </AlertDialogCancel>
          <AlertDialogAction
            disabled={busy}
            onClick={(event) => {
              event.preventDefault();
              void onConfirm();
            }}
            className={`rounded-sm min-w-[120px] cursor-pointer ${
              destructive
                ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            }`}
          >
            {busy ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              confirmLabel
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
