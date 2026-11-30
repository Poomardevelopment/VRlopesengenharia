"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Mail,
  MessageSquare,
  Phone,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  CONTACT_STATUSES,
  type AdminContactMessage,
  type ContactStatus,
  deleteContactMessage,
  updateContactStatus,
} from "../contact-admin-actions";
import { CONTACTS_LIST_LIMIT } from "../contact-limits";
import {
  ADMIN_BUTTON_DANGER,
  ADMIN_BUTTON_SECONDARY,
  ADMIN_INPUT_CLASS,
  ADMIN_SELECT_CLASS,
  AdminConfirmDialog,
  AdminEmptyState,
  AdminSectionHeader,
  ContactStatusBadge,
  formatDatePtBr,
  formatDateTimePtBr,
  toWhatsAppHref,
} from "./admin-primitives";

interface ContactsPanelProps {
  contacts: AdminContactMessage[];
  initialSelectedId?: number | null;
  refreshing: boolean;
  onRefresh: () => Promise<void>;
  onContactsChange: (next: AdminContactMessage[]) => void;
  onClearInitialSelected?: () => void;
}

const STATUS_LABELS: Record<ContactStatus, string> = {
  novo: "Novo",
  respondido: "Respondido",
  arquivado: "Arquivado",
};

export function ContactsPanel({
  contacts,
  initialSelectedId,
  refreshing,
  onRefresh,
  onContactsChange,
  onClearInitialSelected,
}: ContactsPanelProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"todos" | ContactStatus>("todos");
  const [areaFilter, setAreaFilter] = useState("todas");
  const [selectedId, setSelectedId] = useState<number | null>(initialSelectedId ?? null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [confirmDeleteTarget, setConfirmDeleteTarget] =
    useState<AdminContactMessage | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (initialSelectedId) {
      setSelectedId(initialSelectedId);
      onClearInitialSelected?.();
    }
  }, [initialSelectedId, onClearInitialSelected]);

  const areas = useMemo(() => {
    const set = new Set<string>();
    for (const item of contacts) {
      if (item.area.trim()) set.add(item.area.trim());
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, [contacts]);

  const counts = useMemo(() => {
    return {
      todos: contacts.length,
      novo: contacts.filter((c) => c.status === "novo").length,
      respondido: contacts.filter((c) => c.status === "respondido").length,
      arquivado: contacts.filter((c) => c.status === "arquivado").length,
    };
  }, [contacts]);

  const filtered = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    return contacts.filter((item) => {
      if (statusFilter !== "todos" && item.status !== statusFilter) return false;
      if (areaFilter !== "todas" && item.area !== areaFilter) return false;
      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.company.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query) ||
        item.phone.toLowerCase().includes(query) ||
        item.area.toLowerCase().includes(query) ||
        item.message.toLowerCase().includes(query)
      );
    });
  }, [contacts, searchQuery, statusFilter, areaFilter]);

  const selectedContact = useMemo(
    () => contacts.find((c) => c.id === selectedId) ?? null,
    [contacts, selectedId],
  );

  const handleStatusChange = async (
    contact: AdminContactMessage,
    nextStatus: ContactStatus,
  ) => {
    if (contact.status === nextStatus) return;
    setUpdatingId(contact.id);
    const res = await updateContactStatus(contact.id, nextStatus);
    setUpdatingId(null);

    if (!res.success) {
      toast.error(res.error);
      return;
    }

    onContactsChange(
      contacts.map((c) => (c.id === contact.id ? { ...c, status: nextStatus } : c)),
    );
    toast.success(`Contato marcado como ${STATUS_LABELS[nextStatus].toLowerCase()}.`);
  };

  const handleDeleteConfirmed = async () => {
    if (!confirmDeleteTarget) return;
    setDeleting(true);
    const res = await deleteContactMessage(confirmDeleteTarget.id);
    setDeleting(false);

    if (!res.success) {
      toast.error(res.error);
      return;
    }

    onContactsChange(contacts.filter((c) => c.id !== confirmDeleteTarget.id));
    if (selectedId === confirmDeleteTarget.id) setSelectedId(null);
    setConfirmDeleteTarget(null);
    toast.success("Mensagem excluída.");
  };

  const hasFilters =
    Boolean(searchQuery.trim()) || statusFilter !== "todos" || areaFilter !== "todas";

  const whatsappHref = selectedContact
    ? toWhatsAppHref(
        selectedContact.phone,
        `Olá ${selectedContact.name}, recebemos sua mensagem pelo site da VR Lopes Engenharia sobre ${selectedContact.area}.`,
      )
    : null;

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title="Contatos"
        meta={`${counts.novo} novo(s) de ${counts.todos} mensagem(ns)`}
        action={
          <button
            type="button"
            onClick={() => void onRefresh()}
            disabled={refreshing}
            className={ADMIN_BUTTON_SECONDARY}
          >
            <RefreshCw
              size={15}
              aria-hidden="true"
              className={refreshing ? "animate-spin" : ""}
            />
            <span>Atualizar</span>
          </button>
        }
      />

      {contacts.length >= CONTACTS_LIST_LIMIT ? (
        <p role="status" className="rounded-sm border border-amber-200 bg-amber-50 px-4 py-2.5 text-sm text-amber-900">
          Mostrando as {CONTACTS_LIST_LIMIT} mensagens mais recentes. As anteriores continuam
          salvas no banco; exclua as que não precisa mais para vê-las aqui.
        </p>
      ) : null}

      <section className="rounded-sm border border-border bg-card p-4 space-y-3">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search
              size={15}
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="search"
              aria-label="Buscar contatos"
              placeholder="Buscar por nome, empresa, e-mail, telefone ou mensagem"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`${ADMIN_INPUT_CLASS} pl-9 pr-8`}
            />
            {searchQuery ? (
              <button
                type="button"
                aria-label="Limpar busca"
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X size={14} />
              </button>
            ) : null}
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="contact-area-filter" className="sr-only">
              Filtrar por área de interesse
            </label>
            <select
              id="contact-area-filter"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              className={ADMIN_SELECT_CLASS}
            >
              <option value="todas">Todas as áreas</option>
              {areas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "todos", label: "Todos", count: counts.todos },
                { id: "novo", label: "Novos", count: counts.novo },
                { id: "respondido", label: "Respondidos", count: counts.respondido },
                { id: "arquivado", label: "Arquivados", count: counts.arquivado },
              ] as const
            ).map((tab) => {
              const active = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-xs font-medium transition-colors duration-150 ease-out cursor-pointer ${
                    active
                      ? "border-secondary bg-secondary text-secondary-foreground"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="tabular-nums opacity-80">{tab.count}</span>
                </button>
              );
            })}
          </div>

          <span className="text-xs tabular-nums text-muted-foreground">
            {filtered.length} exibido(s)
          </span>
        </div>
      </section>

      {filtered.length === 0 ? (
        <AdminEmptyState
          title={
            hasFilters
              ? "Nenhum contato corresponde aos filtros"
              : "Nenhuma mensagem recebida"
          }
          description={
            hasFilters
              ? "Limpe a busca ou os filtros de status e área para ver todas as mensagens."
              : "As solicitações enviadas pelo formulário do site aparecem nesta caixa."
          }
          action={
            hasFilters ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("todos");
                  setAreaFilter("todas");
                }}
                className={ADMIN_BUTTON_SECONDARY}
              >
                Limpar filtros
              </button>
            ) : undefined
          }
        />
      ) : (
        <div className="overflow-hidden rounded-sm border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-background text-xs font-medium text-muted-foreground">
                <tr>
                  <th className="px-4 py-3 font-medium">Remetente</th>
                  <th className="px-4 py-3 font-medium">Área de interesse</th>
                  <th className="px-4 py-3 font-medium">Contato</th>
                  <th className="px-4 py-3 font-medium">Recebido em</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((contact) => {
                  const isSelected = contact.id === selectedId;
                  return (
                    <tr
                      key={contact.id}
                      onClick={() => setSelectedId(contact.id)}
                      className={`cursor-pointer transition-colors duration-150 ease-out ${
                        isSelected ? "bg-muted/70" : "hover:bg-muted/40"
                      }`}
                    >
                      <td className="px-4 py-3.5 max-w-[240px]">
                        <p className="truncate font-medium text-foreground">
                          {contact.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {contact.company || "—"}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 max-w-[260px]">
                        <p className="truncate text-foreground">{contact.area}</p>
                        <p className="truncate text-xs text-muted-foreground">
                          {contact.message}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-muted-foreground whitespace-nowrap">
                        <p className="text-foreground tabular-nums">{contact.phone}</p>
                        <p className="truncate max-w-[200px]">{contact.email}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs tabular-nums text-muted-foreground whitespace-nowrap">
                        {formatDatePtBr(contact.createdAt)}
                      </td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <ContactStatusBadge status={contact.status} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Sheet
        open={selectedContact !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null);
        }}
      >
        <SheetContent
          side="right"
          className="w-full sm:max-w-lg overflow-y-auto border-l border-border bg-card p-0"
        >
          {selectedContact ? (
            <div className="flex h-full flex-col">
              <SheetHeader className="border-b border-border px-6 py-5 text-left">
                <div className="flex items-start justify-between gap-3 pr-6">
                  <div className="min-w-0">
                    <SheetTitle className="font-display text-lg font-semibold text-foreground">
                      {selectedContact.name}
                    </SheetTitle>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {selectedContact.company || "Pessoa física / não informado"}
                    </p>
                  </div>
                  <ContactStatusBadge status={selectedContact.status} />
                </div>
              </SheetHeader>

              <div className="flex-1 space-y-6 px-6 py-5">
                <div className="grid grid-cols-2 gap-4 rounded-sm border border-border bg-background p-4 text-xs">
                  <div>
                    <p className="text-muted-foreground">Recebido em</p>
                    <p className="mt-1 font-medium tabular-nums text-foreground">
                      {formatDateTimePtBr(selectedContact.createdAt)}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Consentimento LGPD</p>
                    <p className="mt-1 font-medium tabular-nums text-foreground">
                      {formatDateTimePtBr(selectedContact.consentAt)}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-muted-foreground">Área de interesse</p>
                    <p className="mt-1 font-medium text-foreground">
                      {selectedContact.area}
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">
                    Mensagem
                  </p>
                  <div className="rounded-sm border border-border bg-background p-4 text-sm leading-relaxed text-foreground whitespace-pre-wrap">
                    {selectedContact.message}
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-medium text-muted-foreground">
                    Canais de resposta
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {whatsappHref ? (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-sm bg-primary px-3.5 py-2 text-sm font-medium text-primary-foreground transition-colors duration-150 ease-out hover:bg-primary/90"
                      >
                        <MessageSquare size={15} aria-hidden="true" />
                        <span>Responder no WhatsApp</span>
                      </a>
                    ) : null}
                    <a
                      href={`mailto:${selectedContact.email}?subject=${encodeURIComponent(
                        `Retorno VR Lopes Engenharia: ${selectedContact.area}`,
                      )}`}
                      className={ADMIN_BUTTON_SECONDARY}
                    >
                      <Mail size={15} aria-hidden="true" />
                      <span>Enviar e-mail</span>
                    </a>
                    <a
                      href={`tel:${selectedContact.phone.replace(/\D/g, "")}`}
                      className={ADMIN_BUTTON_SECONDARY}
                    >
                      <Phone size={15} aria-hidden="true" />
                      <span className="tabular-nums">{selectedContact.phone}</span>
                    </a>
                  </div>
                </div>

                <div className="space-y-2 border-t border-border pt-5">
                  <p className="text-xs font-medium text-muted-foreground">
                    Situação do atendimento
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {CONTACT_STATUSES.map((status) => {
                      const active = selectedContact.status === status;
                      return (
                        <button
                          key={status}
                          type="button"
                          disabled={updatingId === selectedContact.id}
                          onClick={() =>
                            void handleStatusChange(selectedContact, status)
                          }
                          className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors duration-150 ease-out cursor-pointer disabled:opacity-50 ${
                            active
                              ? "border-secondary bg-secondary text-secondary-foreground"
                              : "border-border bg-background text-foreground hover:bg-muted"
                          }`}
                        >
                          {STATUS_LABELS[status]}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="border-t border-border px-6 py-4 flex items-center justify-between gap-3 bg-background">
                <span className="text-xs text-muted-foreground tabular-nums">
                  Registro #{selectedContact.id}
                </span>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteTarget(selectedContact)}
                  className={ADMIN_BUTTON_DANGER}
                >
                  <Trash2 size={14} aria-hidden="true" />
                  <span>Excluir</span>
                </button>
              </div>
            </div>
          ) : null}
        </SheetContent>
      </Sheet>

      <AdminConfirmDialog
        open={confirmDeleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setConfirmDeleteTarget(null);
        }}
        title="Excluir mensagem de contato?"
        description={
          confirmDeleteTarget
            ? `A mensagem de ${confirmDeleteTarget.name} será removida permanentemente do banco.`
            : ""
        }
        confirmLabel="Excluir mensagem"
        busy={deleting}
        onConfirm={handleDeleteConfirmed}
      />
    </div>
  );
}
