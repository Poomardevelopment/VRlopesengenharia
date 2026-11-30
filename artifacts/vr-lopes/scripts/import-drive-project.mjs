import { createClient } from "@supabase/supabase-js";

const DRIVE_IMAGES_FOLDER_ID = "1YqsJPDLTar4flVf3aQwAY-6raRKiR-Ti";
const STORAGE_BUCKET = "project-images";
const DEFAULT_TITLE = "Projeto de Interiores Residencial — Condomínio Residencial Estoril";
const DEFAULT_SLUG = "projeto-de-interiores-residencial-condominio-estoril";
const DEFAULT_STYLE = "Interiores residenciais";
const DEFAULT_CATEGORIES = ["Residencial", "Interiores"];
const DEFAULT_LOCATION =
  "Condomínio Residencial Estoril, Rua Alentejo, lote 155, Novo Aleixo, Manaus – AM";
const DEFAULT_STATUS = "Concluído";
const DEFAULT_IMAGES_PER_FOLDER = 2;

const apply = process.argv.includes("--apply");
const checkDownload = process.argv.includes("--check-download");

function decodeHtml(value) {
  return value
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .trim();
}

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseDriveRows(html) {
  const rows = [];
  const pattern = /<tr\b[^>]*data-id="([^"]+)"[^>]*>[\s\S]*?<strong[^>]*class="[^"]*DNoYtb[^"]*"[^>]*>([\s\S]*?)<\/strong>/g;
  for (const match of html.matchAll(pattern)) {
    rows.push({ id: match[1], name: decodeHtml(match[2]) });
  }
  return rows;
}

async function readDriveFolder(folderId) {
  const response = await fetch(`https://drive.google.com/drive/folders/${folderId}`);
  if (!response.ok) {
    throw new Error(`Drive retornou HTTP ${response.status} para a pasta ${folderId}.`);
  }
  return parseDriveRows(await response.text());
}

async function readManifest() {
  const folders = await readDriveFolder(DRIVE_IMAGES_FOLDER_ID);
  const manifest = [];

  for (const folder of folders) {
    const entries = await readDriveFolder(folder.id);
    const files = entries.filter((entry) => /\.(png|jpe?g|webp)$/i.test(entry.name));
    manifest.push({ ...folder, files });
  }

  return manifest.filter((folder) => folder.files.length > 0);
}

function printSummary(manifest) {
  const total = manifest.reduce((sum, folder) => sum + folder.files.length, 0);
  console.log(`Pastas de ambientes: ${manifest.length}`);
  console.log(`Imagens encontradas: ${total}`);
  for (const folder of manifest) {
    console.log(`- ${folder.name}: ${folder.files.length} imagens`);
  }
}

function selectImages(manifest) {
  const rawLimit =
    process.env.IMPORT_PROJECT_IMAGES_PER_FOLDER?.trim() ||
    String(DEFAULT_IMAGES_PER_FOLDER);

  const limit = Number(rawLimit);
  if (!Number.isInteger(limit) || limit < 1) {
    throw new Error("IMPORT_PROJECT_IMAGES_PER_FOLDER deve ser um inteiro maior que zero.");
  }

  return manifest
    .map((folder) => ({ ...folder, files: folder.files.slice(0, limit) }))
    .filter((folder) => folder.files.length > 0);
}

async function downloadImage(file) {
  const response = await fetch(
    `https://drive.google.com/uc?export=download&id=${encodeURIComponent(file.id)}`,
  );
  if (!response.ok) {
    throw new Error(`Não foi possível baixar ${file.name} (HTTP ${response.status}).`);
  }

  const contentType = response.headers.get("content-type") || "";
  const buffer = Buffer.from(await response.arrayBuffer());
  if (!contentType.startsWith("image/") || buffer.length === 0) {
    throw new Error(`O arquivo ${file.name} não retornou uma imagem válida.`);
  }

  return { buffer, contentType };
}

