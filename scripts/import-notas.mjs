#!/usr/bin/env node
/**
 * Importa las notas del blog oficial de CONSERMUCA (WordPress REST API)
 * a la colección `notas` de Astro como Markdown + imágenes WebP locales.
 *
 * Uso:
 *   bun scripts/import-notas.mjs --dry-run
 *   bun scripts/import-notas.mjs --limit=5
 *   bun scripts/import-notas.mjs
 *
 * Flags:
 *   --dry-run        No escribe archivos ni descarga imágenes.
 *   --limit=N        Limita a los N posts más recientes.
 *   --slug=SLUG      Procesa una sola nota por su slug (slug de WordPress).
 *   --no-overwrite    No sobrescribe .md ya existentes.
 *   --skip-images     Reutiliza las imágenes locales ya descargadas.
 */
import { mkdir, writeFile, rm } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import crypto from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const execFileAsync = promisify(execFile);

const WP = "https://www.consermuca.edu.ve/conservatorio-de-musica-de-carabobo/wp-json/wp/v2";
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "src/content/notas");
const IMG_DIR = path.join(OUT_DIR, "imagenes");
const TMP_DIR = path.join(os.tmpdir(), "consermuca-import");
const DESCRIPTION_MAX = 160;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const noOverwrite = args.includes("--no-overwrite");
const skipImages = args.includes("--skip-images");
const limitArg = args.find((arg) => arg.startsWith("--limit="));
const limit = limitArg ? Number(limitArg.slice("--limit=".length)) : Infinity;
const slugArg = args.find((arg) => arg.startsWith("--slug="));
const onlySlug = slugArg ? slugArg.slice("--slug=".length) : null;

const NAMED_ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ",
  hellip: "…", ndash: "–", mdash: "—", laquo: "«", raquo: "»",
  lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", copy: "©", reg: "®",
  trade: "™", deg: "°", aacute: "á", eacute: "é", iacute: "í",
  oacute: "ó", uacute: "ú", ntilde: "ñ", Aacute: "Á", Eacute: "É",
  Iacute: "Í", Oacute: "Ó", Uacute: "Ú", Ntilde: "Ñ",
};

const decodeEntities = (value) =>
  value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number.parseInt(dec, 10)))
    .replace(/&([a-z][a-z0-9]+);/gi, (match, name) => NAMED_ENTITIES[name] ?? NAMED_ENTITIES[name.toLowerCase()] ?? match);

