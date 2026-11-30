import { createClient } from "@supabase/supabase-js";

const CATALOG_API = "https://servidormartin-production.up.railway.app/arquivo";
const SOURCE_SITE = "https://vrlopesprojetos.com.br/";
const SOURCE_IMAGES = "https://www.martinprojetos.com/img";
const STORAGE_BUCKET = "project-images";
const DEFAULT_STATUS = "Concluído";
const DEFAULT_LOCATION = "Manaus – AM";

const apply = process.argv.includes("--apply");
const check = process.argv.includes("--check");
const limitArg = process.argv.find((arg) => arg.startsWith("--limit="));
const limit = limitArg ? Number(limitArg.slice("--limit=".length)) : null;

const categoryLabels = {
  casaL: "Casa em L",
  colonial: "Colonial",
  declive: "Aclive ou declive",
  ediculas: "Edícula",
  geminadas: "Geminada",
  kitnet: "Kitnet",
  madeira: "Madeira",
  normal: "Residencial",
};

function slugify(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function number(value) {
  const result = Number(value);
  return Number.isFinite(result) ? result : 0;
}

function sourceImageUrl(id, type) {
  return `${SOURCE_IMAGES}/${type}/${id}.jpg`;
}

function toProject(item) {
  const width = number(item.largura);
  const length = number(item.comprimento);
  const groundFloor = number(item.terreo);
  const garageArea = number(item.garagem);
  const upperFloor = number(item.superior);
  const builtArea = groundFloor + garageArea + upperFloor;
  const style = categoryLabels[item.categoria] || "Residencial";
  const title = `${item.nome} ${width}x${length}`;
  const slug = slugify(`${title}-${item._id.slice(-8)}`);
  const bedrooms = number(item.quartos);
  const floors = number(item.andares);

  return {
    title,
    slug,
    categories: ["Residencial", "Plantas de casas", style],
    style,
    location: process.env.IMPORT_LEGACY_LOCATION?.trim() || DEFAULT_LOCATION,
    terrain_width: width,
    terrain_area: width * length,
    bedrooms,
    suites: 0,
    // The legacy API's garagem field is an area in m², not a vehicle count.
    parking_spaces: 0,
    floors,
    built_area: builtArea,
    description:
      `Modelo residencial do catálogo público da VR Lopes, com terreno de ${width}x${length}m, ${builtArea}m² de área informada e ${bedrooms} quarto(s). Este registro foi migrado do catálogo legado e não representa, por si só, uma obra executada em endereço específico.`,
    features: [
      `${bedrooms} quarto(s)`,
      `${floors || "Pavimento não informado"} pavimento(s)`,
      `Terreno ${width}x${length}m`,
      ...(garageArea > 0 ? [`Garagem: ${garageArea}m²`] : []),
    ],
    sourceId: item._id,
    sourceImages: [
      sourceImageUrl(item._id, "fachadas"),
      sourceImageUrl(item._id, "humanizadas"),
    ],
    status: process.env.IMPORT_LEGACY_STATUS?.trim() || DEFAULT_STATUS,
    featured_label: number(item.vendas) === 3 ? "Mais vendido" : null,
  };
}

async function readCatalog() {
  const response = await fetch(CATALOG_API, {
    headers: { accept: "application/json", "user-agent": "VR-Lopes-catalog-import/1.0" },
  });
  if (!response.ok) throw new Error(`A API do catálogo retornou HTTP ${response.status}.`);
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error("A API do catálogo não retornou uma lista.");

  const projects = data.filter((item) => item?._id && item?.nome).map(toProject);
  if (limit !== null) {
    if (!Number.isInteger(limit) || limit < 1) throw new Error("--limit deve ser um inteiro maior que zero.");
    return projects.slice(0, limit);
  }
  return projects;
}

function printSummary(projects) {
  const featured = projects.filter((project) => project.featured_label).length;
  console.log(`Projetos encontrados: ${projects.length}`);
  console.log(`Projetos marcados como mais vendidos: ${featured}`);
  console.log(`Imagens previstas: ${projects.length * 2}`);
  for (const project of projects.slice(0, 8)) {
    console.log(`- ${project.title}: ${project.built_area}m², ${project.bedrooms} quartos, ${project.floors} pavimento(s)`);
  }
  if (projects.length > 8) console.log(`- ... e mais ${projects.length - 8} projetos`);
}

async function downloadImage(url) {
  const response = await fetch(url, {
    headers: { referer: SOURCE_SITE, "user-agent": "VR-Lopes-catalog-import/1.0" },
  });
  if (!response.ok) throw new Error(`Imagem não encontrada: ${url} (HTTP ${response.status}).`);
  const contentType = response.headers.get("content-type") || "";
  const buffer = Buffer.from(await response.arrayBuffer());
  if (!contentType.startsWith("image/") || buffer.length === 0) {
    throw new Error(`A URL não retornou uma imagem válida: ${url}.`);
  }
  return { buffer, contentType };
}

async function applyImport(projects) {
  const supabaseUrl = process.env.SUPABASE_URL?.trim();
  const secretKey =
    process.env.SUPABASE_SECRET_KEY?.trim() || process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!supabaseUrl || !secretKey) {
    throw new Error("SUPABASE_URL e SUPABASE_SECRET_KEY são obrigatórios.");
  }

  const supabase = createClient(supabaseUrl, secretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  for (let index = 0; index < projects.length; index += 1) {
    const project = projects[index];
    const imageUrls = [];

    for (const [imageIndex, sourceUrl] of project.sourceImages.entries()) {
      try {
        const { buffer, contentType } = await downloadImage(sourceUrl);
        const path = `legacy-catalog/${project.slug}/${project.sourceId}-${imageIndex + 1}.jpg`;
        const { error: uploadError } = await supabase.storage.from(STORAGE_BUCKET).upload(path, buffer, {
          cacheControl: "31536000",
          contentType,
          upsert: true,
        });
        if (uploadError) throw new Error(uploadError.message);
        imageUrls.push(supabase.storage.from(STORAGE_BUCKET).getPublicUrl(path).data.publicUrl);
      } catch (error) {
        console.warn(`Imagem ignorada em ${project.title}: ${error.message}`);
      }
    }

    if (imageUrls.length === 0) {
      throw new Error(`Nenhuma imagem válida foi encontrada para ${project.title}.`);
    }

    const row = { ...project, images: imageUrls, updated_at: new Date().toISOString() };
    delete row.sourceId;
    delete row.sourceImages;

    const { error } = await supabase.from("projects").upsert(row, { onConflict: "slug" });
    if (error) throw new Error(`Falha ao salvar ${project.title}: ${error.message}`);
    console.log(`[${index + 1}/${projects.length}] Importado: ${project.title}`);
  }
}

const projects = await readCatalog();
if (projects.length === 0) throw new Error("Nenhum projeto válido foi encontrado no catálogo.");
printSummary(projects);

if (check) {
  const sample = projects[0];
  await downloadImage(sample.sourceImages[0]);
  await downloadImage(sample.sourceImages[1]);
  console.log(`Imagens de amostra validadas: ${sample.title}.`);
}

if (apply) {
  await applyImport(projects);
} else {
  console.log("Modo simulação: use --apply depois de confirmar a conexão atual do Supabase.");
}
