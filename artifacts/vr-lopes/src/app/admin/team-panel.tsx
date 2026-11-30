"use client";

import { useState } from "react";
import {
  KeyRound,
  Loader2,
  Power,
  Shield,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import type { AdminRole } from "@/lib/security";
import {
  type AdminMember,
  changeOwnPassword,
  createAdminUser,
  deleteAdminUser,
  resetAdminUserPassword,
  toggleAdminUserActive,
} from "./user-actions";

interface AdminTeamPanelProps {
  currentUser: {
    id: number;
    name: string;
    email: string;
    role: AdminRole;
  };
  initialMembers: AdminMember[];
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10";
const labelClass = "block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5";

function formatDate(iso: string | null): string {
  if (!iso) return "Nunca acessou";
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

export function AdminTeamPanel({ currentUser, initialMembers }: AdminTeamPanelProps) {
  const [members, setMembers] = useState<AdminMember[]>(initialMembers);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<AdminRole>("member");
  const [creating, setCreating] = useState(false);
  const [busyId, setBusyId] = useState<number | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newOwnPassword, setNewOwnPassword] = useState("");
  const [changingOwnPassword, setChangingOwnPassword] = useState(false);

  const isOwner = currentUser.role === "owner";

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    const res = await createAdminUser({ name, email, password, role });
    setCreating(false);

    if (!res.success) {
      toast.error(res.error);
      return;
    }

    setMembers((prev) => [...prev, res.data]);
    setName("");
    setEmail("");
    setPassword("");
    setRole("member");
    toast.success(`Integrante ${res.data.name} cadastrado com sucesso.`);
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

    setMembers((prev) =>
      prev.map((m) => (m.id === member.id ? { ...m, active: nextActive } : m)),
    );
    toast.success(
      nextActive
        ? `Acesso de ${member.name} reativado.`
        : `Acesso de ${member.name} desativado e sessões encerradas.`,
    );
  };

  const handleResetPassword = async (member: AdminMember) => {
    const nextPassword = window.prompt(
      `Digite a nova senha para ${member.name} (mínimo 8 caracteres):`,
    );
    if (!nextPassword) return;

    setBusyId(member.id);
    const res = await resetAdminUserPassword(member.id, nextPassword);
    setBusyId(null);

    if (!res.success) {
      toast.error(res.error);
      return;
    }

    toast.success(`Senha de ${member.name} redefinida com sucesso.`);
  };

  const handleDelete = async (member: AdminMember) => {
    const confirmed = window.confirm(
      `Remover permanentemente o integrante "${member.name}" (${member.email})?`,
    );
    if (!confirmed) return;

    setBusyId(member.id);
    const res = await deleteAdminUser(member.id);
    setBusyId(null);

    if (!res.success) {
      toast.error(res.error);
      return;
    }

    setMembers((prev) => prev.filter((m) => m.id !== member.id));
    toast.success(`Integrante ${member.name} removido.`);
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
    toast.success("Sua senha foi atualizada.");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-slate-900 flex items-center gap-2.5">
            <Users size={22} className="text-primary" />
            <span>Integrantes com Acesso</span>
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Gerencie quem pode entrar no painel para cadastrar e editar obras.
          </p>
        </div>
        <div className="text-xs font-semibold text-slate-500 bg-white border border-slate-200 px-3.5 py-2 rounded-xl">
          {members.filter((m) => m.active).length} ativo(s) de {members.length} cadastrado(s)
        </div>
      </div>

      {/* Lista de integrantes */}
      <div className="bg-white border border-slate-200/80 rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3.5 font-bold">Integrante</th>
                <th className="px-5 py-3.5 font-bold">Perfil</th>
                <th className="px-5 py-3.5 font-bold">Status</th>
                <th className="px-5 py-3.5 font-bold">Último acesso</th>
                {isOwner && <th className="px-5 py-3.5 font-bold text-right">Ações</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {members.map((member) => {
                const isSelf = member.id === currentUser.id;
                const isBusy = busyId === member.id;
                return (
                  <tr key={member.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-5 py-4">
                      <div className="font-semibold text-slate-900 flex items-center gap-2">
                        <span>{member.name}</span>
                        {isSelf && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                            Você
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">{member.email}</div>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                          member.role === "owner"
                            ? "bg-indigo-50 text-indigo-700 border border-indigo-200/80"
                            : "bg-slate-100 text-slate-700 border border-slate-200/80"
                        }`}
                      >
                        <Shield size={12} />
                        {member.role === "owner" ? "Administrador" : "Integrante"}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
                          member.active
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200/80"
                            : "bg-rose-50 text-rose-700 border border-rose-200/80"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            member.active ? "bg-emerald-500" : "bg-rose-500"
                          }`}
                        />
                        {member.active ? "Ativo" : "Desativado"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-slate-500">
                      {formatDate(member.lastLoginAt)}
                    </td>
                    {isOwner && (
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            disabled={isBusy}
                            onClick={() => handleResetPassword(member)}
                            title="Redefinir senha"
                            className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-primary hover:border-primary/40 transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <KeyRound size={15} />
                          </button>
                          {!isSelf && (
                            <>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleToggleActive(member)}
                                title={member.active ? "Desativar acesso" : "Reativar acesso"}
                                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-amber-600 hover:border-amber-300 transition-colors cursor-pointer disabled:opacity-50"
                              >
                                <Power size={15} />
                              </button>
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => handleDelete(member)}
                                title="Remover integrante"
                                className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:text-red-600 hover:border-red-300 transition-colors cursor-pointer disabled:opacity-50"
                              >
                                <Trash2 size={15} />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Formulários: Novo Integrante (Owner) + Alterar Própria Senha */}
      <div className="grid lg:grid-cols-2 gap-6">
        {isOwner && (
          <form
            onSubmit={handleCreate}
            className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4"
          >
            <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
              <UserPlus size={18} className="text-primary" />
              <h3 className="font-display font-bold text-slate-900">
                Cadastrar novo integrante
              </h3>
            </div>

            <div>
              <label htmlFor="member-name" className={labelClass}>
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
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="member-email" className={labelClass}>
                E-mail de acesso
              </label>
              <input
                id="member-email"
                type="email"
                required
                placeholder="maria@vrlopes.com.br"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="member-password" className={labelClass}>
                  Senha inicial
                </label>
                <input
                  id="member-password"
                  type="password"
                  required
                  minLength={8}
                  maxLength={128}
                  placeholder="Mínimo 8 caracteres"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="member-role" className={labelClass}>
                  Perfil
                </label>
                <select
                  id="member-role"
                  value={role}
                  onChange={(e) =>
                    setRole(e.target.value === "owner" ? "owner" : "member")
                  }
                  className={inputClass}
                >
                  <option value="member">Integrante (gerencia obras)</option>
                  <option value="owner">Administrador (obras + equipe)</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={creating}
              className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 px-4 rounded-xl text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
            >
              {creating ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Cadastrando...</span>
                </>
              ) : (
                <>
                  <UserPlus size={16} />
                  <span>Cadastrar integrante</span>
                </>
              )}
            </button>
          </form>
        )}

        <form
          onSubmit={handleChangeOwnPassword}
          className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-4"
        >
          <div className="flex items-center gap-2.5 pb-3 border-b border-slate-100">
            <KeyRound size={18} className="text-primary" />
            <h3 className="font-display font-bold text-slate-900">
              Alterar minha senha
            </h3>
          </div>

          <div>
            <label htmlFor="own-current-pass" className={labelClass}>
              Senha atual
            </label>
            <input
              id="own-current-pass"
              type="password"
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="own-new-pass" className={labelClass}>
              Nova senha
            </label>
            <input
              id="own-new-pass"
              type="password"
              required
              minLength={8}
              maxLength={128}
              autoComplete="new-password"
              placeholder="Mínimo 8 caracteres"
              value={newOwnPassword}
              onChange={(e) => setNewOwnPassword(e.target.value)}
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={changingOwnPassword}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 px-4 rounded-xl text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-60"
          >
            {changingOwnPassword ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Atualizando...</span>
              </>
            ) : (
              <>
                <KeyRound size={16} />
                <span>Salvar nova senha</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