const plain = (html) =>
  decodeEntities(String(html ?? "").replace(/<[^>]+>/g, " "))
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function trimTo(text, max) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${(space > 40 ? cut.slice(0, space) : cut).replace(/[.,;:\s]+$/, "")}…`;
}

const yaml = (value) => JSON.stringify(value);

function slugify(text) {
  let slug = text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (slug.length > 80) {
    slug = slug.slice(0, 80);
    const cut = slug.lastIndexOf("-");
    if (cut >= 40) slug = slug.slice(0, cut);
  }
  return slug.replace(/-+$/g, "");
}

async function fetchJson(url, tries = 3) {
  for (let attempt = 0; attempt < tries; attempt += 1) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return await res.json();
    } catch (error) {
      if (attempt === tries - 1) throw error;
      await new Promise((resolve) => setTimeout(resolve, 800 * (attempt + 1)));
    }
  }
  throw new Error(`No se pudo leer ${url}`);
}

function normalizeImageUrl(url) {
  const decoded = decodeEntities(url);
  if (decoded.includes("/demo/wp-content/")) {
    return decoded.replace("/demo/wp-content/", "/conservatorio-de-musica-de-carabobo/wp-content/");
  }
  return decoded;
}

function fullSizeImageUrl(url) {
  return url.replace(/-\d+x\d+(\.(?:jpe?g|png|webp|gif))/i, "$1");
}

function extensionOf(url) {
  const match = /\.(jpe?g|png|webp|gif)(?:[?#]|$)/i.exec(url);
  return match ? `.${match[1].toLowerCase().replace("jpeg", "jpg")}` : ".jpg";
}

async function convertToWebp(input, output) {
  try {
    await execFileAsync("magick", [input, "-resize", "1600x>", "-quality", "82", output]);
  } catch {
    await execFileAsync("cwebp", ["-quiet", "-q", "82", input, "-o", output]);
  }
}

async function saveImage(url, { slug, filename, kind, stats }) {
  const relative = `./imagenes/${slug}/${filename}`;
  if (dryRun || skipImages) {
    stats[kind] += 1;
    return relative;
  }

  const targetDir = path.join(IMG_DIR, slug);
  const target = path.join(targetDir, filename);
  await mkdir(targetDir, { recursive: true });

  if (noOverwrite && existsSync(target)) {
    stats[kind] += 1;
    return relative;
  }

  const candidates = [...new Set([fullSizeImageUrl(url), url])];
  let lastError;
  for (const candidate of candidates) {
    try {
      const res = await fetch(candidate, { headers: { "User-Agent": "Mozilla/5.0" } });
      if (!res.ok) throw new Error(`${res.status}`);
      const buffer = Buffer.from(await res.arrayBuffer());
      await mkdir(TMP_DIR, { recursive: true });
      const tmp = path.join(TMP_DIR, `${crypto.randomUUID()}${extensionOf(candidate)}`);
      await writeFile(tmp, buffer);
      await convertToWebp(tmp, target);
      await rm(tmp, { force: true });
      stats[kind] += 1;
      return relative;
    } catch (error) {
      lastError = error;
    }
  }

  stats.failed.push(`${slug}: ${url} (${lastError?.message ?? "error"})`);
  return null;
}

function parseImageTag(tag) {
  const src = /(?:^|\s)src="([^"]*)"/i.exec(tag)?.[1];
  if (!src) return null;
  const alt = /(?:^|\s)alt="([^"]*)"/i.exec(tag)?.[1] ?? "";
  return { src: decodeEntities(src), alt: plain(alt) };
}

async function replaceAsync(input, regex, replacer) {
  const matches = [...input.matchAll(regex)];
  if (matches.length === 0) return input;
  const parts = [];
  let lastIndex = 0;
  for (const match of matches) {
    parts.push(input.slice(lastIndex, match.index));
    parts.push(await replacer(match));
    lastIndex = match.index + match[0].length;
  }
  parts.push(input.slice(lastIndex));
  return parts.join("");
}

const INLINE_TAGS = new Set(["strong", "b", "em", "i"]);
const INLINE_PASSTHROUGH = new Set(["a", "span", "br", "img", "sup", "sub"]);

function normalizeInlineTags(html) {
  const tokens = html.match(/<[^>]+>|[^<]+/g) ?? [];
  const output = [];
  const stack = [];
  const closeAll = () => {
    while (stack.length > 0) output.push(`</${stack.pop()}>`);
  };

  for (const token of tokens) {
    if (!token.startsWith("<")) {
      output.push(token);
      continue;
    }
    const match = /^<\s*(\/?)\s*([a-zA-Z0-9]+)/.exec(token);
    if (!match) {
      output.push(token);
      continue;
    }
    const closing = match[1] === "/";
    const name = match[2].toLowerCase();

    if (INLINE_TAGS.has(name)) {
      if (closing) {
        const index = stack.lastIndexOf(name);
        if (index === -1) continue;
        while (stack.length - 1 > index) output.push(`</${stack.pop()}>`);
        stack.pop();
        output.push(`</${name}>`);
      } else {
        if (stack[stack.length - 1] === name) continue;
        stack.push(name);
        output.push(`<${name}>`);
      }
      continue;
    }

    if (INLINE_PASSTHROUGH.has(name)) {
      output.push(token);
      continue;
    }

    closeAll();
    output.push(token);
  }

  closeAll();
  return output.join("");
}

async function convertContent(html, context) {
  const { slug, title, stats, nextIndex } = context;
  let text = String(html ?? "")
    .replace(/&nbsp;|&#160;|&#xa0;/gi, " ")
    .replace(/\s+/g, " ");

  let previous;
  do {
    previous = text;
    text = text.replace(/<\/(strong|b)>(\s*)<\1>/gi, "$2");
    text = text.replace(/<\/(em|i)>(\s*)<\1>/gi, "$2");
  } while (text !== previous);

  do {
    previous = text;
    text = text.replace(/(<(?:strong|b|em|i)\b[^>]*>)\s+/gi, " $1");
    text = text.replace(/\s+(<\/(?:strong|b|em|i)>)/gi, "$1 ");
  } while (text !== previous);

  text = text.replace(/<(strong|b|em|i)\b[^>]*><\/\1>/gi, "");
  text = normalizeInlineTags(text);

  text = await replaceAsync(text, /<figure\b[^>]*>([\s\S]*?)<\/figure>/gi, async (match) => {
    const inner = match[1];
    const img = parseImageTag(inner);
    const captionMatch = /<figcaption[^>]*>([\s\S]*?)<\/figcaption>/i.exec(inner);
    let output = "";
    if (img) {
      const relative = await saveImage(normalizeImageUrl(img.src), {
        slug,
        filename: `inline-${nextIndex()}.webp`,
        kind: "inline",
        stats,
      });
      if (relative) output += `\n\n![${img.alt || `Imagen de la nota: ${title}`}](${relative})\n\n`;
    }
    const caption = captionMatch ? plain(captionMatch[1]) : "";
    if (caption) output += `*${caption}*\n\n`;
    return output;
  });

  text = await replaceAsync(text, /<img\b[^>]*>/gi, async (match) => {
    const img = parseImageTag(match[0]);
    if (!img) return "";
    const relative = await saveImage(normalizeImageUrl(img.src), {
      slug,
      filename: `inline-${nextIndex()}.webp`,
      kind: "inline",
      stats,
    });
    return relative ? `\n\n![${img.alt || `Imagen de la nota: ${title}`}](${relative})\n\n` : "";
  });

  text = text.replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, inner) => `[${inner}](${decodeEntities(href)})`);
  text = text.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi, (_, level, inner) => `\n\n${"#".repeat(Number(level))} ${inner.trim()}\n\n`);
  text = text.replace(/<\/?(?:ul|ol)\b[^>]*>/gi, "\n\n");
  text = text.replace(/<li\b[^>]*>([\s\S]*?)<\/li>/gi, (_, inner) => `- ${inner.trim()}\n`);
  text = text.replace(/<blockquote\b[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, inner) => `\n\n> ${plain(inner)}\n\n`);
  text = text.replace(/<\/?(?:strong|b)\b[^>]*>/gi, "**");
  text = text.replace(/<\/?(?:em|i)\b[^>]*>/gi, "*");
  text = text.replace(/<br\s*\/?>/gi, "\n");
  text = text.replace(/<\/?p\b[^>]*>/gi, "\n\n");
  text = text.replace(/<\/?div\b[^>]*>/gi, "\n\n");
  text = text.replace(/<[^>]+>/g, "");
  text = decodeEntities(text);
  text = text.replace(/\u00a0/g, " ");
  text = text.replace(/[\u200b-\u200d\ufeff]/g, "");
  text = text.replace(/\r\n?/g, "\n");
  text = text.replace(/[ \t]+/g, " ");
  text = text.replace(/ *\n */g, "\n");
  text = text.replace(/\n{3,}/g, "\n\n");

  return text.trim();
}

async function main() {
  console.log(`Importando notas desde ${WP}${dryRun ? " (dry-run)" : ""}`);

  const posts = await fetchJson(
    `${WP}/posts?per_page=100&_fields=id,date,slug,title,excerpt,content,categories,tags,featured_media`,
  );
  const selected = onlySlug
    ? posts.filter((post) => post.slug === onlySlug)
    : posts.slice(0, Number.isFinite(limit) ? limit : posts.length);

  const featuredIds = [...new Set(selected.map((post) => post.featured_media).filter(Boolean))];
  const media = featuredIds.length
    ? await fetchJson(`${WP}/media?per_page=100&include=${featuredIds.join(",")}&_fields=id,source_url,alt_text`)
    : [];
  const mediaById = new Map(media.map((item) => [item.id, item]));

  const stats = { featured: 0, inline: 0, failed: [], written: 0, skipped: 0 };
  const usedSlugs = new Set();

  for (const post of selected) {
    const title = plain(post.title?.rendered ?? "") || post.slug;
    const baseSlug = slugify(title) || post.slug;
    let slug = baseSlug;
    let suffix = 2;
    while (usedSlugs.has(slug)) slug = `${baseSlug}-${suffix++}`;
    usedSlugs.add(slug);
    const description = trimTo(plain(post.excerpt?.rendered ?? ""), DESCRIPTION_MAX) || title;
    const date = String(post.date).slice(0, 10);
    const category = Array.isArray(post.categories) && post.categories.includes(11) ? "talento" : "noticias";
    const tags = [category];
    const file = path.join(OUT_DIR, `${slug}.md`);

    if (noOverwrite && existsSync(file)) {
      stats.skipped += 1;
      continue;
    }

    let inlineIndex = 0;
    let imagen = null;
    const mediaItem = mediaById.get(post.featured_media);
    if (mediaItem?.source_url) {
      const relative = await saveImage(normalizeImageUrl(mediaItem.source_url), {
        slug,
        filename: "cover.webp",
        kind: "featured",
        stats,
      });
      if (relative) {
        imagen = {
          src: relative,
          alt: plain(mediaItem.alt_text ?? "") || `Imagen de la nota: ${title}`,
        };
      }
    }

    const body = await convertContent(post.content?.rendered ?? "", {
      slug,
      title,
      stats,
      nextIndex: () => {
        inlineIndex += 1;
        return inlineIndex;
      },
    });

    const frontmatter = [
      "---",
      `title: ${yaml(title)}`,
      `description: ${yaml(description)}`,
      `date: ${yaml(date)}`,
      `category: ${yaml(category)}`,
      `tags: ${JSON.stringify(tags)}`,
      "draft: false",
    ];
    if (imagen) {
      frontmatter.push("imagen:");
      frontmatter.push(`  src: ${yaml(imagen.src)}`);
      frontmatter.push(`  alt: ${yaml(imagen.alt)}`);
    }
    frontmatter.push("---", "", body, "");

    if (!dryRun) {
      await mkdir(OUT_DIR, { recursive: true });
      await writeFile(file, frontmatter.join("\n"), "utf8");
    }
    stats.written += 1;
  }

  console.log("");
  console.log(`Posts leídos:        ${posts.length}`);
  console.log(`Posts procesados:    ${stats.written}${stats.skipped ? ` (omitidos: ${stats.skipped})` : ""}`);
  console.log(`Imágenes destacadas: ${stats.featured}`);
  console.log(`Imágenes inline:     ${stats.inline}`);
  if (stats.failed.length) {
    console.log(`Fallos de imagen:    ${stats.failed.length}`);
    for (const failure of stats.failed) console.log(`  - ${failure}`);
  }
  if (dryRun) console.log("\nDry-run: no se escribieron archivos ni se descargaron imágenes.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
