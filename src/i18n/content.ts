import { getCollection, render, type CollectionEntry } from "astro:content";
import type { Locale } from "./locales";

type Traduccion = CollectionEntry<"traducciones">;
type Renderable = Awaited<ReturnType<typeof render>>["Content"];

export type Localized<T> = {
  data: T;
  Content: Renderable | null;
  translation?: Traduccion;
};

const cache = new Map<string, Map<string, Traduccion>>();

async function translationsFor(collection: string, lang: Locale) {
  const key = `${collection}:${lang}`;
  const cached = cache.get(key);
  if (cached) return cached;

  const prefix = `${collection}/${lang}/`;
  const entries = await getCollection("traducciones", ({ id }) => id.startsWith(prefix));
  const map = new Map(entries.map((entry) => [entry.id.slice(prefix.length), entry]));
  cache.set(key, map);
  return map;
}

function mergeData<T extends Record<string, unknown>>(base: T, translation: Traduccion): T {
  const merged: Record<string, unknown> = { ...base };

  for (const [key, value] of Object.entries(translation.data)) {
    if (value !== undefined) merged[key] = value;
  }

  const fotosAlt = translation.data.fotosAlt;
  if (Array.isArray(merged.fotos) && fotosAlt) {
    merged.fotos = (merged.fotos as Array<Record<string, unknown>>).map((foto, index) => ({
      ...foto,
      alt: fotosAlt[index] ?? foto.alt,
    }));
  }

  const redesEtiquetas = translation.data.redesEtiquetas;
  if (Array.isArray(merged.redes) && redesEtiquetas) {
    merged.redes = (merged.redes as Array<Record<string, unknown>>).map((red, index) => ({
      ...red,
      etiqueta: redesEtiquetas[index] ?? red.etiqueta,
    }));
  }

  const youtubeTitulos = translation.data.youtubeTitulos;
  if (Array.isArray(merged.youtube) && youtubeTitulos) {
    merged.youtube = (merged.youtube as Array<Record<string, unknown>>).map((video, index) => ({
      ...video,
      titulo: youtubeTitulos[index] ?? video.titulo,
    }));
  }

  return merged as T;
}

export async function getLocalizedEntry<T extends { id: string; data: Record<string, unknown>; body?: string }>(
  entry: T,
  collection: string,
  lang: Locale,
): Promise<Localized<T["data"]>> {
  if (lang === "es") {
    return { data: entry.data as T["data"], Content: null };
  }

  const map = await translationsFor(collection, lang);
  const translation = map.get(entry.id);
  if (!translation) {
    return { data: entry.data as T["data"], Content: null };
  }

  const Content = translation.body?.trim() ? (await render(translation)).Content : null;

  return {
    data: mergeData(entry.data, translation),
    Content,
    translation,
  };
}

export async function getLocalizedData<T extends { id: string; data: Record<string, unknown> }>(
  entry: T,
  collection: string,
  lang: Locale,
): Promise<T["data"]> {
  const localized = await getLocalizedEntry(entry, collection, lang);
  return localized.data;
}
