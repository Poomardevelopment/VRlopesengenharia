"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { trackLead } from "@/lib/analytics";
import { submitContactMessage } from "@/app/contact-actions";

type FormValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  area: string;
  message: string;
  consent: boolean;
  website: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  company: "",
  email: "",
  phone: "",
  area: "",
  message: "",
  consent: false,
  website: "",
};

// text-base no celular evita o zoom automático do iOS ao focar o campo
const inputClass =
  "w-full min-h-12 bg-white dark:bg-card border border-secondary/20 rounded-lg px-4 py-3 text-base sm:text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors hover:border-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary aria-[invalid=true]:border-destructive";

const labelClass = "text-sm font-semibold text-secondary dark:text-foreground";

function maskPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits.length ? `(${digits}` : "";
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const phoneDigits = values.phone.replace(/\D/g, "");

  if (values.name.trim().length < 3) errors.name = "Informe seu nome completo.";
  if (!/^\S+@\S+\.\S+$/.test(values.email.trim())) errors.email = "Informe um e-mail válido.";
  if (phoneDigits.length < 10 || phoneDigits.length > 11) errors.phone = "Informe um telefone com DDD.";
  if (!values.area) errors.area = "Selecione uma área de interesse.";
  if (values.message.trim().length < 10) errors.message = "Escreva pelo menos 10 caracteres sobre a obra ou serviço.";
  if (!values.consent) errors.consent = "Autorize o contato para enviar a solicitação.";

  return errors;
}

export function ContactForm() {
  const { toast } = useToast();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const update = <K extends keyof FormValues>(field: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    let result: Awaited<ReturnType<typeof submitContactMessage>>;

    try {
      result = await submitContactMessage(values);
    } catch {
      setSubmitting(false);
      toast({
        title: "Não foi possível enviar",
        description: "Ocorreu um erro de conexão. Tente novamente.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(false);

    if (!result.success) {
      toast({
        title: "Não foi possível enviar",
        description: result.error,
        variant: "destructive",
      });
      return;
    }

    trackLead("contact_form", values.area);
    toast({
      title: "Mensagem recebida",
      description: "Registramos sua solicitação e nossa equipe entrará em contato.",
    });
    setValues(initialValues);
    setErrors({});
  };

  const errorMessage = (field: keyof FormValues) =>
    errors[field] ? <span className="text-destructive text-xs mt-0.5">{errors[field]}</span> : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5" aria-label="Formulário de contato">
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-name" className={labelClass}>Nome completo</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className={inputClass}
          />
          {errors.name && <span id="contact-name-error" className="text-destructive text-xs mt-0.5">{errors.name}</span>}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-company" className={labelClass}>Empresa ou órgão <span className="font-normal text-muted-foreground">(opcional)</span></label>
          <input
            id="contact-company"
            name="company"
            type="text"
            autoComplete="organization"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label htmlFor="contact-email" className={labelClass}>E-mail</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="nome@empresa.com.br"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
          />
          {errors.email && errorMessage("email")}
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="contact-phone" className={labelClass}>Telefone / WhatsApp</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="(92) 99999-9999"
            value={values.phone}
            onChange={(event) => update("phone", maskPhone(event.target.value))}
            aria-required="true"
            aria-invalid={Boolean(errors.phone)}
            maxLength={15}
            className={inputClass}
          />
          {errors.phone && errorMessage("phone")}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-area" className={labelClass}>Área de interesse</label>
        <div className="relative">
        <select
          id="contact-area"
          name="area"
          value={values.area}
          onChange={(event) => update("area", event.target.value)}
          aria-required="true"
            aria-invalid={Boolean(errors.area)}
          className={`${inputClass} appearance-none pr-11`}
        >
          <option value="">Selecione uma área</option>
          <option>Construção Residencial de Alto Padrão</option>
          <option>Reformas e Manutenção de Condomínios</option>
          <option>Obras Públicas, Institucionais e Forças Armadas</option>
          <option>Reformas e Manutenção Corporativa / Comercial</option>
          <option>Serviços Técnicos (Projetos, Laudos, ART, Inspeções)</option>
          <option>Fornecimento de Materiais e Logística</option>
          <option>Outros Serviços de Engenharia</option>
        </select>
          <ChevronDown size={18} aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
        </div>
        {errors.area && errorMessage("area")}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="contact-message" className={labelClass}>Descrição da obra ou serviço</label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          placeholder="Tipo de obra, local e prazo desejado"
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          aria-required="true"
            aria-invalid={Boolean(errors.message)}
          className={`${inputClass} resize-y`}
        />
        {errors.message && errorMessage("message")}
      </div>

      <div className="flex items-start gap-3">
        <input
          id="contact-consent"
          name="consent"
          type="checkbox"
          checked={values.consent}
          onChange={(event) => update("consent", event.target.checked)}
          aria-required="true"
            aria-invalid={Boolean(errors.consent)}
          className="mt-0.5 h-5 w-5 shrink-0 accent-primary"
        />
        <div className="text-sm leading-relaxed text-muted-foreground">
          <label htmlFor="contact-consent">
            Autorizo o uso dos meus dados para retorno sobre esta solicitação, conforme a <Link href="/privacidade" className="text-primary underline underline-offset-2">Política de Privacidade</Link>.
          </label>
          {errors.consent && <p className="text-destructive mt-1">{errors.consent}</p>}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-8 py-4 text-base font-bold text-white transition-colors hover:bg-primary/90 disabled:opacity-60 cursor-pointer"
      >
        {submitting && <Loader2 size={18} className="animate-spin" />}
        <span>{submitting ? "Enviando..." : "Enviar mensagem"}</span>
      </button>
    </form>
  );
}
