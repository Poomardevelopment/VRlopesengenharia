import { createHash } from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse, type NextRequest } from "next/server";
import { getCurrentAdmin, requireAdminOwner } from "@/app/admin/actions";
import { getReadyDb } from "@/lib/db";

export const runtime = "nodejs";
export const maxDuration = 60;

const VERCEL_BLOB_API_URL = "https://blob.vercel-storage.com";
const VERCEL_BLOB_API_VERSION = "7";
const VALID_STATUSES = new Set([
  "Pronto para Construir",
  "Concluído",
  "Em Obras",
]);

type SupabaseProjectRow = {
  id: number;
  title?: string | null;
  slug?: string | null;
  categories?: string[] | null;
  style?: string | null;
  location?: string | null;
  terrain_width?: number | null;
  terrain_area?: number | null;
  bedrooms?: number | null;
  suites?: number | null;
  parking_spaces?: number | null;
  floors?: number | null;
  built_area?: number | null;
  description?: string | null;
  features?: string[] | null;
  images?: string[] | null;
  youtube_url?: string | null;
  tour_360_url?: string | null;
  status?: string | null;
  featured_label?: string | null;
  created_at?: string | null;
  updated_at?: string | null;
};

function getSupabaseEnv() {
  const url = process.env.SUPABASE_URL?.trim().replace(/\/+$/, "");
  const key =
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;

  let origin: string;
  try {
    origin = new URL(url).origin;
  } catch {
    return null;
  }

  return { url, key, origin };
}

async function fetchSupabaseProjects(
  url: string,
  key: string,
  range?: { from: number; to: number },
): Promise<{ rows: SupabaseProjectRow[]; total: number | null }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  try {
    const headers: Record<string, string> = {
      apikey: key,
      Authorization: `Bearer ${key}`,
      Prefer: "count=exact",
    };
    if (range) {
      headers.Range = `${range.from}-${range.to}`;
      headers["Range-Unit"] = "items";
    }

    const res = await fetch(`${url}/rest/v1/projects?select=*&order=id.asc`, {
      headers,
      cache: "no-store",
      signal: controller.signal,
    });

    if (res.status === 416) {
      return { rows: [], total: 0 };
    }

    if (!res.ok) {
      const body = await res.text().catch(() => "");
      throw new Error(`Supabase retornou HTTP ${res.status}: ${body.slice(0, 180)}`);
    }

    const contentRange = res.headers.get("content-range") || "";
    const totalMatch = contentRange.match(/\/(\d+)$/);
    const total = totalMatch ? Number(totalMatch[1]) : null;
    const rows = (await res.json()) as SupabaseProjectRow[];
    return { rows: Array.isArray(rows) ? rows : [], total };
  } finally {
    clearTimeout(timeout);
  }
}

function guessExtAndMime(url: string, contentType: string | null): { ext: string; mime: string } {
  const cleanType = (contentType || "").split(";")[0].trim().toLowerCase();
  if (cleanType === "image/png") return { ext: "png", mime: "image/png" };
  if (cleanType === "image/webp") return { ext: "webp", mime: "image/webp" };
  if (cleanType === "image/jpeg" || cleanType === "image/jpg") {
    return { ext: "jpg", mime: "image/jpeg" };
  }

  const lowerUrl = url.toLowerCase().split("?")[0];
  if (lowerUrl.endsWith(".png")) return { ext: "png", mime: "image/png" };
  if (lowerUrl.endsWith(".webp")) return { ext: "webp", mime: "image/webp" };
  return { ext: "jpg", mime: "image/jpeg" };
}

function isSupabaseImageUrl(urlString: string, supabaseOrigin: string): boolean {
  try {
    const parsed = new URL(urlString);
    return parsed.origin === supabaseOrigin || parsed.hostname.endsWith(".supabase.co");
  } catch {
    return false;
  }
}

