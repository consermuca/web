import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync } from "node:fs";
import { join, dirname, basename, extname, resolve, relative } from "node:path";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = resolve(ROOT, "..", "imagenes");
const NORMALIZED = join(SOURCE, "_normalizado");
const CONTENT = join(ROOT, "src", "content");
const DRY = process.argv.includes("--dry-run");

const IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);

const PERSONA_FOLDERS = {
  adriana_rigo: "adriana-rigo",
  alexander_medina: "alexander-medina",
  Analbert_castillo: "analbert-castillo",
  angela: "angela-romero",
  arnaldo_alvarez: "arnaldo-alvarez",
  beatriz_graterol: "maria-beatriz-graterol",
  blanca_valladares: "blanca-valladares",
  celeste_vadell: "celeste-vadell",
  ederlyn_fracachan: "ederlin-fracachan",
  fabiana_torres: "fabiana-torres",
  frankli_tuba: "franklin-monger",
  humberto_delgado: "humberto-delgado",
  jorge_castillo: "jorge-castillo",
  Jorge_Perez: "jorge-perez-sanez",
  juan_vadell: "juan-vadell",
  luis_cedenno: "luis-gonzalez",
  manuel_vadell: "manuel-vadell",
  maria_vadell: "maria-vadell",
  mari_gaeda: "maria-gadea",
  miguel_angel: "miguel-angel-rodriguez",
  sofia_tachau: "sofia-tachau",
};

const PERSONA_PROFES = {
  "manuel-vadell": ["profes/manuel_vadell.jpg"],
  "maria-vadell": ["profes/maria_vadell.jpg"],
  "sofia-tachau": ["profes/sofia_tachau.jpeg"],
};

const MATERIAS = {
  analisis_musica: "analisis-musical",
  armonia: "armonia",
  arpa: "arpa-clasica",
  bsn: "fagot",
  canto: "canto",
  cl: "clarinete",
  contrapunto: "contrapunto",
  corno_frances: "corno-frances",
  cuatro_academico: "cuatro-academico",
  db: "contrabajo",
  desarrollo_universal: "desarrollo-universal",
  fl: "flauta-transversa",
  fuga: "fuga",
  guitarra_clasica: "guitarra-acustica",
  historia_musica: "historia-de-la-musica",
  lenguaje_musical: "lenguaje-musical",
  musica_de_camara: "musica-de-camara",
  ob: "oboe",
  percusion: "percusion",
  piano: "piano",
  piano_complementario: "piano-complementario",
  practica_coral: "practica-coral",
  sax: "saxofon",
  teclado: "teclado",
  trombon: "trombon",
  trompeta: "trompeta",
  tuba: "tuba",
  vcl: "violonchelo",
  vla: "viola",
  vln: "violin",
};

const CATEDRA_TOPFOLDERS = {
  "estetica-musical": ["estetica_musical"],
  "iniciacion-musical": ["iniciacion", "iniciacion_musical"],
  "cuatro-academico": ["cuatro_academico"],
  "guitarra-acustica": ["guitarra_clasica"],
  "lenguaje-musical": ["lenguaje_musical"],
  "piano-complementario": ["piano_complementario"],
  teclado: ["teclado"],
  "tecnologia-musical": ["tecnologia_musical"],
};

const AGRUPACION_SOURCES = {
  "coro-voces-mixtas": ["agrupaciones/coro_mixto", "coro_mixto"],
  "coro-voces-blancas": ["agrupaciones/coro_voces_blancas", "CORO_VOCES_BLANCAS"],
  "ensamble-de-cuerdas-pulsadas": ["agrupaciones/ensamble_de_cuerdas_pulsadas", "ensamble_cuerdas_pulsadas"],
  "ensamble-de-flautas-transversas": ["ensamble_flauta"],
  "ensamble-de-metales": ["ensamble_metales"],
  "orquesta-de-camara": ["orquesta_de_camara"],
  "orquesta-sinfonica-del-cmc": ["agrupaciones/orquesta_cmc", "orquesta_cmc"],
};

