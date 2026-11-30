"use client";

import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { formatPhone, type SiteSettings } from "@/lib/site-settings";
import { updateSiteSettings } from "../settings-actions";
import {
  ADMIN_BUTTON_PRIMARY,
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
  AdminSectionHeader,
} from "./admin-primitives";

const FIELDS: ReadonlyArray<{
  key: keyof SiteSettings;
  label: string;
  placeholder: string;
  hint: string;
  required: boolean;
}> = [
  {
    key: "whatsapp",
    label: "WhatsApp / telefone",
    placeholder: "(92) 99999-9999",
    hint: "Número com DDD. Vale para todos os botões de WhatsApp e de ligação do site.",
    required: true,
  },
  {
    key: "email",
    label: "E-mail de contato (opcional)",
    placeholder: "contato@suaempresa.com.br",
    hint: "Deixe em branco para ocultar do site enquanto a caixa de e-mail não estiver ativa.",
    required: false,
  },
  {
    key: "instagramUrl",
    label: "Instagram",
    placeholder: "@suaempresa ou link do perfil",
    hint: "Aceita o @ ou o link completo.",
    required: true,
  },
  {
    key: "facebookUrl",
    label: "Facebook (opcional)",
    placeholder: "facebook.com/suaempresa",
    hint: "Deixe em branco para não mostrar no rodapé.",
    required: false,
  },
  {
    key: "linkedinUrl",
    label: "LinkedIn (opcional)",
    placeholder: "linkedin.com/company/suaempresa",
    hint: "Deixe em branco para não mostrar no rodapé.",
    required: false,
  },
];

function toFormValues(settings: SiteSettings): SiteSettings {
  return { ...settings, whatsapp: formatPhone(settings.whatsapp) };
}

interface SettingsPanelProps {
  settings: SiteSettings;
  onSettingsChange: (next: SiteSettings) => void;
}

export function SettingsPanel({ settings, onSettingsChange }: SettingsPanelProps) {
  const [form, setForm] = useState<SiteSettings>(() => toFormValues(settings));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string>();

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError(undefined);

    try {
      const res = await updateSiteSettings(form);
      if (!res.success) {
        setError(res.error);
        return;
      }
      onSettingsChange(res.data);
      setForm(toFormValues(res.data));
      toast.success("Contatos e redes atualizados no site.");
    } catch {
      setError("Não foi possível salvar as alterações.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title="Contatos e redes"
        meta="Telefone, e-mail e links exibidos no site"
      />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="max-w-xl space-y-5 rounded-sm border border-border bg-card p-5"
      >
        {FIELDS.map((field) => (
          <div key={field.key}>
            <label htmlFor={`setting-${field.key}`} className={ADMIN_LABEL_CLASS}>
              {field.label}
            </label>
            <input
              id={`setting-${field.key}`}
              type="text"
              required={field.required}
              placeholder={field.placeholder}
              value={form[field.key]}
              disabled={saving}
              onChange={(e) => setForm((prev) => ({ ...prev, [field.key]: e.target.value }))}
              aria-describedby={`setting-${field.key}-hint`}
              className={ADMIN_INPUT_CLASS}
            />
            <p id={`setting-${field.key}-hint`} className="mt-1.5 text-xs text-muted-foreground">
              {field.hint}
            </p>
          </div>
        ))}

        {error ? (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        ) : null}

        <button type="submit" disabled={saving} className={ADMIN_BUTTON_PRIMARY}>
          {saving ? <Loader2 size={15} aria-hidden="true" className="animate-spin" /> : null}
          <span>{saving ? "Salvando…" : "Salvar alterações"}</span>
        </button>
      </form>
    </div>
  );
}