async function copyImageToVercelBlob(
  sourceUrl: string,
  slug: string,
  index: number,
  blobToken: string,
): Promise<string> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15_000);

  let buffer: Buffer;
  let contentType: string | null;
  try {
    const downloadRes = await fetch(sourceUrl, {
      cache: "no-store",
      signal: controller.signal,
    });
    if (!downloadRes.ok) {
      throw new Error(`Download HTTP ${downloadRes.status}`);
    }
    contentType = downloadRes.headers.get("content-type");
    buffer = Buffer.from(await downloadRes.arrayBuffer());
    if (buffer.length === 0) {
      throw new Error("Imagem vazia");
    }
  } finally {
    clearTimeout(timeout);
  }

  const { ext, mime } = guessExtAndMime(sourceUrl, contentType);
  const urlHash = createHash("sha256").update(sourceUrl).digest("hex").slice(0, 12);
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, "-").slice(0, 80) || "projeto";
  const pathname = `projects/migrated/${safeSlug}/${String(index + 1).padStart(3, "0")}-${urlHash}.${ext}`;

  const uploadRes = await fetch(`${VERCEL_BLOB_API_URL}/${pathname}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${blobToken}`,
      "x-api-version": VERCEL_BLOB_API_VERSION,
      "x-content-type": mime,
      "x-cache-control-max-age": "31536000",
      "x-add-random-suffix": "0",
      "x-allow-overwrite": "1",
    },
    body: new Uint8Array(buffer),
  });

  if (!uploadRes.ok) {
    const errText = await uploadRes.text().catch(() => "");
    throw new Error(`Blob upload HTTP ${uploadRes.status}: ${errText.slice(0, 120)}`);
  }

  const data = (await uploadRes.json()) as { url?: string };
  if (!data.url) throw new Error("Vercel Blob não retornou URL");
  return data.url;
}

async function mapWithConcurrency<T, R>(
  items: T[],
  concurrency: number,
  fn: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results = new Array<R>(items.length);
  let cursor = 0;

  async function worker() {
    while (cursor < items.length) {
      const idx = cursor;
      cursor += 1;
      results[idx] = await fn(items[idx], idx);
    }
  }

  const workers = Array.from(
    { length: Math.min(concurrency, Math.max(1, items.length)) },
    () => worker(),
  );
  await Promise.all(workers);
  return results;
}

export async function GET() {
  const user = await getCurrentAdmin();
  if (!user || user.role !== "owner") {
    return NextResponse.json(
      { success: false, error: "Apenas administradores principais podem migrar dados." },
      { status: 403 },
    );
  }

  const supa = getSupabaseEnv();
  if (!supa) {
    return NextResponse.json({
      success: true,
      configured: false,
      totalInSupabase: 0,
      alreadyInTurso: 0,
    });
  }

  const db = await getReadyDb().catch(() => null);
  if (!db) {
    return NextResponse.json(
      { success: false, error: "Turso ainda não foi configurado." },
      { status: 503 },
    );
  }

  try {
    const [{ total }, tursoCountRes] = await Promise.all([
      fetchSupabaseProjects(supa.url, supa.key, { from: 0, to: 0 }),
      db.execute(`SELECT COUNT(*) AS total FROM projects`),
    ]);

    return NextResponse.json({
      success: true,
      configured: true,
      blobConfigured: Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim()),
      totalInSupabase: total ?? 0,
      alreadyInTurso: Number(tursoCountRes.rows[0]?.total ?? 0),
    });
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      {
        success: false,
        error: `Não foi possível conectar ao Supabase (${msg}). Verifique se o projeto no Supabase está ativo (não pausado).`,
      },
      { status: 502 },
    );
  }
}