function walk(dir) {
  if (!existsSync(dir)) return [];
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function listImages(dir) {
  return walk(dir)
    .filter((file) => IMAGE_EXT.has(extname(file).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, "es"));
}

function md5(file) {
  return createHash("md5").update(readFileSync(file)).digest("hex");
}

function inputSpec(file) {
  return extname(file).toLowerCase() === ".gif" ? `${file}[0]` : file;
}

function imageInfo(file) {
  const out = execFileSync("magick", ["identify", "-format", "%w %h", inputSpec(file)], {
    stdio: ["ignore", "pipe", "ignore"],
  }).toString().trim();
  const [width, height] = out.split(/\s+/).map(Number);
  return { width, height };
}

function dHash(file) {
  const raw = execFileSync(
    "magick",
    [inputSpec(file), "-auto-orient", "-resize", "9x8!", "-colorspace", "Gray", "-depth", "8", "-alpha", "off", "gray:-"],
    { stdio: ["ignore", "pipe", "ignore"] },
  );
  let hash = 0n;
  for (let y = 0; y < 8; y += 1) {
    for (let x = 0; x < 8; x += 1) {
      const left = raw[y * 9 + x];
      const right = raw[y * 9 + x + 1];
      hash = (hash << 1n) | (left > right ? 1n : 0n);
    }
  }
  return hash;
}

function hamming(a, b) {
  let value = a ^ b;
  let count = 0;
  while (value) {
    count += Number(value & 1n);
    value >>= 1n;
  }
  return count;
}

function candidateSort(a, b) {
  if (a.priority !== b.priority) return a.priority - b.priority;
  if (a.portrait !== b.portrait) return a.portrait ? -1 : 1;
  if (a.area !== b.area) return b.area - a.area;
  return a.name.localeCompare(b.name, "es");
}

function addSource(map, slug, dir, priority, md5Set) {
  if (!existsSync(dir)) return;
  const bucket = map.get(slug) ?? [];
  for (const file of listImages(dir)) {
    if (md5Set && md5Set.has(md5(file))) continue;
    const hash = md5(file);
    if (bucket.some((item) => item.md5 === hash)) continue;
    const { width, height } = imageInfo(file);
    bucket.push({
      file,
      md5: hash,
      priority,
      width,
      height,
      area: width * height,
      portrait: height > width,
      name: basename(file),
    });
  }
  map.set(slug, bucket);
}

function buildPersonaSources() {
  const map = new Map();
  for (const [slug, files] of Object.entries(PERSONA_PROFES)) {
    const bucket = map.get(slug) ?? [];
    for (const rel of files) {
      const file = join(SOURCE, rel);
      if (!existsSync(file)) continue;
      const { width, height } = imageInfo(file);
      bucket.push({
        file,
        md5: md5(file),
        priority: 0,
        width,
        height,
        area: width * height,
        portrait: height > width,
        name: basename(file),
      });
    }
    map.set(slug, bucket);
  }
  for (const [folder, slug] of Object.entries(PERSONA_FOLDERS)) {
    addSource(map, slug, join(SOURCE, folder), 1);
  }
  return map;
}

function buildCatedraSources(personaMd5Set) {
  const map = new Map();
  for (const [folder, slug] of Object.entries(MATERIAS)) {
    addSource(map, slug, join(SOURCE, "materias_fotos", folder), 0);
  }
  for (const [slug, folders] of Object.entries(CATEDRA_TOPFOLDERS)) {
    for (const folder of folders) {
      addSource(map, slug, join(SOURCE, folder), 1, personaMd5Set);
    }
  }
  return map;
}

function buildAgrupacionSources() {
  const map = new Map();
  for (const [slug, folders] of Object.entries(AGRUPACION_SOURCES)) {
    folders.forEach((folder, index) => {
      addSource(map, slug, join(SOURCE, folder), index);
    });
  }
  return map;
}

function orderCandidates(candidates, targetDir) {
  const existing = existsSync(targetDir)
    ? readdirSync(targetDir)
        .filter((name) => name.toLowerCase().endsWith(".webp"))
        .sort((a, b) => a.localeCompare(b, "es", { numeric: true }))
        .map((name) => join(targetDir, name))
    : [];
  if (existing.length === 0) return [...candidates].sort(candidateSort);
  const pool = candidates.map((item) => ({ ...item, dhash: dHash(item.file) }));
  const used = new Set();
  const ordered = [];
  for (const file of existing) {
    const targetHash = dHash(file);
    let best = null;
    let bestDistance = 100;
    for (const item of pool) {
      if (used.has(item.file)) continue;
      const distance = hamming(targetHash, item.dhash);
      if (distance < bestDistance) {
        bestDistance = distance;
        best = item;
      }
    }
    if (best && bestDistance <= 6) {
      used.add(best.file);
      ordered.push(best);
    }
  }
  const rest = pool.filter((item) => !used.has(item.file)).sort(candidateSort);
  return ordered.concat(rest);
}

function targetDir(kind, slug) {
  return join(CONTENT, kind, "fotos", slug);
}

function normalizedDir(kind, slug) {
  return join(NORMALIZED, kind, slug);
}

function nameFromFrontmatter(text) {
  const match = text.match(/^nombre:\s*(.*)$/m);
  if (!match) return null;
  return match[1].trim().replace(/^["']|["']$/g, "");
}

function fotosBlock(kind, slug, count, name) {
  const lines = ["fotos:"];
  for (let index = 0; index < count; index += 1) {
    const number = String(index + 1).padStart(2, "0");
    let alt;
    if (kind === "personas") {
      alt = index === 0 ? `Retrato de ${name}` : `${name}, imagen ${index + 1} de ${count}`;
    } else if (kind === "catedras") {
      alt = count === 1
        ? `Imagen ilustrativa de la cátedra de ${name}.`
        : `Imagen ilustrativa de la cátedra de ${name}, imagen ${index + 1} de ${count}.`;
    } else {
      alt = count === 1
        ? `Imagen de la agrupación ${name}.`
        : `Imagen de la agrupación ${name}, imagen ${index + 1} de ${count}.`;
    }
    lines.push(`  - src: "./fotos/${slug}/${number}.webp"`);
    lines.push(`    alt: ${JSON.stringify(alt)}`);
  }
  return lines.join("\n");
}

function replaceFotos(text, block) {
  const lines = text.split("\n");
  const start = lines.findIndex((line) => /^fotos:/.test(line));
  if (start === -1) {
    let insert = lines.findIndex((line) => /^(catedras|youtube|orden|redes|videos):/.test(line));
    if (insert === -1) {
      let count = 0;
      insert = lines.length;
      for (let index = 0; index < lines.length; index += 1) {
        if (lines[index] === "---") {
          count += 1;
          if (count === 2) {
            insert = index;
            break;
          }
        }
      }
    }
    lines.splice(insert, 0, ...block.split("\n"));
    return lines.join("\n");
  }
  let end = start + 1;
  while (end < lines.length) {
    if (lines[end].trim() === "") break;
    if (!/^[ \t]/.test(lines[end])) break;
    end += 1;
  }
  lines.splice(start, end - start, ...block.split("\n"));
  return lines.join("\n");
}

function updateFrontmatter(kind, slug, count) {
  const file = join(CONTENT, kind, `${slug}.md`);
  if (!existsSync(file)) return false;
  const text = readFileSync(file, "utf8");
  const name = nameFromFrontmatter(text);
  if (!name) return false;
  const block = fotosBlock(kind, slug, count, name);
  const next = replaceFotos(text, block);
  if (!DRY) writeFileSync(file, next);
  return true;
}

function copyNormalized(kind, slug, ordered) {
  const dir = normalizedDir(kind, slug);
  if (DRY) return ordered.map((item, index) => join(dir, `${String(index + 1).padStart(2, "0")}${extname(item.file).toLowerCase()}`));
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const out = [];
  ordered.forEach((item, index) => {
    const ext = extname(item.file).toLowerCase();
    const dest = join(dir, `${String(index + 1).padStart(2, "0")}${ext}`);
    copyFileSync(item.file, dest);
    out.push(dest);
  });
  return out;
}

function convertAll(normalizedFiles, target) {
  if (DRY) return normalizedFiles.map((_, index) => join(target, `${String(index + 1).padStart(2, "0")}.webp`));
  rmSync(target, { recursive: true, force: true });
  mkdirSync(target, { recursive: true });
  return normalizedFiles.map((input, index) => {
    const output = join(target, `${String(index + 1).padStart(2, "0")}.webp`);
    execFileSync(
      "magick",
      [inputSpec(input), "-auto-orient", "-strip", "-resize", "1600x1600>", "-quality", "82", "-define", "webp:method=6", output],
      { stdio: ["ignore", "ignore", "inherit"] },
    );
    return output;
  });
}

function processCollection(kind, sources) {
  const report = [];
  for (const [slug, candidates] of sources.entries()) {
    if (candidates.length === 0) continue;
    const target = targetDir(kind, slug);
    const ordered = orderCandidates(candidates, target);
    const normalizedFiles = copyNormalized(kind, slug, ordered);
    const outputs = convertAll(normalizedFiles, target);
    const updated = updateFrontmatter(kind, slug, outputs.length);
    report.push({ slug, count: outputs.length, updated });
  }
  return report.sort((a, b) => a.slug.localeCompare(b.slug, "es"));
}

function main() {
  if (!existsSync(SOURCE)) throw new Error(`No existe la fuente: ${SOURCE}`);
  const personas = buildPersonaSources();
  const personaMd5Set = new Set();
  for (const candidates of personas.values()) {
    for (const item of candidates) personaMd5Set.add(item.md5);
  }
  for (const folder of ["profes"]) {
    for (const file of listImages(join(SOURCE, folder))) personaMd5Set.add(md5(file));
  }
  const catedras = buildCatedraSources(personaMd5Set);
  const agrupaciones = buildAgrupacionSources();

  const report = {
    generatedAt: new Date().toISOString(),
    dryRun: DRY,
    source: SOURCE,
    ignored: ["jeremy_penzo"],
    unclassified: [],
    persona: processCollection("personas", personas),
    catedra: processCollection("catedras", catedras),
    agrupacion: processCollection("agrupaciones", agrupaciones),
  };

  if (!DRY) {
    mkdirSync(NORMALIZED, { recursive: true });
    writeFileSync(join(NORMALIZED, "_manifest.json"), JSON.stringify(report, null, 2));
  }

  for (const [kind, items] of [["personas", report.persona], ["catedras", report.catedra], ["agrupaciones", report.agrupacion]]) {
    console.log(`${kind}: ${items.length}`);
    for (const item of items) {
      console.log(`  ${item.slug}: ${item.count} fotos${item.updated ? "" : " (sin .md)"}`);
    }
  }
  console.log(`ignorado: ${report.ignored.join(", ")}`);
  if (DRY) console.log("dry-run: sin escritura");
}

main();