function getProjectInput(manifest, imageUrls) {
  const location = process.env.IMPORT_PROJECT_LOCATION?.trim() || DEFAULT_LOCATION;
  const status = process.env.IMPORT_PROJECT_STATUS?.trim() || DEFAULT_STATUS;

  const title = process.env.IMPORT_PROJECT_TITLE?.trim() || DEFAULT_TITLE;
  const slug = process.env.IMPORT_PROJECT_SLUG?.trim() || DEFAULT_SLUG;
  const description =
    process.env.IMPORT_PROJECT_DESCRIPTION?.trim() ||
    "Projeto executivo de interiores residenciais do Condomínio Residencial Estoril, com imagens 3D organizadas por ambiente, incluindo áreas sociais, suítes, banheiros e áreas externas.";

  return {
    title,
    slug,
    categories: DEFAULT_CATEGORIES,
    style: DEFAULT_STYLE,
    location,
    terrain_width: 0,
    terrain_area: 0,
    bedrooms: 0,
    suites: 0,
    parking_spaces: 0,
    floors: 2,
    built_area: 0,
    description,
    features: manifest.map((folder) => folder.name.replace(/^\d+\.\s*/, "")),
    images: imageUrls,
    status,
    featured_label: process.env.IMPORT_PROJECT_FEATURED_LABEL?.trim() || null,
    updated_at: new Date().toISOString(),
  };
}

async function applyImport(manifest) {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const secretKey =
    process.env.SUPABASE_SECRET_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!supabaseUrl || !secretKey) {
    throw new Error("SUPABASE_URL e SUPABASE_SECRET_KEY são obrigatórios.");
  }

  const supabase = createClient(supabaseUrl, secretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const imageUrls = [];
  const projectSlug = process.env.IMPORT_PROJECT_SLUG?.trim() || DEFAULT_SLUG;

  for (const folder of manifest) {
    for (const file of folder.files) {
      const { buffer, contentType } = await downloadImage(file);
      const extension = file.name.split(".").pop()?.toLowerCase() || "png";
      const path = `drive-imports/${projectSlug}/${slugify(folder.name)}/${file.id}.${extension}`;
      const { error: uploadError } = await supabase.storage
        .from(STORAGE_BUCKET)
        .upload(path, buffer, {
          cacheControl: "31536000",
          contentType,
          upsert: true,
        });
      if (uploadError) {
        throw new Error(`Falha ao enviar ${file.name}: ${uploadError.message}`);
      }

      const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path);
      imageUrls.push(data.publicUrl);
      console.log(`Enviada: ${folder.name}/${file.name}`);
    }
  }

  const project = getProjectInput(manifest, imageUrls);
  const { data, error } = await supabase
    .from("projects")
    .upsert(project, { onConflict: "slug" })
    .select("id, title, slug, images")
    .single();
  if (error) throw new Error(`Falha ao salvar o projeto: ${error.message}`);

  console.log(`Projeto salvo: ${data.title} (${data.images.length} imagens, id ${data.id}).`);
}

const sourceManifest = await readManifest();
printSummary(sourceManifest);

const manifest = selectImages(sourceManifest);
console.log("Seleção usada na importação:");
printSummary(manifest);

const imageCount = manifest.reduce((sum, folder) => sum + folder.files.length, 0);
if (imageCount === 0) throw new Error("Nenhuma imagem pública foi encontrada no Drive.");
if (imageCount > 120) throw new Error(`O projeto tem ${imageCount} imagens; o limite atual é 120.`);

if (checkDownload) {
  const firstFile = manifest[0].files[0];
  const { buffer, contentType } = await downloadImage(firstFile);
  console.log(`Download validado: ${firstFile.name}, ${buffer.length} bytes, ${contentType}.`);
}

if (apply) {
  await applyImport(manifest);
} else {
  console.log("Modo simulação: o status padrão desta importação é Concluído; use --apply para gravar no Supabase.");
}