export async function POST(request: NextRequest) {
  const owner = await requireAdminOwner();
  if (!owner) {
    return NextResponse.json(
      { success: false, error: "Apenas administradores principais podem migrar dados." },
      { status: 403 },
    );
  }

  const supa = getSupabaseEnv();
  if (!supa) {
    return NextResponse.json(
      { success: false, error: "Variáveis do Supabase não encontradas no servidor." },
      { status: 400 },
    );
  }

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!blobToken) {
    return NextResponse.json(
      {
        success: false,
        error: "BLOB_READ_WRITE_TOKEN não configurado. Ative o Vercel Blob na aba Storage da Vercel primeiro.",
      },
      { status: 503 },
    );
  }

  const db = await getReadyDb().catch(() => null);
  if (!db) {
    return NextResponse.json(
      { success: false, error: "Turso ainda não foi configurado." },
      { status: 503 },
    );
  }

  let offset = 0;
  let limit = 3;
  try {
    const body = (await request.json().catch(() => ({}))) as {
      offset?: unknown;
      limit?: unknown;
    };
    if (Number.isInteger(body.offset) && Number(body.offset) >= 0) {
      offset = Number(body.offset);
    }
    if (Number.isInteger(body.limit) && Number(body.limit) >= 1 && Number(body.limit) <= 10) {
      limit = Number(body.limit);
    }
  } catch {
    // Use defaults.
  }

  let batchRows: SupabaseProjectRow[];
  let total: number;
  try {
    const fetched = await fetchSupabaseProjects(supa.url, supa.key, {
      from: offset,
      to: offset + limit - 1,
    });
    batchRows = fetched.rows;
    total = fetched.total ?? offset + batchRows.length;
  } catch (error) {
    const msg = error instanceof Error ? error.message : String(error);
    return NextResponse.json(
      {
        success: false,
        error: `Falha ao ler projetos do Supabase: ${msg}`,
      },
      { status: 502 },
    );
  }

  let migrated = 0;
  let skipped = 0;
  let imagesCopied = 0;
  const warnings: string[] = [];

  for (const row of batchRows) {
    const slug = String(row.slug || "").trim();
    const title = String(row.title || "").trim();
    if (!slug || !title) {
      skipped += 1;
      continue;
    }

    // Check if already migrated in Turso with non-Supabase images.
    const existing = await db.execute({
      sql: `SELECT images FROM projects WHERE slug = ? LIMIT 1`,
      args: [slug],
    });
    if (existing.rows[0]) {
      try {
        const existingImgs = JSON.parse(String(existing.rows[0].images || "[]"));
        const hasSupaImg =
          Array.isArray(existingImgs) &&
          existingImgs.some(
            (img) => typeof img === "string" && isSupabaseImageUrl(img, supa.origin),
          );
        if (Array.isArray(existingImgs) && existingImgs.length > 0 && !hasSupaImg) {
          skipped += 1;
          continue;
        }
      } catch {
        // Proceed with upsert.
      }
    }

    const rawImages = Array.isArray(row.images)
      ? row.images.map((item) => String(item).trim()).filter(Boolean)
      : [];

    const migratedImages = await mapWithConcurrency(
      rawImages,
      4,
      async (imgUrl, index) => {
        if (!isSupabaseImageUrl(imgUrl, supa.origin)) {
          return imgUrl;
        }
        try {
          const blobUrl = await copyImageToVercelBlob(imgUrl, slug, index, blobToken);
          imagesCopied += 1;
          return blobUrl;
        } catch (err) {
          const reason = err instanceof Error ? err.message : "erro";
          warnings.push(`${title}: foto ${index + 1} falhou (${reason})`);
          return imgUrl;
        }
      },
    );

    const status =
      row.status && VALID_STATUSES.has(row.status)
        ? row.status
        : "Concluído";
    const nowIso = new Date().toISOString();

    await db.execute({
      sql: `INSERT INTO projects (
              title, slug, categories, style, location,
              terrain_width, terrain_area, bedrooms, suites,
              parking_spaces, floors, built_area, description,
              features, images, youtube_url, tour_360_url,
              status, featured_label, created_at, updated_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(slug) DO UPDATE SET
              title = excluded.title,
              categories = excluded.categories,
              style = excluded.style,
              location = excluded.location,
              terrain_width = excluded.terrain_width,
              terrain_area = excluded.terrain_area,
              bedrooms = excluded.bedrooms,
              suites = excluded.suites,
              parking_spaces = excluded.parking_spaces,
              floors = excluded.floors,
              built_area = excluded.built_area,
              description = excluded.description,
              features = excluded.features,
              images = excluded.images,
              youtube_url = excluded.youtube_url,
              tour_360_url = excluded.tour_360_url,
              status = excluded.status,
              featured_label = excluded.featured_label,
              updated_at = excluded.updated_at`,
      args: [
        title,
        slug,
        JSON.stringify(Array.isArray(row.categories) ? row.categories : ["Residencial"]),
        String(row.style || "Residencial"),
        String(row.location || "Manaus – AM"),
        Number(row.terrain_width ?? 0),
        Number(row.terrain_area ?? 0),
        Number(row.bedrooms ?? 0),
        Number(row.suites ?? 0),
        Number(row.parking_spaces ?? 0),
        Number(row.floors ?? 1),
        Number(row.built_area ?? 0),
        String(row.description || title),
        JSON.stringify(Array.isArray(row.features) ? row.features : []),
        JSON.stringify(migratedImages),
        row.youtube_url ? String(row.youtube_url) : null,
        row.tour_360_url ? String(row.tour_360_url) : null,
        status,
        row.featured_label ? String(row.featured_label) : null,
        row.created_at ? String(row.created_at) : nowIso,
        row.updated_at ? String(row.updated_at) : nowIso,
      ],
    });

    migrated += 1;
  }

  const nextOffset = offset + batchRows.length;
  const done = batchRows.length === 0 || nextOffset >= total;

  if (migrated > 0 || done) {
    revalidatePath("/");
    revalidatePath("/projetos");
    revalidatePath("/projetos/[slug]", "page");
    revalidatePath("/admin");
  }

  return NextResponse.json({
    success: true,
    done,
    total,
    nextOffset,
    migrated,
    skipped,
    imagesCopied,
    warnings,
  });
}
