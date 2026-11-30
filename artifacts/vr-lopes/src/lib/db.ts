import "server-only";

export type DbValue = string | number | boolean | null | undefined;
export type DbRow = Record<string, string | number | null>;

export type DbQueryResult = {
  rows: DbRow[];
  rowsAffected: number;
  lastInsertRowid: number | null;
};

type SqlInput = string | { sql: string; args?: DbValue[] };

type HranaArg =
  | { type: "null" }
  | { type: "integer"; value: string }
  | { type: "float"; value: number }
  | { type: "text"; value: string };

type HranaCell =
  | { type: "null" }
  | { type: "integer"; value: string }
  | { type: "float"; value: number | string }
  | { type: "text"; value: string }
  | { type: "blob"; base64: string };

type HranaStmt = {
  sql: string;
  args?: HranaArg[];
};

type HranaRequest =
  | { type: "execute"; stmt: HranaStmt }
  | { type: "close" };

type HranaExecuteResponse = {
  cols: Array<{ name: string | null }>;
  rows: HranaCell[][];
  affected_row_count?: number;
  last_insert_rowid?: string | null;
};

type HranaPipelineResponse = {
  baton: string | null;
  base_url: string | null;
  results: Array<
    | {
        type: "ok";
        response:
          | { type: "execute"; result: HranaExecuteResponse }
          | { type: "close" };
      }
    | {
        type: "error";
        error: { message: string; code?: string };
      }
  >;
};

export interface DbTransaction {
  execute(input: SqlInput): Promise<DbQueryResult>;
  commit(): Promise<void>;
  close(): Promise<void>;
}

export interface DbClient {
  execute(input: SqlInput): Promise<DbQueryResult>;
  batch(inputs: SqlInput[], mode?: "write" | "read"): Promise<DbQueryResult[]>;
  transaction(mode?: "write" | "read"): Promise<DbTransaction>;
}

const SCHEMA_STATEMENTS: readonly string[] = [
  `CREATE TABLE IF NOT EXISTS site_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    categories TEXT NOT NULL DEFAULT '[]',
    style TEXT NOT NULL,
    location TEXT NOT NULL,
    terrain_width REAL NOT NULL DEFAULT 0,
    terrain_area REAL NOT NULL DEFAULT 0,
    bedrooms INTEGER NOT NULL DEFAULT 0,
    suites INTEGER NOT NULL DEFAULT 0,
    parking_spaces INTEGER NOT NULL DEFAULT 0,
    floors INTEGER NOT NULL DEFAULT 1,
    built_area REAL NOT NULL DEFAULT 0,
    description TEXT NOT NULL,
    features TEXT NOT NULL DEFAULT '[]',
    images TEXT NOT NULL DEFAULT '[]',
    youtube_url TEXT,
    tour_360_url TEXT,
    status TEXT NOT NULL,
    featured_label TEXT,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  )`,
  `CREATE INDEX IF NOT EXISTS projects_slug_idx ON projects (slug)`,
  `CREATE TABLE IF NOT EXISTS contact_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    company TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    area TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'novo',
    consent_at TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
  )`,
  `CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'member' CHECK (role IN ('owner', 'member')),
    active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    last_login_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS admin_users_email_idx ON admin_users (email COLLATE NOCASE)`,
  `CREATE TABLE IF NOT EXISTS admin_sessions (
    session_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES admin_users(id) ON DELETE CASCADE,
    created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
    expires_at TEXT NOT NULL,
    last_seen_at TEXT,
    revoked_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS admin_sessions_expires_at_idx ON admin_sessions (expires_at)`,
  `CREATE INDEX IF NOT EXISTS admin_sessions_user_id_idx ON admin_sessions (user_id)`,
  `CREATE TABLE IF NOT EXISTS security_rate_limits (
    scope TEXT NOT NULL,
    key_hash TEXT NOT NULL,
    attempts INTEGER NOT NULL DEFAULT 0,
    first_attempt_at TEXT NOT NULL,
    blocked_until TEXT,
    updated_at TEXT NOT NULL,
    PRIMARY KEY (scope, key_hash)
  )`,
];

function normalizeTursoHttpUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const converted = trimmed.startsWith("libsql://")
    ? `https://${trimmed.slice("libsql://".length)}`
    : trimmed;

  try {
    const parsed = new URL(converted);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    return converted.replace(/\/+$/, "");
  } catch {
    return null;
  }
}

function encodeArg(value: DbValue): HranaArg {
  if (value === null || value === undefined) return { type: "null" };
  if (typeof value === "boolean") return { type: "integer", value: value ? "1" : "0" };
  if (typeof value === "number") {
    if (!Number.isFinite(value)) return { type: "null" };
    if (Number.isInteger(value)) return { type: "integer", value: String(value) };
    return { type: "float", value };
  }
  return { type: "text", value: String(value) };
}

function decodeCell(cell: HranaCell | undefined): string | number | null {
  if (!cell || cell.type === "null") return null;
  if (cell.type === "integer") return Number(cell.value);
  if (cell.type === "float") return Number(cell.value);
  if (cell.type === "text") return cell.value;
  if (cell.type === "blob") return cell.base64;
  return null;
}

function toStmt(input: SqlInput): HranaStmt {
  if (typeof input === "string") return { sql: input };
  return {
    sql: input.sql,
    ...(input.args && input.args.length > 0
      ? { args: input.args.map(encodeArg) }
      : {}),
  };
}

function decodeExecuteResult(res: HranaExecuteResponse): DbQueryResult {
  const colNames = res.cols.map((col, idx) => col.name ?? `col_${idx}`);
  const rows: DbRow[] = res.rows.map((cells) => {
    const obj: DbRow = {};
    for (let i = 0; i < colNames.length; i += 1) {
      obj[colNames[i]] = decodeCell(cells[i]);
    }
    return obj;
  });

  return {
    rows,
    rowsAffected: Number(res.affected_row_count ?? 0),
    lastInsertRowid:
      res.last_insert_rowid !== null && res.last_insert_rowid !== undefined
        ? Number(res.last_insert_rowid)
        : null,
  };
}

