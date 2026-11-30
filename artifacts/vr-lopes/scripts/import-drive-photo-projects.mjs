import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import readline from "node:readline";

const BUCKET = "project-images";
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

function readEnvFile() {
  const envPath = new URL("../.env.local", import.meta.url);
  if (!fs.existsSync(envPath)) return {};

  return Object.fromEntries(
    fs
      .readFileSync(envPath, "utf8")
      .split(/\r?\n/)
      .map((line) => line.match(/^\s*([^#=]+?)\s*=\s*(.*)\s*$/))
      .filter(Boolean)
      .map((match) => [match[1].trim(), match[2].replace(/^['"]|['"]$/g, "")]),
  );
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function projectRow(project, images) {
  return {
    title: project.title,
    slug: project.slug,
    categories: project.categories,
    style: project.style,
    location: project.location,
    terrain_width: 0,
    terrain_area: 0,
    bedrooms: 0,
    suites: 0,
    parking_spaces: 0,
    floors: project.floors ?? 1,
    built_area: 0,
    description: project.description,
    features: project.features,
    images,
    status: "Concluído",
    featured_label: null,
    updated_at: new Date().toISOString(),
  };
}

const env = { ...readEnvFile(), ...process.env };
const supabaseUrl = env.SUPABASE_URL?.trim();
const secretKey = (env.SUPABASE_SECRET_KEY || env.SUPABASE_SERVICE_ROLE_KEY)?.trim();
if (!supabaseUrl || !secretKey) {
  throw new Error("SUPABASE_URL e SUPABASE_SECRET_KEY são obrigatórios.");
}

const supabase = createClient(supabaseUrl, secretKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const input = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
const projects = new Map();
const imagesByProject = new Map();

for await (const line of input) {
  if (!line.trim()) continue;
  const message = JSON.parse(line);

  if (message.type === "config") {
    for (const project of message.projects || []) {
      projects.set(project.key, project);
      imagesByProject.set(project.key, []);
    }
    console.log(`Configuração recebida: ${projects.size} projetos.`);
    continue;
  }

  if (message.type === "end") break;
  if (message.type !== "file") continue;

  const project = projects.get(message.project);
  if (!project) throw new Error(`Projeto desconhecido: ${message.project}`);

  const response = await fetch(message.download_url);
  if (!response.ok) {
    throw new Error(`Drive retornou HTTP ${response.status} para ${message.file_name}.`);
  }

  const contentType = response.headers.get("content-type") || "image/jpeg";
  const buffer = Buffer.from(await response.arrayBuffer());
  if (!contentType.startsWith("image/") || buffer.length === 0) {
    throw new Error(`${message.file_name} não retornou uma imagem válida.`);
  }
  if (buffer.length > MAX_IMAGE_BYTES) {
    throw new Error(`${message.file_name} excede o limite de 8 MB.`);
  }

  const path = `drive-folder/${project.slug}/${String(message.index + 1).padStart(3, "0")}-${message.file_id}.jpg`;
  const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, buffer, {
    cacheControl: "31536000",
    contentType: "image/jpeg",
    upsert: true,
  });
  if (uploadError) {
    throw new Error(`Falha ao enviar ${message.file_name}: ${uploadError.message}`);
  }

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
  imagesByProject.get(message.project).push({ index: message.index, url: data.publicUrl });
  console.log(`Imagem ${message.index + 1}: ${project.title}`);
}

input.close();
process.stdin.pause();

for (const [key, project] of projects) {
  const images = (imagesByProject.get(key) || [])
    .sort((a, b) => a.index - b.index)
    .map((item) => item.url);
  if (images.length === 0) throw new Error(`Nenhuma imagem importada para ${project.title}.`);
  if (images.length > 120) throw new Error(`${project.title} excede o limite de 120 imagens.`);

  const { data, error } = await supabase
    .from("projects")
    .upsert(projectRow(project, images), { onConflict: "slug" })
    .select("id, title, slug, images")
    .single();
  if (error) throw new Error(`Falha ao salvar ${project.title}: ${error.message}`);
  console.log(`Projeto salvo: ${data.title} (${data.images.length} imagens, id ${data.id}).`);
}
