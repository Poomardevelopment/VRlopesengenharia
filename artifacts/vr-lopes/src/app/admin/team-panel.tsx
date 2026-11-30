"use client";

import { useState } from "react";
import {
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Power,
  Trash2,
  UserPlus,
} from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { AdminRole } from "@/lib/security";
import {
  type AdminMember,
  changeOwnPassword,
  createAdminUser,
  deleteAdminUser,
  resetAdminUserPassword,
  toggleAdminUserActive,
} from "./user-actions";
import {
  ADMIN_BUTTON_PRIMARY,
  ADMIN_BUTTON_SECONDARY,
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  ADMIN_SELECT_CLASS,
  AdminConfirmDialog,
  AdminSectionHeader,
  formatDateTimePtBr,
} from "./components/admin-primitives";

interface AdminTeamPanelProps {
  currentUser: {
    id: number;
    name: string;
    email: string;
    role: AdminRole;
  };
  members: AdminMember[];
  onMembersChange: (next: AdminMember[]) => void;
}

export function AdminTeamPanel({
  currentUser,
  members,
  onMembersChange,
}: AdminTeamPanelProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AdminRole>("member");
  const [creating, setCreating] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newOwnPassword, setNewOwnPassword] = useState("");
  const [changingOwnPassword, setChangingOwnPassword] = useState(false);

  const [resetTarget, setResetTarget] = useState<AdminMember | null>(null);
  const [resetPasswordValue, setResetPasswordValue] = useState("");
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [resetting, setResetting] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<AdminMember | null>(null);
  const [deleting, setDeleting] = useState(false);

  const isOwner = currentUser.role === "owner";
  const activeCount = members.filter((m) => m.active).length;

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    const res = await createAdminUser({ name, email, password, role });
    setCreating(false);

    if (!res.success) {
      toast.error(res.error);
      return;
    }

    onMembersChange([...members, res.data]);
    setName("");
    setEmail("");
    setPassword("");
    setRole("member");
    toast.success(`Integrante ${res.data.name} cadastrado.`);
  };

  const handleToggleActive = async (member: AdminMember) => {
    setBusyId(member.id);
    const nextActive = !member.active;
    const res = await toggleAdminUserActive(member.id, nextActive);
    setBusyId(null);

    if (!res.success) {
      toast.error(res.error);
      return;
    }

    onMembersChange(
      members.map((m) => (m.id === member.id ? { ...m, active: nextActive } : m)),
    );
    toast.success(
      nextActive
        ? `Acesso de ${member.name} reativado.`
        : `Acesso de ${member.name} desativado e sessões encerradas.`,
    );
  };

  const handleConfirmResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetTarget) return;

    setResetting(true);
    const res = await resetAdminUserPassword(resetTarget.id, resetPasswordValue);
    setResetting(false);

    if (!res.success) {
      toast.error(res.error);
      return;
    }

    toast.success(`Senha de ${resetTarget.name} redefinida.`);
    setResetTarget(null);
    setResetPasswordValue("");
    setShowResetPassword(false);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);
    const res = await deleteAdminUser(deleteTarget.id);
    setDeleting(false);

    if (!res.success) {
      toast.error(res.error);
      return;
    }

    onMembersChange(members.filter((m) => m.id !== deleteTarget.id));
    toast.success(`Integrante ${deleteTarget.name} removido.`);
    setDeleteTarget(null);
  };

  const handleChangeOwnPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setChangingOwnPassword(true);
    const res = await changeOwnPassword(currentPassword, newOwnPassword);
    setChangingOwnPassword(false);

    if (!res.success) {
      toast.error(res.error);
      return;
    }

    setCurrentPassword("");
    setNewOwnPassword("");
    toast.success("Senha atualizada.");
  };

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title="Equipe e acesso"
        meta={`${activeCount} ativo(s) de ${members.length} cadastrado(s)`}
      />

      <div className="overflow-hidden rounded-sm border border-border bg-card">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border bg-background text-xs font-medium text-muted-foreground">
              <tr>
                <th className="px-5 py-3 font-medium">Integrante</th>
                <th className="px-4 py-3 font-medium">Perfil</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Último acesso</th>
                {isOwner ? (
                  <th className="px-5 py-3 text-right font-medium">Ações</th>
                ) : null}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {members.map((member) => {
                const isSelf = member.id === currentUser.id;
                const isBusy = busyId === member.id;
                return (
                  <tr
                    key={member.id}
                    className="transition-colors duration-150 ease-out hover:bg-muted/40"
                  >
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2 font-medium text-foreground">
                        <span>{member.name}</span>
                        {isSelf ? (
                          <span className="rounded-sm border border-primary/30 bg-primary/10 px-1.5 py-0.5 text-[11px] font-medium text-primary">
                            Você
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {member.email}
                      </p>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={`inline-flex rounded-sm border px-2 py-0.5 text-xs font-medium ${
                          member.role === "owner"
                            ? "border-secondary/30 bg-secondary/10 text-secondary"
                            : "border-border bg-muted text-foreground"
                        }`}
                      >
                        {member.role === "owner" ? "Administrador" : "Integrante"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span
                        className={`inline-flex rounded-sm border px-2 py-0.5 text-xs font-medium ${
                          member.active
                            ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                            : "border-red-200 bg-red-50 text-red-700"
                        }`}
                      >
                        {member.active ? "Ativo" : "Desativado"}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-xs tabular-nums text-muted-foreground whitespace-nowrap">
                      {member.lastLoginAt
                        ? formatDateTimePtBr(member.lastLoginAt)
                        : "Nunca acessou"}
                    </td>
                    {isOwner ? (
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => {
                              setResetTarget(member);
                              setResetPasswordValue("");
                              setShowResetPassword(false);
                            }}
                            aria-label={`Redefinir senha de ${member.name}`}
                            title="Redefinir senha"
                            className="rounded-sm border border-border bg-background p-1.5 text-muted-foreground transition-colors duration-150 ease-out hover:border-primary/40 hover:text-foreground disabled:opacity-50 cursor-pointer"
                          >
                            <KeyRound size={14} />
                          </button>
                          {!isSelf ? (
                            <>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => void handleToggleActive(member)}
                                aria-label={
                                  member.active
                                    ? `Desativar ${member.name}`
                                    : `Reativar ${member.name}`
                                }
                                title={
                                  member.active ? "Desativar acesso" : "Reativar acesso"
                                }
                                className="rounded-sm border border-border bg-background p-1.5 text-muted-foreground transition-colors duration-150 ease-out hover:border-amber-300 hover:text-amber-700 disabled:opacity-50 cursor-pointer"
                              >
                                <Power size={14} />
                              </button>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => setDeleteTarget(member)}
                                aria-label={`Remover ${member.name}`}
                                title="Remover integrante"
                                className="rounded-sm border border-border bg-background p-1.5 text-muted-foreground transition-colors duration-150 ease-out hover:border-red-200 hover:bg-red-50 hover:text-red-700 disabled:opacity-50 cursor-pointer"
                              >
                                <Trash2 size={14} />
                              </button>
                            </>
                          ) : null}
                        </div>
                      </td>
                    ) : null}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {isOwner ? (
          <form
            onSubmit={handleCreate}
            className="rounded-sm border border-border bg-card p-5 space-y-4"
          >
            <h2 className="border-b border-border pb-3 font-display text-base font-semibold text-foreground">
              Cadastrar integrante
            </h2>

            <div>
              <label htmlFor="member-name" className={ADMIN_LABEL_CLASS}>
                Nome
              </label>
              <input
                id="member-name"
                type="text"
                required
                minLength={2}
                maxLength={100}
                placeholder="Ex.: Maria Oliveira"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={ADMIN_INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="member-email" className={ADMIN_LABEL_CLASS}>
                E-mail de acesso
              </label>
              <input
                id="member-email"
                type="email"
                required
                placeholder="maria@vrlopes.com.br"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={ADMIN_INPUT_CLASS}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="member-password" className={ADMIN_LABEL_CLASS}>
                  Senha inicial
                </label>
                <input
                  id="member-password"
                  type="password"
                  required
                  minLength={8}
                  maxLength={128}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={ADMIN_INPUT_CLASS}
                />
                <p className="mt-1 text-xs text-muted-foreground">
                  Mínimo de 8 caracteres.
                </p>
              </div>

              <div>
                <label htmlFor="member-role" className={ADMIN_LABEL_CLASS}>
                  Perfil
                </label>
                <select
                  id="member-role"
                  value={role}
                  onChange={(e) =>
                    setRole(e.target.value === "owner" ? "owner" : "member")
                  }
                  className={ADMIN_SELECT_CLASS}
                >
                  <option value="member">Integrante (obras e contatos)</option>
                  <option value="owner">Administrador (acesso total)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={creating}
              className={`${ADMIN_BUTTON_PRIMARY} w-full`}
            >
              {creating ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Cadastrando...</span>
                </>
              ) : (
                <>
                  <UserPlus size={15} aria-hidden="true" />
                  <span>Cadastrar integrante</span>
                </>
              )}
            </button>
          </form>
        ) : null}

        <form
          onSubmit={handleChangeOwnPassword}
          className="rounded-sm border border-border bg-card p-5 space-y-4"
        >
          <h2 className="border-b border-border pb-3 font-display text-base font-semibold text-foreground">
            Alterar minha senha
          </h2>

          <div>
            <label htmlFor="own-current-pass" className={ADMIN_LABEL_CLASS}>
              Senha atual
            </label>
            <input
              id="own-current-pass"
              type="password"
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="own-new-pass" className={ADMIN_LABEL_CLASS}>
              Nova senha
            </label>
            <input
              id="own-new-pass"
              type="password"
              required
              minLength={8}
              maxLength={128}
              autoComplete="new-password"
              value={newOwnPassword}
              onChange={(e) => setNewOwnPassword(e.target.value)}
              className={ADMIN_INPUT_CLASS}
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Mínimo de 8 caracteres. As demais sessões abertas serão encerradas.
            </p>
          </div>

          <button
            type="submit"
            disabled={changingOwnPassword}
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-colors duration-150 ease-out hover:bg-secondary/90 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
          >
            {changingOwnPassword ? (
              <>
                <Loader2 size={15} className="animate-spin" />
                <span>Salvando...</span>
              </>
            ) : (
              <>
                <KeyRound size={15} aria-hidden="true" />
                <span>Atualizar senha</span>
              </>
            )}
          </button>
        </form>
      </div>

      <Dialog
        open={resetTarget !== null}
        onOpenChange={(open) => {
          if (!resetting && !open) {
            setResetTarget(null);
            setResetPasswordValue("");
          }
        }}
      >
        <DialogContent className="max-w-md rounded-sm border-border bg-card sm:rounded-sm">
          <DialogHeader>
            <DialogTitle className="font-display text-lg font-semibold text-foreground">
              Redefinir senha
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              {resetTarget
                ? `Defina uma nova senha para ${resetTarget.name} (${resetTarget.email}).`
                : ""}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleConfirmResetPassword} className="space-y-4">
            <div>
              <label htmlFor="reset-member-password" className={ADMIN_LABEL_CLASS}>
                Nova senha
              </label>
              <div className="relative">
                <input
                  id="reset-member-password"
                  type={showResetPassword ? "text" : "password"}
                  required
                  minLength={8}
                  maxLength={128}
                  autoFocus
                  value={resetPasswordValue}
                  onChange={(e) => setResetPasswordValue(e.target.value)}
                  className={`${ADMIN_INPUT_CLASS} pr-10`}
                />
                <button
                  type="button"
                  aria-label={showResetPassword ? "Ocultar senha" : "Mostrar senha"}
                  onClick={() => setShowResetPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  {showResetPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Mínimo de 8 caracteres. Sessões anteriores serão encerradas.
              </p>
            </div>

            <DialogFooter>
              <button
                type="button"
                disabled={resetting}
                onClick={() => setResetTarget(null)}
                className={ADMIN_BUTTON_SECONDARY}
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={resetting}
                className={`${ADMIN_BUTTON_PRIMARY} min-w-[140px]`}
              >
                {resetting ? (
                  <Loader2 size={15} className="animate-spin" />
                ) : (
                  <span>Salvar senha</span>
                )}
              </button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AdminConfirmDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="Remover integrante?"
        description={
          deleteTarget
            ? `A conta de ${deleteTarget.name} (${deleteTarget.email}) será removida e todas as suas sessões encerradas.`
            : ""
        }
        confirmLabel="Remover conta"
        busy={deleting}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