async function sendPipeline(
  baseUrl: string,
  authToken: string,
  requests: HranaRequest[],
  baton?: string | null,
): Promise<HranaPipelineResponse> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);

  try {
    const response = await fetch(`${baseUrl}/v2/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...(baton ? { baton } : {}),
        requests,
      }),
      cache: "no-store",
      signal: controller.signal,
    });

    if (!response.ok) {
      const text = await response.text().catch(() => "");
      throw new Error(`Turso HTTP ${response.status}: ${text.slice(0, 200)}`);
    }

    return (await response.json()) as HranaPipelineResponse;
  } finally {
    clearTimeout(timeout);
  }
}

function extractResults(data: HranaPipelineResponse, expectedCount: number): DbQueryResult[] {
  const out: DbQueryResult[] = [];
  for (let i = 0; i < expectedCount; i += 1) {
    const item = data.results[i];
    if (!item) {
      throw new Error("Turso response missing expected statement result.");
    }
    if (item.type === "error") {
      throw new Error(item.error.message || "Turso statement error.");
    }
    if (item.response.type !== "execute") {
      throw new Error("Unexpected non-execute response from Turso.");
    }
    out.push(decodeExecuteResult(item.response.result));
  }
  return out;
}

function createTursoHttpClient(baseUrl: string, authToken: string): DbClient {
  return {
    async execute(input: SqlInput): Promise<DbQueryResult> {
      const data = await sendPipeline(baseUrl, authToken, [
        { type: "execute", stmt: toStmt(input) },
        { type: "close" },
      ]);
      return extractResults(data, 1)[0];
    },

    async batch(inputs: SqlInput[], mode: "write" | "read" = "write"): Promise<DbQueryResult[]> {
      if (inputs.length === 0) return [];
      const beginSql = mode === "read" ? "BEGIN READ ONLY" : "BEGIN IMMEDIATE";
      const requests: HranaRequest[] = [
        { type: "execute", stmt: { sql: beginSql } },
        ...inputs.map((input): HranaRequest => ({ type: "execute", stmt: toStmt(input) })),
        { type: "execute", stmt: { sql: "COMMIT" } },
        { type: "close" },
      ];

      const data = await sendPipeline(baseUrl, authToken, requests);
      // Validate BEGIN + all inputs + COMMIT; return only the user statement results.
      const all = extractResults(data, inputs.length + 2);
      return all.slice(1, 1 + inputs.length);
    },

    async transaction(mode: "write" | "read" = "write"): Promise<DbTransaction> {
      const beginSql = mode === "read" ? "BEGIN READ ONLY" : "BEGIN IMMEDIATE";
      const openRes = await sendPipeline(baseUrl, authToken, [
        { type: "execute", stmt: { sql: beginSql } },
      ]);
      extractResults(openRes, 1);

      let activeBaton = openRes.baton;
      let activeUrl = openRes.base_url ? openRes.base_url.replace(/\/+$/, "") : baseUrl;
      let closed = false;

      return {
        async execute(input: SqlInput): Promise<DbQueryResult> {
          if (closed || !activeBaton) {
            throw new Error("Turso transaction is already closed.");
          }
          const res = await sendPipeline(
            activeUrl,
            authToken,
            [{ type: "execute", stmt: toStmt(input) }],
            activeBaton,
          );
          activeBaton = res.baton;
          if (res.base_url) activeUrl = res.base_url.replace(/\/+$/, "");
          return extractResults(res, 1)[0];
        },

        async commit(): Promise<void> {
          if (closed) return;
          closed = true;
          if (!activeBaton) return;
          const res = await sendPipeline(
            activeUrl,
            authToken,
            [
              { type: "execute", stmt: { sql: "COMMIT" } },
              { type: "close" },
            ],
            activeBaton,
          );
          activeBaton = null;
          extractResults(res, 1);
        },

        async close(): Promise<void> {
          if (closed) return;
          closed = true;
          if (!activeBaton) return;
          try {
            await sendPipeline(
              activeUrl,
              authToken,
              [
                { type: "execute", stmt: { sql: "ROLLBACK" } },
                { type: "close" },
              ],
              activeBaton,
            );
          } catch {
            // Ignore rollback cleanup errors.
          } finally {
            activeBaton = null;
          }
        },
      };
    },
  };
}

let cachedClient: DbClient | null | undefined;
let schemaReadyPromise: Promise<void> | null = null;

export function getDbClient(): DbClient | null {
  if (cachedClient !== undefined) return cachedClient;

  const rawUrl = process.env.TURSO_DATABASE_URL?.trim() ?? "";
  const authToken = process.env.TURSO_AUTH_TOKEN?.trim() ?? "";
  const httpUrl = normalizeTursoHttpUrl(rawUrl);

  if (!httpUrl || !authToken) {
    cachedClient = null;
    return cachedClient;
  }

  cachedClient = createTursoHttpClient(httpUrl, authToken);
  return cachedClient;
}

export function isDatabaseConfigured(): boolean {
  return getDbClient() !== null;
}

export async function getReadyDb(): Promise<DbClient | null> {
  const client = getDbClient();
  if (!client) return null;

  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      await client.execute("PRAGMA foreign_keys = ON");
      await client.batch([...SCHEMA_STATEMENTS], "write");
      const contactCols = await client.execute("PRAGMA table_info(contact_messages)");
      const hasStatusColumn = contactCols.rows.some(
        (row) => String(row.name ?? "").toLowerCase() === "status",
      );
      if (!hasStatusColumn) {
        await client.execute(
          "ALTER TABLE contact_messages ADD COLUMN status TEXT NOT NULL DEFAULT 'novo'",
        );
      }
    })().catch((error) => {
      schemaReadyPromise = null;
      throw error;
    });
  }

  await schemaReadyPromise;
  return client;
}
