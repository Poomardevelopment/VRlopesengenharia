import "server-only";

import type { Project, ProjectInput, ProjectStatus } from "@/data/project";
import { type DbRow, getReadyDb } from "@/lib/db";
import { deleteUnusedProjectImages } from "@/lib/project-images";

function parseJsonStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.map((item) => String(item)).filter(Boolean);
  }
  if (typeof value !== "string" || !value.trim()) return [];
  try {
    const parsed = JSON.parse(value);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => String(item)).filter(Boolean);
  } catch {
    return [];
  }
}

function fromRow(row: DbRow): Project {
  return {
    id: Number(row.id),
    title: String(row.title ?? ""),
    slug: String(row.slug ?? ""),
    category: parseJsonStringArray(row.categories),
    style: String(row.style ?? ""),
    location: String(row.location ?? ""),
    terrainWidth: Number(row.terrain_width ?? 0),
    terrainArea: Number(row.terrain_area ?? 0),
    quartos: Number(row.bedrooms ?? 0),
    suites: Number(row.suites ?? 0),
    garagem: Number(row.parking_spaces ?? 0),
    pavimentos: Number(row.floors ?? 1),
    area: Number(row.built_area ?? 0),
    description: String(row.description ?? ""),
    features: parseJsonStringArray(row.features),
    images: parseJsonStringArray(row.images),
    youtubeUrl: row.youtube_url ? String(row.youtube_url) : "",
    tour360Url: row.tour_360_url ? String(row.tour_360_url) : "",
    status: String(row.status ?? "Pronto para Construir") as ProjectStatus,
    tagDestaque: row.featured_label ? String(row.featured_label) : "",
    createdAt: row.created_at ? String(row.created_at) : undefined,
    updatedAt: row.updated_at ? String(row.updated_at) : undefined,
  };
}

function isUniqueConstraintError(error: unknown): boolean {
  const message = error instanceof Error ? error.message : String(error ?? "");
  return /UNIQUE constraint failed|SQLITE_CONSTRAINT_UNIQUE/i.test(message);
}

export async function readProjects(): Promise<Project[] | null> {
  const db = await getReadyDb();
  if (!db) return null;

  try {
    const result = await db.execute(
      `SELECT * FROM projects ORDER BY id ASC`,
    );
    return result.rows.map(fromRow);
  } catch (error) {
    console.error("Falha ao carregar projetos:", error);
    throw new Error("Não foi possível carregar os projetos.");
  }
}

export async function readRecentProjects(limit = 3): Promise<Project[] | null> {
  const db = await getReadyDb();
  if (!db) return null;

  try {
    const result = await db.execute({
      sql: `SELECT * FROM projects ORDER BY id DESC LIMIT ?`,
      args: [limit],
    });
    return result.rows.map(fromRow);
  } catch (error) {
    console.error("Falha ao carregar projetos recentes:", error);
    throw new Error("Não foi possível carregar os projetos.");
  }
}

export async function readProjectBySlug(slug: string): Promise<Project | null> {
  const db = await getReadyDb();
  if (!db) return null;

  try {
    const result = await db.execute({
      sql: `SELECT * FROM projects WHERE slug = ? LIMIT 1`,
      args: [slug],
    });
    const row = result.rows[0];
    return row ? fromRow(row) : null;
  } catch (error) {
    console.error("Falha ao carregar projeto por slug:", error);
    throw new Error("Não foi possível carregar o projeto.");
  }
}

export async function readProjectSitemapEntries(): Promise<
  Array<{ slug: string; updatedAt: string | null }> | null
> {
  const db = await getReadyDb();
  if (!db) return null;

  try {
    const result = await db.execute(
      `SELECT slug, updated_at FROM projects ORDER BY id DESC`,
    );
    return result.rows.map((row) => ({
      slug: String(row.slug ?? ""),
      updatedAt: row.updated_at ? String(row.updated_at) : null,
    }));
  } catch (error) {
    console.error("Falha ao carregar slugs de projetos:", error);
    throw new Error("Não foi possível carregar os projetos.");
  }
}

