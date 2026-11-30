"use client";

import { useState } from "react";
import { Database, Loader2, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { toast } from "sonner";

interface SupabaseMigrationBannerProps {
  onComplete: () => Promise<void> | void;
}

type MigrationProgress = {
  processed: number;
  total: number;
  migrated: number;
  skipped: number;
  imagesCopied: number;
  warnings: string[];
};

export function SupabaseMigrationBanner({ onComplete }: SupabaseMigrationBannerProps) {
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<MigrationProgress | null>(null);

  const handleMigrate = async () => {
    setRunning(true);
    setDone(false);
    setError(null);
    setProgress(null);

    try {
      const checkRes = await fetch("/api/admin/migrate-supabase", {
        method: "GET",
        cache: "no-store",
      });
      const checkData = await checkRes.json();

      if (!checkRes.ok || !checkData.success) {
        const msg = checkData.error || "Não foi possível consultar o Supabase.";
        setError(msg);
        toast.error(msg);
        setRunning(false);
        return;
      }

      if (!checkData.blobConfigured) {
        const msg =
          "Ative o Vercel Blob (BLOB_READ_WRITE_TOKEN) na aba Storage da Vercel antes de migrar as fotos.";
        setError(msg);
        toast.error(msg);
        setRunning(false);
        return;
      }

      const total = Number(checkData.totalInSupabase ?? 0);
      if (total === 0) {
        setDone(true);
        toast.info("Nenhum projeto encontrado na tabela antiga do Supabase.");
        setRunning(false);
        return;
      }

      let offset = 0;
      let totalMigrated = 0;
      let totalSkipped = 0;
      let totalImagesCopied = 0;
      const allWarnings: string[] = [];

      setProgress({
        processed: 0,
        total,
        migrated: 0,
        skipped: 0,
        imagesCopied: 0,
        warnings: [],
      });

      while (offset < total) {
        const batchRes = await fetch("/api/admin/migrate-supabase", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ offset, limit: 3 }),
        });

        const batchData = await batchRes.json();
        if (!batchRes.ok || !batchData.success) {
          const msg = batchData.error || "Falha durante a migração.";
          setError(msg);
          toast.error(msg);
          setRunning(false);
          return;
        }

        totalMigrated += Number(batchData.migrated ?? 0);
        totalSkipped += Number(batchData.skipped ?? 0);
        totalImagesCopied += Number(batchData.imagesCopied ?? 0);
        if (Array.isArray(batchData.warnings)) {
          allWarnings.push(...batchData.warnings);
        }

        const nextOffset = Number(batchData.nextOffset ?? offset + 3);
        const batchTotal = Number(batchData.total ?? total);
        offset = nextOffset;

        setProgress({
          processed: Math.min(offset, batchTotal),
          total: batchTotal,
          migrated: totalMigrated,
          skipped: totalSkipped,
          imagesCopied: totalImagesCopied,
          warnings: allWarnings,
        });

        if (batchData.done) break;
      }

      setDone(true);
      setRunning(false);
      toast.success(
        `Migração concluída: ${totalMigrated} projeto(s) importado(s) e ${totalImagesCopied} foto(s) copiada(s) para o Vercel Blob.`,
      );
      await onComplete();
    } catch {
      const msg = "Erro de conexão durante a migração. Você pode clicar novamente para retomar de onde parou.";
      setError(msg);
      toast.error(msg);
      setRunning(false);
    }
  };

  const percent =
    progress && progress.total > 0
      ? Math.min(100, Math.round((progress.processed / progress.total) * 100))
      : 0;

  return (
    <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/70 p-5 sm:p-6 shadow-xs space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/10 border border-indigo-600/20 text-indigo-700 flex items-center justify-center shrink-0 mt-0.5">
            <Database size={20} />
          </div>
          <div>
            <h3 className="font-display font-bold text-slate-900 text-base">
              Importar projetos antigos do Supabase
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-relaxed">
              Detectamos as credenciais antigas do Supabase na Vercel. Clique abaixo para trazer todos os projetos e copiar as fotos para o Vercel Blob + Turso. Depois de concluído, você já pode apagar as variáveis do Supabase na Vercel.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleMigrate}
          disabled={running}
          className="inline-flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm shadow-xs transition-colors cursor-pointer disabled:opacity-60 shrink-0"
        >
          {running ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Migrando ({percent}%)...</span>
            </>
          ) : (
            <>
              <span>{done ? "Verificar novamente" : "Migrar projetos agora"}</span>
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>

      {progress && (
        <div className="space-y-2 pt-1">
          <div className="w-full h-2.5 rounded-full bg-indigo-200/70 overflow-hidden">
            <div
              className="h-full bg-indigo-600 transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 font-medium">
            <span>
              Processados: <strong>{progress.processed}</strong> de <strong>{progress.total}</strong> projetos
            </span>
            <span>
              Importados: <strong>{progress.migrated}</strong> · Já existentes: <strong>{progress.skipped}</strong> · Fotos copiadas: <strong>{progress.imagesCopied}</strong>
            </span>
          </div>
        </div>
      )}

      {done && !error && (
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
          <CheckCircle2 size={16} className="shrink-0" />
          <span>
            Migração finalizada! Confira os projetos abaixo e, quando estiver tudo certo, remova SUPABASE_URL e SUPABASE_SECRET_KEY da Vercel.
          </span>
        </div>
      )}

      {error && (
        <div className="flex items-start gap-2 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
          <AlertTriangle size={16} className="shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {progress && progress.warnings.length > 0 && (
        <details className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3.5 py-2.5">
          <summary className="cursor-pointer font-semibold">
            {progress.warnings.length} aviso(s) em fotos individuais (clique para ver)
          </summary>
          <ul className="mt-2 list-disc pl-5 space-y-1">
            {progress.warnings.slice(0, 20).map((w, idx) => (
              <li key={idx}>{w}</li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}
