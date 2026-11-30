"use client";

import { startTransition, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { login } from "../actions";
import {
  ADMIN_BUTTON_PRIMARY,
  ADMIN_INPUT_CLASS,
  ADMIN_LABEL_CLASS,
} from "../components/admin-primitives";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError("Informe seu e-mail e sua senha.");
      return;
    }

    setError(null);
    setLoading(true);

    try {
      const res = await login(email, password);
      if (res.success) {
        startTransition(() => {
          router.push("/admin");
          router.refresh();
        });
      } else {
        setError(res.error || "E-mail ou senha incorretos.");
        setLoading(false);
      }
    } catch {
      setError("Erro de conexão. Tente novamente.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-sm">
        <div className="mb-8 flex items-center gap-3">
          <img
            src="/vr-lopes-logo.svg"
            alt="VR Lopes Engenharia"
            width={36}
            height={36}
            className="h-9 w-9 object-contain shrink-0"
          />
          <div>
            <h1 className="font-display text-xl font-semibold tracking-tight text-foreground leading-tight">
              VR Lopes Engenharia
            </h1>
            <p className="text-xs text-muted-foreground">Acesso ao painel interno</p>
          </div>
        </div>

        <div className="rounded-sm border border-border border-t-2 border-t-secondary bg-card p-6 shadow-xs">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className={ADMIN_LABEL_CLASS}>
                E-mail
              </label>
              <input
                type="email"
                id="admin-email"
                name="email"
                placeholder="nome@vrlopes.com.br"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={ADMIN_INPUT_CLASS}
                disabled={loading}
                autoFocus
                required
              />
            </div>

            <div>
              <label htmlFor="admin-password" className={ADMIN_LABEL_CLASS}>
                Senha
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="admin-password"
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={`${ADMIN_INPUT_CLASS} pr-10`}
                  disabled={loading}
                  required
                />
                <button
                  type="button"
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground cursor-pointer"
                  disabled={loading}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error ? (
              <div
                role="alert"
                className="rounded-sm border border-red-200 bg-red-50 px-3 py-2.5 text-xs font-medium text-red-700 leading-relaxed"
              >
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className={`${ADMIN_BUTTON_PRIMARY} w-full py-2.5`}
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Entrando...</span>
                </>
              ) : (
                <>
                  <span>Entrar</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        </div>

        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground"
          >
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Voltar para o site</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
