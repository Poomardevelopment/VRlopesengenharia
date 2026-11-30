"use client";

import { useMemo } from "react";
import { ArrowRight, RefreshCw } from "lucide-react";
import { PROJECT_STATUSES, type Project, type ProjectStatus } from "@/data/project";
import type { AdminContactMessage } from "../contact-admin-actions";
import type { SiteTrackingSummary } from "../metrics-actions";
import {
  ADMIN_BUTTON_SECONDARY,
  AdminSectionHeader,
  MetricCell,
  formatAreaM2,
  formatNumberPtBr,
} from "./admin-primitives";

interface MetricsPanelProps {
  projects: Project[];
  contacts: AdminContactMessage[];
  tracking: SiteTrackingSummary | null;
  refreshing: boolean;
  onRefresh: () => Promise<void>;
  onOpenProjectsFiltered: (filter: { status?: ProjectStatus }) => void;
  onOpenContacts: () => void;
}

function monthKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function monthShortLabel(date: Date): string {
  const raw = date.toLocaleDateString("pt-BR", { month: "short" }).replace(".", "");
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

export function MetricsPanel({
  projects,
  contacts,
  tracking,
  refreshing,
  onRefresh,
  onOpenProjectsFiltered,
  onOpenContacts,
}: MetricsPanelProps) {
  const analytics = useMemo(() => {
    const now = Date.now();
    const dayMs = 24 * 60 * 60 * 1000;
    const last30Threshold = now - 30 * dayMs;
    const prev30Threshold = now - 60 * dayMs;

    let contactsLast30 = 0;
    let contactsPrev30 = 0;
    let answeredContacts = 0;

    const areaCountMap = new Map<string, number>();

    for (const contact of contacts) {
      if (contact.status === "respondido" || contact.status === "arquivado") {
        answeredContacts += 1;
      }

      const areaName = contact.area.trim();
      if (areaName) {
        areaCountMap.set(areaName, (areaCountMap.get(areaName) ?? 0) + 1);
      }

      const ts = Date.parse(contact.createdAt);
      if (Number.isFinite(ts)) {
        if (ts >= last30Threshold) contactsLast30 += 1;
        else if (ts >= prev30Threshold) contactsPrev30 += 1;
      }
    }

    const responseRate =
      contacts.length > 0 ? Math.round((answeredContacts / contacts.length) * 100) : 0;

    const months: Array<{ key: string; label: string; count: number }> = [];
    const base = new Date();
    base.setDate(1);
    for (let i = 5; i >= 0; i -= 1) {
      const d = new Date(base.getFullYear(), base.getMonth() - i, 1);
      months.push({ key: monthKey(d), label: monthShortLabel(d), count: 0 });
    }
    const monthIndex = new Map(months.map((m, idx) => [m.key, idx]));
    for (const contact of contacts) {
      const parsed = new Date(contact.createdAt);
      if (Number.isNaN(parsed.getTime())) continue;
      const idx = monthIndex.get(monthKey(parsed));
      if (idx !== undefined) months[idx].count += 1;
    }

    const demandByArea = Array.from(areaCountMap.entries())
      .map(([area, count]) => ({
        area,
        count,
        pct: contacts.length > 0 ? Math.round((count / contacts.length) * 100) : 0,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const totalBuiltArea = projects.reduce(
      (sum, p) => sum + (Number.isFinite(p.area) ? p.area : 0),
      0,
    );
    const totalTerrainArea = projects.reduce(
      (sum, p) => sum + (Number.isFinite(p.terrainArea) ? p.terrainArea : 0),
      0,
    );

    const areaByStatus = PROJECT_STATUSES.map((status) => {
      const matching = projects.filter((p) => p.status === status);
      const area = matching.reduce(
        (sum, p) => sum + (Number.isFinite(p.area) ? p.area : 0),
        0,
      );
      return { status, count: matching.length, area };
    });

    const locationMap = new Map<string, number>();
    let totalPhotos = 0;
    let completeCatalog = 0;
    let withYoutube = 0;
    let withTour360 = 0;

    for (const project of projects) {
      totalPhotos += project.images.length;
      if (project.youtubeUrl?.trim()) withYoutube += 1;
      if (project.tour360Url?.trim()) withTour360 += 1;
      if (
        project.images.length >= 3 &&
        project.area > 0 &&
        project.description.trim().length >= 60
      ) {
        completeCatalog += 1;
      }

      const city = project.location.trim();
      if (city) {
        locationMap.set(city, (locationMap.get(city) ?? 0) + 1);
      }
    }

    const topLocations = Array.from(locationMap.entries())
      .map(([location, count]) => ({ location, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);

    const catalogCompletenessPct =
      projects.length > 0 ? Math.round((completeCatalog / projects.length) * 100) : 0;

    const avgPhotos =
      projects.length > 0 ? Math.round((totalPhotos / projects.length) * 10) / 10 : 0;

    return {
      contactsLast30,
      contactsPrev30,
      answeredContacts,
      responseRate,
      months,
      demandByArea,
      totalBuiltArea,
      totalTerrainArea,
      areaByStatus,
      topLocations,
      totalPhotos,
      avgPhotos,
      completeCatalog,
      catalogCompletenessPct,
      withYoutube,
      withTour360,
    };
  }, [projects, contacts]);

  const maxMonthCount = Math.max(1, ...analytics.months.map((m) => m.count));
  const maxAreaDemand = Math.max(1, ...analytics.demandByArea.map((a) => a.count));
  const maxStatusArea = Math.max(1, ...analytics.areaByStatus.map((s) => s.area));
  const maxLocationCount = Math.max(1, ...analytics.topLocations.map((l) => l.count));

  const last30Detail =
    analytics.contactsPrev30 > 0
      ? `${analytics.contactsPrev30} nos 30 dias anteriores`
      : `${formatNumberPtBr(contacts.length)} no total`;

  const channelItems = tracking
    ? [
        {
          label: "Google Analytics (visitas do site)",
          active: tracking.gaConfigured,
        },
        {
          label: "Meta Pixel (campanhas e anúncios)",
          active: tracking.metaPixelConfigured,
        },
        {
          label: "Google Search Console (buscas no Google)",
          active: tracking.searchConsoleConfigured,
        },
        {
          label: "Envio direto de fotos das obras",
          active: tracking.photoUploadConfigured,
        },
      ]
    : [];

  return (
    <div className="space-y-6">
      <AdminSectionHeader
        title="Métricas"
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

      <section
        aria-label="Indicadores principais do negócio"
        className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-border bg-border lg:grid-cols-4"
      >
        <MetricCell
          label="Área construída total"
          value={formatAreaM2(analytics.totalBuiltArea)}
          detail={
            analytics.totalTerrainArea > 0
              ? `${formatAreaM2(analytics.totalTerrainArea)} em terrenos`
              : undefined
          }
        />
        <MetricCell
          label="Contatos nos últimos 30 dias"
          value={formatNumberPtBr(analytics.contactsLast30)}
          detail={last30Detail}
          emphasis={analytics.contactsLast30 > 0 ? "accent" : "default"}
        />
        <MetricCell
          label="Contatos atendidos"
          value={`${analytics.responseRate}%`}
          detail={`${analytics.answeredContacts} de ${contacts.length}`}
          emphasis={analytics.responseRate >= 80 ? "positive" : "default"}
        />
        <MetricCell
          label="Obras com cadastro completo"
          value={`${analytics.catalogCompletenessPct}%`}
          detail={`${analytics.completeCatalog} de ${projects.length} obras`}
          emphasis={
            projects.length > 0 && analytics.catalogCompletenessPct >= 80
              ? "positive"
              : "default"
          }
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-sm border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
            <h2 className="font-display text-base font-semibold text-foreground">
              Contatos recebidos por mês
            </h2>
            <button
              type="button"
              onClick={onOpenContacts}
              className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors duration-150 ease-out cursor-pointer"
            >
              <span>Ver contatos</span>
              <ArrowRight size={13} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-6 items-end gap-3 h-44">
            {analytics.months.map((month) => {
              const heightPct =
                month.count > 0
                  ? Math.max(12, Math.round((month.count / maxMonthCount) * 100))
                  : 4;
              return (
                <div
                  key={month.key}
                  className="flex h-full flex-col items-center justify-end gap-2"
                >
                  <span className="text-xs font-medium tabular-nums text-foreground">
                    {month.count}
                  </span>
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className={`w-full rounded-t-sm ${
                        month.count > 0 ? "bg-secondary" : "bg-muted"
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{month.label}</span>
                </div>
              );
            })}
          </div>
        </section>

        <section className="rounded-sm border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
            <h2 className="font-display text-base font-semibold text-foreground">
              Serviços mais procurados
            </h2>
            <span className="text-xs tabular-nums text-muted-foreground">
              {contacts.length} pedido(s)
            </span>
          </div>

          {analytics.demandByArea.length === 0 ? (
            <p className="mt-6 text-sm text-muted-foreground">
              Os serviços mais buscados aparecem conforme chegam pedidos pelo formulário.
            </p>
          ) : (
            <div className="mt-4 space-y-3.5">
              {analytics.demandByArea.map((row) => (
                <div key={row.area}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="truncate font-medium text-foreground">
                      {row.area}
                    </span>
                    <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                      <strong className="font-semibold text-foreground">
                        {row.count}
                      </strong>{" "}
                      ({row.pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-sm bg-muted">
                    <div
                      className="h-full bg-primary"
                      style={{
                        width: `${Math.round((row.count / maxAreaDemand) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-sm border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
            <h2 className="font-display text-base font-semibold text-foreground">
              Área construída por fase
            </h2>
          </div>

          <div className="mt-4 space-y-4">
            {analytics.areaByStatus.map((row) => (
              <button
                key={row.status}
                type="button"
                onClick={() => onOpenProjectsFiltered({ status: row.status })}
                className="block w-full text-left group cursor-pointer"
              >
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-medium text-foreground group-hover:text-primary transition-colors duration-150 ease-out">
                    {row.status}
                  </span>
                  <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                    <strong className="font-semibold text-foreground">
                      {formatAreaM2(row.area)}
                    </strong>{" "}
                    ({row.count} obra{row.count === 1 ? "" : "s"})
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-sm bg-muted">
                  <div
                    className="h-full bg-secondary"
                    style={{
                      width:
                        row.area > 0
                          ? `${Math.max(4, Math.round((row.area / maxStatusArea) * 100))}%`
                          : "0%",
                    }}
                  />
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="rounded-sm border border-border bg-card p-5">
          <div className="flex items-center justify-between gap-2 border-b border-border pb-4">
            <h2 className="font-display text-base font-semibold text-foreground">
              Obras por localização
            </h2>
          </div>

          {analytics.topLocations.length === 0 ? (
            <p className="mt-6 text-sm text-muted-foreground">
              Nenhuma localização registrada nas obras.
            </p>
          ) : (
            <div className="mt-4 space-y-3.5">
              {analytics.topLocations.map((row) => (
                <div key={row.location}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="truncate font-medium text-foreground">
                      {row.location}
                    </span>
                    <span className="shrink-0 text-xs font-semibold tabular-nums text-foreground">
                      {row.count}
                    </span>
                  </div>
                  <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-sm bg-muted">
                    <div
                      className="h-full bg-secondary"
                      style={{
                        width: `${Math.round((row.count / maxLocationCount) * 100)}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-sm border border-border bg-card overflow-hidden">
          <div className="border-b border-border px-5 py-3.5">
            <h2 className="font-display text-base font-semibold text-foreground">
              Apresentação do portfólio
            </h2>
          </div>
          <dl className="divide-y divide-border text-sm">
            <div className="flex items-center justify-between px-5 py-3">
              <dt className="text-muted-foreground">Total de fotos publicadas</dt>
              <dd className="font-medium tabular-nums text-foreground">
                {formatNumberPtBr(analytics.totalPhotos)}
              </dd>
            </div>
            <div className="flex items-center justify-between px-5 py-3">
              <dt className="text-muted-foreground">Média de fotos por obra</dt>
              <dd className="font-medium tabular-nums text-foreground">
                {analytics.avgPhotos}
              </dd>
            </div>
            <div className="flex items-center justify-between px-5 py-3">
              <dt className="text-muted-foreground">Obras com vídeo no YouTube</dt>
              <dd className="font-medium tabular-nums text-foreground">
                {analytics.withYoutube} de {projects.length}
              </dd>
            </div>
            <div className="flex items-center justify-between px-5 py-3">
              <dt className="text-muted-foreground">Obras com Tour 360</dt>
              <dd className="font-medium tabular-nums text-foreground">
                {analytics.withTour360} de {projects.length}
              </dd>
            </div>
          </dl>
        </section>

        {channelItems.length > 0 ? (
          <section className="rounded-sm border border-border bg-card overflow-hidden">
            <div className="border-b border-border px-5 py-3.5">
              <h2 className="font-display text-base font-semibold text-foreground">
                Canais conectados ao site
              </h2>
            </div>
            <ul className="divide-y divide-border text-sm">
              {channelItems.map((item) => (
                <li
                  key={item.label}
                  className="flex items-center justify-between gap-4 px-5 py-3"
                >
                  <span className="text-foreground">{item.label}</span>
                  <span
                    className={`shrink-0 rounded-sm border px-2 py-0.5 text-xs font-medium ${
                      item.active
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                        : "border-border bg-muted text-muted-foreground"
                    }`}
                  >
                    {item.active ? "Ativo" : "Não ativado"}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}
