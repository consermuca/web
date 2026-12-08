import type { CollectionEntry } from "astro:content";

export const NOTAS_PAGE_SIZE = 9;

export type Nota = CollectionEntry<"notas">;

export function sortNotas(notas: Nota[]): Nota[] {
  return [...notas].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function totalPages(count: number): number {
  return Math.max(1, Math.ceil(count / NOTAS_PAGE_SIZE));
}

export function getNotasPage(notas: Nota[], page: number): Nota[] {
  const start = (page - 1) * NOTAS_PAGE_SIZE;
  return notas.slice(start, start + NOTAS_PAGE_SIZE);
}