export async function insertProject(project: ProjectInput): Promise<Project> {
  const db = await getReadyDb();
  if (!db) throw new Error("DATABASE_NOT_CONFIGURED");

  const nowIso = new Date().toISOString();

  try {
    const result = await db.execute({
      sql: `INSERT INTO projects (
              title, slug, categories, style, location,
              terrain_width, terrain_area, bedrooms, suites,
              parking_spaces, floors, built_area, description,
              features, images, youtube_url, tour_360_url,
              status, featured_label, created_at, updated_at
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            RETURNING *`,
      args: [
        project.title,
        project.slug,
        JSON.stringify(project.category),
        project.style,
        project.location,
        project.terrainWidth,
        project.terrainArea,
        project.quartos,
        project.suites,
        project.garagem,
        project.pavimentos,
        project.area,
        project.description,
        JSON.stringify(project.features),
        JSON.stringify(project.images),
        project.youtubeUrl?.trim() || null,
        project.tour360Url?.trim() || null,
        project.status,
        project.tagDestaque || null,
        nowIso,
        nowIso,
      ],
    });

    const row = result.rows[0];
    if (!row) throw new Error("PROJECT_CREATE_FAILED");
    return fromRow(row);
  } catch (error) {
    if (isUniqueConstraintError(error)) throw new Error("DUPLICATE_SLUG");
    console.error("Falha ao criar projeto:", error);
    throw new Error("PROJECT_CREATE_FAILED");
  }
}

export async function replaceProject(id: number, project: ProjectInput): Promise<Project> {
  const db = await getReadyDb();
  if (!db) throw new Error("DATABASE_NOT_CONFIGURED");

  const existing = await db.execute({
    sql: `SELECT images FROM projects WHERE id = ? LIMIT 1`,
    args: [id],
  });
  const previousImages = existing.rows[0]
    ? parseJsonStringArray(existing.rows[0].images)
    : [];

  const nowIso = new Date().toISOString();

  try {
    const result = await db.execute({
      sql: `UPDATE projects SET
              title = ?,
              slug = ?,
              categories = ?,
              style = ?,
              location = ?,
              terrain_width = ?,
              terrain_area = ?,
              bedrooms = ?,
              suites = ?,
              parking_spaces = ?,
              floors = ?,
              built_area = ?,
              description = ?,
              features = ?,
              images = ?,
              youtube_url = ?,
              tour_360_url = ?,
              status = ?,
              featured_label = ?,
              updated_at = ?
            WHERE id = ?
            RETURNING *`,
      args: [
        project.title,
        project.slug,
        JSON.stringify(project.category),
        project.style,
        project.location,
        project.terrainWidth,
        project.terrainArea,
        project.quartos,
        project.suites,
        project.garagem,
        project.pavimentos,
        project.area,
        project.description,
        JSON.stringify(project.features),
        JSON.stringify(project.images),
        project.youtubeUrl?.trim() || null,
        project.tour360Url?.trim() || null,
        project.status,
        project.tagDestaque || null,
        nowIso,
        id,
      ],
    });

    const row = result.rows[0];
    if (!row) throw new Error("PROJECT_NOT_FOUND");

    const updated = fromRow(row);
    const nextImages = new Set(updated.images);
    const removedImages = previousImages.filter((url) => !nextImages.has(url));
    if (removedImages.length > 0) {
      await deleteUnusedProjectImages(removedImages);
    }

    return updated;
  } catch (error) {
    if (error instanceof Error && error.message === "PROJECT_NOT_FOUND") throw error;
    if (isUniqueConstraintError(error)) throw new Error("DUPLICATE_SLUG");
    console.error("Falha ao atualizar projeto:", error);
    throw new Error("PROJECT_UPDATE_FAILED");
  }
}

export async function removeProject(id: number): Promise<void> {
  const db = await getReadyDb();
  if (!db) throw new Error("DATABASE_NOT_CONFIGURED");

  const result = await db.execute({
    sql: `DELETE FROM projects WHERE id = ? RETURNING images`,
    args: [id],
  });

  if (result.rows.length === 0) {
    throw new Error("PROJECT_NOT_FOUND");
  }

  const deletedImages = result.rows.flatMap((row) => parseJsonStringArray(row.images));
  if (deletedImages.length > 0) {
    await deleteUnusedProjectImages(deletedImages);
  }
}

export async function updateProjectStatusRow(
  id: number,
  status: ProjectStatus,
): Promise<Project> {
  const db = await getReadyDb();
  if (!db) throw new Error("DATABASE_NOT_CONFIGURED");

  const result = await db.execute({
    sql: `UPDATE projects SET status = ?, updated_at = ? WHERE id = ? RETURNING *`,
    args: [status, new Date().toISOString(), id],
  });

  const row = result.rows[0];
  if (!row) throw new Error("PROJECT_NOT_FOUND");
  return fromRow(row);
}

export async function readProjectById(id: number): Promise<Project | null> {
  const db = await getReadyDb();
  if (!db) throw new Error("DATABASE_NOT_CONFIGURED");

  const result = await db.execute({
    sql: `SELECT * FROM projects WHERE id = ? LIMIT 1`,
    args: [id],
  });
  const row = result.rows[0];
  return row ? fromRow(row) : null;
}
